import * as React from "react";
import type { DigitType } from "../../types.ts";
import Digit from "../Digit/Digit.tsx";
import classes from "./styles.module.css";

const Clock = () => {
  const [time, setTime] = React.useState(
    new Date()
      .toLocaleTimeString("en-US", {
        hour12: true,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
      .replaceAll(" AM", "")
      .replaceAll(" PM", ""),
  );

  const [hours, minutes, seconds] = time.split(":");

  const [h1, h2] = [Number(hours?.at(0)), Number(hours?.at(1))] as [
    DigitType,
    DigitType,
  ];

  const [m1, m2] = [Number(minutes?.at(0)), Number(minutes?.at(1))] as [
    DigitType,
    DigitType,
  ];

  const [s1, s2] = [Number(seconds?.at(0)), Number(seconds?.at(1))] as [
    DigitType,
    DigitType,
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      const localTime = new Date()
        .toLocaleTimeString("en-US", {
          hour12: true,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
        .replaceAll(" AM", "")
        .replaceAll(" PM", "");

      setTime(localTime);
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className={classes["root"]}>
      <div className={classes["tuple-container"]}>
        <Digit digit={h1} />
        <Digit digit={h2} />
      </div>

      <div className={classes["divider"]} />

      <div className={classes["tuple-container"]}>
        <Digit digit={m1} />
        <Digit digit={m2} />
      </div>

      <div className={classes["divider"]} />

      <div className={classes["tuple-container"]}>
        <Digit digit={s1} />
        <Digit digit={s2} />
      </div>
    </div>
  );
};

export default Clock;
