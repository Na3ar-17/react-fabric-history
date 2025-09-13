import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { FabricHistory } from "../core/FabricHistory";
import {
  IFabricHistoryContext,
  IFabricHistoryProviderProps,
} from "../types/fabric.types";

const FabricHistoryContext = createContext<IFabricHistoryContext | null>(null);

export const FabricHistoryProvider: React.FC<IFabricHistoryProviderProps> = ({
  canvas,
  options,
  children,
}) => {
  const [history] = useState(() => new FabricHistory(canvas, options));
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const updateState = () => {
    setCanUndo(history.undoStack.length > 1);
    setCanRedo(history.redoStack.length > 0);
  };

  useEffect(() => {
    updateState();
  }, [history.undoStack.length, history.redoStack.length]);

  const contextValue: IFabricHistoryContext = useMemo(
    () => ({
      ...history,
      canUndo,
      canRedo,
      undo: async () => {
        await history.undo();
        updateState();
      },
      redo: async () => {
        await history.redo();
        updateState();
      },
      capture: async () => {
        await history.capture();
        updateState();
      },
      clear: () => {
        history.clear();
        updateState();
      },
      restore: async (index: number) => {
        await history.restore(index);
        updateState();
      },
    }),
    [history, canUndo, canRedo]
  );

  return (
    <FabricHistoryContext.Provider value={contextValue}>
      {children}
    </FabricHistoryContext.Provider>
  );
};

export const useFabricHistory = (): IFabricHistoryContext => {
  const context = useContext(FabricHistoryContext);

  if (!context) {
    throw new Error(
      "useFabricHistory must be used within a FabricHistoryProvider"
    );
  }

  return context;
};

export { FabricHistory } from "../core/FabricHistory";
export type {
  IFabricHistory,
  IFabricHistoryContext,
  IFabricHistoryOptions,
  IFabricHistoryProviderProps,
  IHistoryData,
} from "../types/fabric.types";
