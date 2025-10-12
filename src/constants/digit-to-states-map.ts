import type { CellState, DigitType } from "../types.ts";

const DIGIT_TO_STATES_MAP: Map<DigitType, CellState[][]> = new Map([
  [
    0,
    [
      ["RB", "RL", "RL", "BL"],
      ["TB", "RB", "BL", "TB"],
      ["TB", "TB", "TB", "TB"],
      ["TB", "TB", "TB", "TB"],
      ["TB", "TR", "TL", "TB"],
      ["TR", "RL", "RL", "TL"],
    ] as CellState[][],
  ],
  [
    1,
    [
      ["RB", "RL", "BL", "IDLE"],
      ["TR", "BL", "TB", "IDLE"],
      ["IDLE", "TB", "TB", "IDLE"],
      ["IDLE", "TB", "TB", "IDLE"],
      ["RB", "TL", "TR", "BL"],
      ["TR", "RL", "RL", "TL"],
    ] as CellState[][],
  ],
  [
    2,
    [
      ["RB", "RL", "RL", "BL"],
      ["TR", "RL", "BL", "TB"],
      ["RB", "RL", "TL", "TB"],
      ["TB", "RB", "RL", "TL"],
      ["TB", "TR", "RL", "BL"],
      ["TR", "RL", "RL", "TL"],
    ] as CellState[][],
  ],
  [
    3,
    [
      ["RB", "RL", "RL", "BL"],
      ["TR", "RL", "BL", "TB"],
      ["IDLE", "RB", "TL", "TB"],
      ["IDLE", "TR", "BL", "TB"],
      ["RB", "RL", "TL", "TB"],
      ["TR", "RL", "RL", "TL"],
    ] as CellState[][],
  ],
  [
    4,
    [
      ["RB", "BL", "RB", "BL"],
      ["TB", "TB", "TB", "TB"],
      ["TB", "TR", "TL", "TB"],
      ["TR", "RL", "BL", "TB"],
      ["IDLE", "IDLE", "TB", "TB"],
      ["IDLE", "IDLE", "TR", "TL"],
    ] as CellState[][],
  ],
  [
    5,
    [
      ["RB", "RL", "RL", "BL"],
      ["TB", "RB", "RL", "TL"],
      ["TB", "TR", "RL", "BL"],
      ["TR", "RL", "BL", "TB"],
      ["RB", "RL", "TL", "TB"],
      ["TR", "RL", "RL", "TL"],
    ] as CellState[][],
  ],
  [
    6,
    [
      ["RB", "RL", "RL", "BL"],
      ["TB", "RB", "RL", "TL"],
      ["TB", "TR", "RL", "BL"],
      ["TB", "RB", "BL", "TB"],
      ["TB", "TR", "TL", "TB"],
      ["TR", "RL", "RL", "TL"],
    ] as CellState[][],
  ],
  [
    7,
    [
      ["RB", "RL", "RL", "BL"],
      ["TR", "RL", "BL", "TB"],
      ["IDLE", "IDLE", "TB", "TB"],
      ["IDLE", "IDLE", "TB", "TB"],
      ["IDLE", "IDLE", "TB", "TB"],
      ["IDLE", "IDLE", "TR", "TL"],
    ] as CellState[][],
  ],
  [
    8,
    [
      ["RB", "RL", "RL", "BL"],
      ["TB", "RB", "BL", "TB"],
      ["TB", "TR", "TL", "TB"],
      ["TB", "RB", "BL", "TB"],
      ["TB", "TR", "TL", "TB"],
      ["TR", "RL", "RL", "TL"],
    ] as CellState[][],
  ],
  [
    9,
    [
      ["RB", "RL", "RL", "BL"],
      ["TB", "RB", "BL", "TB"],
      ["TB", "TR", "TL", "TB"],
      ["TR", "RL", "BL", "TB"],
      ["RB", "RL", "TL", "TB"],
      ["TR", "RL", "RL", "TL"],
    ] as CellState[][],
  ],
]);

export default DIGIT_TO_STATES_MAP;
