// Mouse and keyboard: click either picture, or hunt with arrows + Enter.
import { PANEL_L, PANEL_R, BUTTONS } from "./render.js";

export function panelAt(x, y) {
  for (const [index, panel] of [PANEL_L, PANEL_R].entries()) {
    if (x >= panel.x && x < panel.x + panel.w && y >= panel.y && y < panel.y + panel.h) {
      return { panel: index, x: x - panel.x, y: y - panel.y };
    }
  }
  return null;
}
export function buttonAt(x, y) {
  return BUTTONS.find((b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) || null;
}
export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (canvas.width / rect.width),
    y: (event.clientY - rect.top) * (canvas.height / rect.height),
  };
}
export function moveCursor(state, dx, dy) {
  state.cursor.x = Math.max(8, Math.min(592, state.cursor.x + dx));
  state.cursor.y = Math.max(8, Math.min(492, state.cursor.y + dy));
  state.hover = null;
}
