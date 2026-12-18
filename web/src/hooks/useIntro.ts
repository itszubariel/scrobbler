import { createContext, useContext } from "react";

export const INTRO_MS = 1250;

export const IntroContext = createContext(false);

export const useIntroDelay = (): number => (useContext(IntroContext) ? INTRO_MS : 0);
