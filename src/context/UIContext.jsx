import { createContext, useContext, useState } from "react";

const UIContext = createContext();

export function UIProvider({ children }) {
  const [clubMode, setClubMode] = useState(false);
  
  return (
    <UIContext.Provider value={{ clubMode, setClubMode }}>
      {children}
    </UIContext.Provider>
  );
}

export const useUI = () => useContext(UIContext);
