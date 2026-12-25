import { createContext, useContext } from "react";

/* Vitesse des démos animées : 1 dans la doc, celle du récap dans le récap. */
export const Pace = createContext(1);
export const usePace = () => useContext(Pace);
