import { defaultPose } from './walker.js';
import { AlleySound } from './sound.js';
import { surfaceMoisture } from './road-surface.js';
const $ = (id) => document.getElementById(id);
function icon(button, id, label, key) {
  button.querySelector('use').setAttribute('href', '#' + id);
  button.setAttribute('aria-label', label);
  button.title = label + (key ? ' (' + key + ')' : '');
}
export function attachControls(engine, walker, flags) {
  const canvas = $('scene'),
    panel = $('panel'),
    hud = $('hud'),
    settings = engine.post.settings;
  const touch = matchMedia('(pointer:coarse)').matches;
  const moisture = surfaceMoisture(engine.ctx.road);
  const surface = engine.ctx.road.material.userData.surface;
  const audio = new AlleySound((s, x) => moisture(s, x) * surface.uRain.value);
  walker.onStep = (...args) => audio.step(...args);
  let hideAt = Infinity,
    noticeTimer,
    guideState = false,
    usingMouse = false;
  const movement = new Set([
    'KeyW',
    'KeyS',
    'KeyA',
    'KeyD',
    'ShiftLeft',
    'ShiftRight',
    'ArrowLeft',
    'ArrowRight',
    'ArrowUp',
    'ArrowDown',
  ]);
  let drag = null,
    stick = null;
  function notice(text, ms = 2200) {
    const n = $('notice');
    n.textContent = text;
    n.classList.add('show');
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => n.classList.remove('show'), ms);
  }
  function show(delay = 3300) {
    hud.classList.remove('away');
    hideAt = performance.now() + delay;
  }
  function away() {
    if (!panel.hidden) return;
    if (document.activeElement?.tagName === 'BUTTON') document.activeElement.blur();
    hud.classList.add('away');
  }
  function closePanel(showHud = true) {
    panel.hidden = true;
    $('adjust').setAttribute('aria-expanded', 'false');
    if (showHud) show();
    canvas.focus({ preventScroll: true });
  }
  function togglePanel() {
    if (!panel.hidden) {
      closePanel();
      return;
    }
    if (document.pointerLockElement) document.exitPointerLock();
    walker.guide = 0;
    walker.stopKeys();
    document.body.classList.remove('clean');
    panel.hidden = false;
    $('adjust').setAttribute('aria-expanded', 'true');
    $('close').focus({ preventScroll: true });
    show(Infinity);
  }
  function sync() {
    const moving = !!walker.guide;
    if (moving === guideState) return;
    guideState = moving;
    const b = $('guide'),
      label = moving ? 'Pause walk' : 'Auto walk';
    icon(b, moving ? 'pause' : 'play', label, 'Space');
    b.querySelector('span').textContent = label;
    b.setAttribute('aria-pressed', String(moving));
  }
  function autoWalk() {
    if (!panel.hidden) closePanel(false);
    walker.toggleWalk();
    sync();
    show(walker.guide ? 1250 : 3200);
    canvas.focus({ preventScroll: true });
  }
  function home() {
    walker.teleport(defaultPose);
    flags.snap = true;
    closePanel();
  }
  function reverse() {
    walker.turn();
    closePanel();
  }
  async function mute() {
    try {
      const enabled = await audio.toggle();
      icon($('sound'), enabled ? 'unmuted' : 'muted', enabled ? 'Mute sound' : 'Enable sound', 'M');
      $('sound').setAttribute('aria-pressed', String(enabled));
      notice(enabled ? 'Sound on' : 'Sound off', 1100);
    } catch {
      notice('Audio is unavailable in this browser.');
    }
    show();
  }
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      notice('Full screen is unavailable in this window.');
    }
  }
  function photo() {
    flags.photo = () => {
      canvas.toBlob((blob) => {
        if (!blob) {
          notice('Could not save this frame.');
          return;
        }
        const anchor = document.createElement('a');
        const url = URL.createObjectURL(blob);
        anchor.href = url;
        anchor.download = 'Ameagari-' + new Date().toISOString().replaceAll(':', '-').split('.')[0] + '.png';
        anchor.click();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        notice('Photo captured', 1400);
      }, 'image/png');
    };
  }
  function end() {
    notice(
      touch ? 'End of the walk · Tap Auto walk to head back' : 'End of the walk · Press Space to head back',
      3300,
    );
    sync();
    show(6000);
  }
  walker.onEnd = end;
  $('sound').onclick = mute;
  $('expand').onclick = fullscreen;
  $('adjust').onclick = togglePanel;
  $('close').onclick = () => closePanel();
  $('photoButton').onclick = () => {
    photo();
    show();
  };
  $('guide').onclick = autoWalk;
  $('home').onclick = home;
  $('reverse').onclick = reverse;
  $('steady').checked = walker.steady = matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('quality').value = flags.mode;
  $('quality').onchange = (e) => {
    flags.mode = e.target.value;
    flags.resize = true;
  };
  $('lens').value = '0';
  $('lens').onchange = (e) => {
    const mm = Number(e.target.value);
    engine.setLens(mm);
    walker.sensitivity = mm === 30 ? 0.68 : mm === 50 ? 0.44 : 1;
    flags.snap = true;
  };
  $('steady').onchange = (e) => {
    walker.steady = e.target.checked;
  };
  $('automatic').onchange = (e) => {
    settings.auto = e.target.checked;
  };
  $('bias').oninput = (e) => {
    settings.exposure = Number(e.target.value);
    $('biasLabel').textContent = (settings.exposure > 0 ? '+' : '') + settings.exposure.toFixed(1) + ' EV';
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $('grain').checked = false;
    settings.grain = 0;
  }
  $('grain').onchange = (e) => {
    settings.grain = e.target.checked ? 0.017 : 0;
  };
  $('wet').onchange = (e) => {
    surface.uRain.value = e.target.checked ? 1 : 0;
  };
  $('bounce').onchange = (e) => {
    engine.uniforms.uBounce.value = e.target.checked ? 1.13 : 0;
  };
  document.addEventListener('fullscreenchange', () => {
    const full = !!document.fullscreenElement;
    icon($('expand'), full ? 'exitFull' : 'fullscreen', full ? 'Exit full screen' : 'Full screen', 'F');
    flags.resize = true;
  });
  $('expand').hidden = !document.fullscreenEnabled;
  const toggleHUD = () => {
    if (!panel.hidden) closePanel();
    const hidden = document.body.classList.toggle('clean');
    if (!hidden) show(5000);
  };
  const keys = {
    Space: autoWalk,
    KeyT: reverse,
    KeyH: toggleHUD,
    KeyP: photo,
    KeyM: mute,
    KeyF: fullscreen,
    KeyC: togglePanel,
    KeyR: home,
  };
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.code === 'Escape') {
      if (!panel.hidden) closePanel();
      else {
        walker.guide = 0;
        document.body.classList.remove('clean');
        show();
      }
      return;
    }
    if (!panel.hidden && e.code !== 'KeyC') return;
    if (e.code === 'Space' && document.activeElement?.tagName === 'BUTTON') return;
    if (movement.has(e.code)) {
      // A quick tap can start and finish between two animation frames.
      // Give a manual steering command immediate priority over the guide.
      if (!e.code.startsWith('Shift')) {
        walker.guide = 0;
        sync();
      }
      e.preventDefault();
      walker.keys.add(e.code);
      canvas.focus({ preventScroll: true });
      away();
    } else if (keys[e.code]) {
      e.preventDefault();
      if (!e.repeat) keys[e.code]();
    }
  });
  window.addEventListener('keyup', (e) => walker.keys.delete(e.code));
  function clearStick() {
    $('stick').hidden = true;
    stick = null;
    walker.stick.x = 0;
    walker.stick.y = 0;
  }
  function clearInput() {
    walker.stopKeys();
    clearStick();
    drag = null;
  }
  window.addEventListener('blur', clearInput);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInput();
      walker.guide = 0;
      audio.gate(false);
    } else {
      audio.gate(true);
      flags.snap = true;
    }
  });
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse' && !usingMouse && !drag && Math.abs(e.movementX) + Math.abs(e.movementY) > 0)
      show();
  });
  document.addEventListener('pointerlockchange', () => {
    usingMouse = document.pointerLockElement === canvas;
    if (usingMouse) {
      away();
      notice('Esc to release the mouse', 1700);
    } else show();
  });
  document.addEventListener('mousemove', (e) => {
    if (usingMouse) walker.look(e.movementX, e.movementY);
  });
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || usingMouse) return;
    if (!panel.hidden) {
      closePanel();
      return;
    }
    canvas.focus({ preventScroll: true });
    canvas.setPointerCapture(e.pointerId);
    if (e.pointerType === 'touch' && e.clientX < innerWidth * 0.44 && !stick) {
      clearStick();
      stick = { x: e.clientX, y: e.clientY, id: e.pointerId };
      const h = $('stick');
      h.style.left = stick.x + 'px';
      h.style.top = stick.y + 'px';
      h.hidden = false;
      h.firstElementChild.style.transform = 'none';
      away();
      return;
    }
    if (!drag) drag = { x: e.clientX, y: e.clientY, id: e.pointerId, distance: 0 };
  });
  canvas.addEventListener('pointermove', (e) => {
    if (usingMouse) return;
    if (e.pointerId === stick?.id) {
      const dx = e.clientX - stick.x,
        dy = e.clientY - stick.y;
      const mag = Math.max(42, Math.hypot(dx, dy));
      if (Math.hypot(dx, dy) > 3) {
        walker.guide = 0;
        sync();
      }
      walker.stick.x = dx / mag;
      walker.stick.y = -dy / mag;
      $('stick').firstElementChild.style.transform =
        'translate(' + (dx / mag) * 36 + 'px,' + (dy / mag) * 36 + 'px)';
    } else if (drag?.id === e.pointerId) {
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y;
      drag.x = e.clientX;
      drag.y = e.clientY;
      drag.distance += Math.hypot(dx, dy);
      if (drag.distance > 3) {
        const scale = e.pointerType === 'touch' ? 1.83 : 1.28;
        walker.look(dx * scale, dy * scale);
        away();
      }
    }
  });
  canvas.addEventListener('pointerup', (e) => {
    if (e.pointerId === stick?.id) {
      clearStick();
      show(1950);
    } else if (e.pointerId === drag?.id) {
      const click = drag.distance < 4;
      drag = null;
      if (click && e.pointerType === 'mouse' && canvas.requestPointerLock && !usingMouse) {
        try {
          canvas.requestPointerLock()?.catch(() => notice('Drag to look around'));
        } catch {
          notice('Drag to look around');
        }
      } else if (click) show();
      else if (touch) show(2400);
    }
  });
  canvas.addEventListener('pointercancel', clearInput);
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  hud.addEventListener('focusin', () => show(Infinity));
  hud.addEventListener('pointerleave', () => {
    if (panel.hidden && hideAt !== Infinity) hideAt = performance.now() + 2300;
  });
  let previousMotion = false;
  return {
    audio,
    notice,
    tick(pose) {
      sync();
      audio.update(pose);
      if (!pose.walking && previousMotion && touch) show(3000);
      previousMotion = pose.walking;
      if (performance.now() > hideAt && panel.hidden && !hud.classList.contains('away')) away();
    },
  };
}
