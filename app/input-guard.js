// Distances use the logical screen coordinates reported by the desktop.
const limits = { sensitive: 5, standard: 10, controller: 16 };
function pointerMode(value, platform = process.platform) {
  if (typeof value === "string" && Object.hasOwn(limits, value)) return value;
  return platform === "win32" ? "standard" : "sensitive";
}

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// While executing, always measure from the intended position. An accepted
// offset must never let the next step drift farther from its target.
function movedDuringAction(mode, expected, current) {
  return distance(expected, current) > limits[pointerMode(mode)];
}

// SARA v6: moving the mouse NEVER pauses SARA, however far or fast.
// Only typing on the keyboard, the Stop button, or Esc stops a request.
// (Before a click SARA moves the pointer back onto its target itself.)
function watchMovement() {
  return () => false;
}

function watchSettling() {
  return () => false;
}

// Windows sends a click wherever the cursor is. Use the user's tolerance to
// decide whether to retry a drifting pointer, never to accept a nearby click.
function alignWindowsPointer(target, current, screen, move, mode) {
  const atTarget = (p) => p.x === target.x && p.y === target.y;
  if (atTarget(current)) return;
  const physical = screen.dipToScreenPoint(target);
  // The user may be moving the mouse; just put the pointer back on target.
  // Mouse movement is not a takeover and must never pause SARA (v6).
  for (let attempt = 0; attempt < 5; attempt++) {
    move(physical);
    if (atTarget(screen.getCursorScreenPoint())) return;
  }
  throw Error("The pointer could not be aligned on the target.");
}

// A non-repeating key can stay marked down long after the last input.
// Check Windows idle time again on every positive sample. A fresh event,
// even on the same key, immediately restores the takeover signal.
function filterIdleKeyState(read, idleMs, lastEvent) {
  const stale = new Set();
  let own;
  function held(vk) {
    const state = read(vk);
    if (state >= 0) {
      stale.delete(vk);
      return state;
    }
    if (
      vk <= 18 ||
      vk === 27 ||
      vk === 46 ||
      (vk >= 91 && vk <= 93) ||
      (vk >= 160 && vk <= 165)
    )
      return state;
    const idle = idleMs();
    if (idle >= 2000 && idle < 0x80000000) {
      stale.add(vk);
      return 0;
    }
    // Our own mouse event resets GetLastInputInfo. It cannot turn a
    // previously stale key into a new key press. Any later event can.
    if (own != null && stale.has(vk) && lastEvent?.() === own) return 0;
    stale.delete(vk);
    return state;
  }
  held.pointerInput = (send) => {
    const before = lastEvent?.();
    const result = send();
    const after = lastEvent?.();
    if (after != null && after !== before) own = after;
    return result;
  };
  return held;
}
function* windowsKeys(held) {
  for (let vk = 8; vk < 223; vk++) {
    // Some media devices leave VK_MEDIA_PLAY_PAUSE latched even at rest.
    // It cannot type into the target. Still check every other keyboard key.
    if (vk === 0xb3) continue;
    // VK_GAMEPAD_A through VK_GAMEPAD_RIGHT_THUMBSTICK_LEFT are controller
    // states. A separately mapped keyboard key still counts as typing.
    if (vk >= 0xc3 && vk <= 0xda) continue;
    if (held(vk) < 0) yield vk;
  }
}
function windowsTyping(held) {
  return !windowsKeys(held).next().done;
}

// Windows can briefly report no foreground window during handover. Wait for
// an identified window only. A different visible window ends the wait now.
async function waitForWindow(active, expected, check, delay) {
  let window = active();
  for (let i = 0; !window && expected && i < 20; i++) {
    await delay(15);
    await check();
    window = active();
  }
  return window;
}

// Notepad can repeat the last VK_PACKET character in a burst. Give the
// receiving window time to process each code point, including surrogate pairs.
// The caller must supply the window selected before any approval wait.
async function typeWindowsText(text, driver, check, delay, target) {
  for (const character of text) {
    await check();
    if (!target || driver.active() !== target)
      throw Object.assign(Error("Paused · The target changed. Ask again."), {
        changed: true,
      });
    await driver.type(character);
    await delay(15);
  }
}

// Windows fires on key down. Only keys held at the first sample may
// remain down, and each loses its exception as soon as it's released.
async function waitForRelease(
  held,
  allowed,
  {
    signal,
    interrupted,
    delay = require("node:timers/promises").setTimeout,
    now = () => performance.now(),
  },
) {
  let remaining = new Set(allowed);
  const deadline = now() + 600;
  for (;;) {
    signal.throwIfAborted();
    const down = [...windowsKeys(held)];
    if (
      now() >= deadline ||
      interrupted() ||
      [1, 2, 4, 5, 6].some((button) => held(button) < 0) ||
      down.some((key) => !remaining.has(key))
    )
      throw Error("Paused · You took control");
    if (!down.length) return;
    remaining = new Set(down);
    await delay(12);
  }
}

function waitForApprovalRelease(held, options) {
  // Ctrl+Shift+Enter including the left and right modifier variants.
  return waitForRelease(held, [13, 16, 17, 0xa0, 0xa1, 0xa2, 0xa3], options);
}

function waitForEnterRelease(held, options) {
  return waitForRelease(held, [13], options);
}

// Screenshots and clicks depend on a display's bounds, scale and rotation.
// The work area alone changes whenever the Dock or taskbar does, for example
// when macOS adds a minimized window to the Dock, and that moves nothing on
// screen. Any other or unknown change still counts.
function displayMoved(changedMetrics) {
  return !(
    Array.isArray(changedMetrics) &&
    changedMetrics.length > 0 &&
    changedMetrics.every((metric) => metric === "workArea")
  );
}

module.exports = {
  displayMoved,
  filterIdleKeyState,
  pointerMode,
  movedDuringAction,
  watchMovement,
  watchSettling,
  alignWindowsPointer,
  windowsTyping,
  waitForWindow,
  typeWindowsText,
  waitForApprovalRelease,
  waitForEnterRelease,
};
