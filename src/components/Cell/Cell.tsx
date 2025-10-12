import STATE_TO_ANGLE_MAP from "../../constants/state-to-angle-map.ts";
import type { CellState } from "../../types.ts";
import classes from "./styles.module.css";

type Props = {
  cellState?: CellState;
};

const Cell = (props: Props) => {
  const { cellState = "IDLE" } = props;

  const [firstAngle, secondAngle] = STATE_TO_ANGLE_MAP.get(cellState)!;

  return (
    <div className={classes["cell"]}>
      <div
        className={classes["hand"]}
        style={{ rotate: firstAngle }}
      />

      <div
        className={classes["hand"]}
        style={{ rotate: secondAngle }}
      />
    </div>
  );
};

export default Cell;
