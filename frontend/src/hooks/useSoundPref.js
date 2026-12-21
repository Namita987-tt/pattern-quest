import { useCallback, useEffect, useState } from "react";

const KEY = "patternQuest.sound";

const readPref = () => {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
};

export function useSoundPref() {
  const [soundOn, setSoundOn] = useState(readPref);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, soundOn ? "on" : "off");
    } catch (error) {
      console.warn("Sound setting could not be saved.", error);
    }
  }, [soundOn]);

  const toggle = useCallback(() => setSoundOn((v) => !v), []);
  return [soundOn, toggle];
}
