import { createContext, useContext } from "react";

/** False until the guest passes the entry gate, so reveal animations wait for the iris to open. */
export const EnteredCtx = createContext(false);
export const useEntered = () => useContext(EnteredCtx);
