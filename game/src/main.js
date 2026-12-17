import { VIEW } from '../data/constants.js';
import { ROUNDS } from '../data/rounds.js';
import { createInput } from '../engine/input.js';
import { createLoop } from '../engine/loop.js';
import { createGame, updateRound, clickFooterSlot } from '../state/round.js';
import { createShotState } from '../state/shotStates.js';
import { createCampaign, isUnlocked, recordRound } from '../state/campaign.js';
import { createAudio } from '../audio/audio.js';
import { wireHooks } from '../audio/cues.js';
import { drawGame } from '../render/game.js';
import { drawTitle } from '../screens/title.js';
import { drawRoundsList, cardAt } from '../screens/roundsList.js';
import { drawPause } from '../screens/pause.js';
import { drawComplete } from '../screens/complete.js';
import { drawCaught } from '../screens/caught.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(window.location.search);
const shotNum = parseInt(params.get('shot') || '', 10);
const seed = Math.max(1, parseInt(params.get('seed') || '1', 10) || 1);

if (shotNum >= 1 && shotNum <= 4) {
  const st = createShotState(shotNum);
  if (st) {
    if (st.screen === 'title') drawTitle(ctx, st.game, 0);
    else drawGame(ctx, st.game, 0);
  }
} else {
  boot();
}

function boot() {
  const input = createInput(canvas);
  const audio = createAudio();
  const campaign = createCampaign();
  const titleBg = createGame(0, { seed });

  let screen = 'title';
  let game = null;
  let paused = false;
  let selRound = campaign.selRound;
  let clock = 0;

  function startRound(i) {
    game = createGame(i, { seed: seed + i * 17 });
    game.campaign = campaign;
    game.muted = audio.muted;
    const hooks = wireHooks(audio);
    const alertHook = hooks.onAlert;
    game.hooks = {
      ...hooks,
      onAlert: (w) => {
        game.stats.alerts++;
        alertHook(w);
      },
    };
    paused = false;
  }

  function update(dt) {
    clock += dt;
    if (input.anyInput()) audio.unlock();

    if (screen === 'title') {
      if (input.wasPressed('Enter', 'NumpadEnter', 'Space') || input.mouse.clicked) {
        audio.play('click');
        selRound = Math.min(ROUNDS.length - 1, Math.max(0, campaign.unlocked - 1));
        screen = 'rounds';
      }
      return;
    }

    if (screen === 'rounds') {
      if (input.wasPressed('ArrowRight', 'KeyD')) selRound = Math.min(ROUNDS.length - 1, selRound + 1);
      if (input.wasPressed('ArrowLeft', 'KeyA')) selRound = Math.max(0, selRound - 1);
      if (input.wasPressed('ArrowDown', 'KeyS')) selRound = Math.min(ROUNDS.length - 1, selRound + 4);
      if (input.wasPressed('ArrowUp', 'KeyW')) selRound = Math.max(0, selRound - 4);
      if (input.wasPressed('Enter', 'NumpadEnter', 'Space')) {
        if (isUnlocked(campaign, selRound)) {
          audio.play('click');
          startRound(selRound);
          screen = 'play';
        }
      } else if (input.mouse.clicked) {
        const hit = cardAt(input.mouse.x, input.mouse.y);
        if (hit != null) {
          if (hit === selRound && isUnlocked(campaign, hit)) {
            audio.play('click');
            startRound(hit);
            screen = 'play';
          } else {
            selRound = hit;
            audio.play('click');
          }
        }
      }
      if (screen === 'rounds' && input.wasPressed('Escape')) screen = 'title';
      return;
    }

    if (screen === 'play' && game) {
      if (game.state === 'playing') {
        if (paused) {
          if (input.wasPressed('KeyP', 'Enter', 'NumpadEnter', 'Space')) {
            paused = false;
            audio.play('click');
          } else if (input.wasPressed('KeyR')) {
            startRound(game.roundIndex);
          } else if (input.wasPressed('Escape')) {
            paused = false;
            selRound = game.roundIndex;
            screen = 'rounds';
            game = null;
          }
          return;
        }
        if (input.wasPressed('KeyP', 'Escape')) {
          paused = true;
          audio.play('click');
          return;
        }
        if (input.wasPressed('KeyR')) {
          startRound(game.roundIndex);
          return;
        }
        if (input.wasPressed('KeyM')) {
          audio.setMuted(!audio.muted);
          game.muted = audio.muted;
        }
        if (input.mouse.clicked) {
          const slot = clickFooterSlot(game, input.mouse.x, input.mouse.y);
          if (slot) audio.play('click');
        }
        updateRound(game, dt, input);
        if (game.state === 'complete' && !game.recorded) {
          game.recorded = true;
          recordRound(campaign, game.result);
        }
      } else if (game.state === 'complete') {
        if (input.wasPressed('Enter', 'NumpadEnter', 'Space')) {
          if (game.roundIndex + 1 < ROUNDS.length) {
            startRound(game.roundIndex + 1);
          } else {
            selRound = ROUNDS.length - 1;
            screen = 'rounds';
            game = null;
          }
        } else if (input.wasPressed('KeyR')) {
          startRound(game.roundIndex);
        } else if (input.wasPressed('Escape')) {
          selRound = game.roundIndex;
          screen = 'rounds';
          game = null;
        }
      } else if (game.state === 'caught') {
        if (input.wasPressed('Enter', 'NumpadEnter', 'Space', 'KeyR')) {
          startRound(game.roundIndex);
        } else if (input.wasPressed('Escape')) {
          selRound = game.roundIndex;
          screen = 'rounds';
          game = null;
        }
      }
    }
  }

  function render() {
    ctx.clearRect(0, 0, VIEW.W, VIEW.H);
    if (screen === 'title') {
      drawTitle(ctx, titleBg, clock);
    } else if (screen === 'rounds') {
      drawRoundsList(ctx, campaign, selRound, clock);
    } else if (screen === 'play' && game) {
      drawGame(ctx, game, clock);
      if (game.state === 'caught') drawCaught(ctx, game);
      else if (game.state === 'complete') drawComplete(ctx, game, campaign);
      else if (paused) drawPause(ctx, game);
    }
  }

  const loop = createLoop(
    (dt) => {
      update(dt);
      input.endFrame();
    },
    render,
  );
  loop.start();
}
