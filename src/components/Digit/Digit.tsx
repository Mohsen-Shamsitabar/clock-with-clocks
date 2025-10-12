import * as React from "react";
import DIGIT_TO_STATES_MAP from "../../constants/digit-to-states-map.ts";
import type { DigitType } from "../../types.ts";
import Cell from "../Cell/Cell.tsx";
import classes from "./styles.module.css";

type Props = {
  digit: DigitType;
};

const Digit = (props: Props) => {
  const { digit } = props;

  const states = React.useMemo(() => DIGIT_TO_STATES_MAP.get(digit)!, [digit]);

  const renderCells = React.useCallback(() => {
    return states.map((row, i) =>
      row.map((state, j) => (
        <Cell
          key={`${i}-${j}`}
          cellState={state}
        />
      )),
    );
  }, [states]);

  return <div className={classes["digit"]}>{renderCells()}</div>;
};

export default Digit;
