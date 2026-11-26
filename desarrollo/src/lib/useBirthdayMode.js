import { useEffect, useState } from "react";
import { config } from "../data/config";

const birthdayStartsAt = Date.parse(config.birthday);

export default function useBirthdayMode() {
  const [active, setActive] = useState(() =>
    config.birthdayVersionPreview || Date.now() >= birthdayStartsAt,
  );

  useEffect(() => {
    if (active || !Number.isFinite(birthdayStartsAt)) return undefined;
    let timer;
    const checkActivation = () => {
      window.clearTimeout(timer);
      const remaining = birthdayStartsAt - Date.now();
      if (remaining <= 0) {
        setActive(true);
        return;
      }
      timer = window.setTimeout(checkActivation, Math.min(remaining, 2_147_000_000));
    };
    const checkWhenVisible = () => {
      if (document.visibilityState === "visible") checkActivation();
    };
    checkActivation();
    document.addEventListener("visibilitychange", checkWhenVisible);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", checkWhenVisible);
    };
  }, [active]);

  return active;
}
