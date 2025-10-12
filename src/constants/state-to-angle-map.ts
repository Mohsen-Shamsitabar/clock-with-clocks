import type { CellState } from "../types.ts";

const STATE_TO_ANGLE_MAP = new Map<CellState, [`${string}deg`, `${string}deg`]>(
  [
    ["IDLE", ["135deg", "135deg"]],
    ["BL", ["90deg", "180deg"]],
    ["RB", ["0deg", "90deg"]],
    ["RL", ["0deg", "180deg"]],
    ["TB", ["90deg", "270deg"]],
    ["TL", ["180deg", "270deg"]],
    ["TR", ["0deg", "270deg"]],
  ],
);

export default STATE_TO_ANGLE_MAP;
