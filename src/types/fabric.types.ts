export type IHistoryData = {
  version: string;
  snapshots: string[];
  index: number;
};

export interface IFabricHistoryOptions {
  limit?: number;
}

export interface IFabricHistory {
  canvas: import("fabric").Canvas;
  undoStack: IHistoryData[];
  redoStack: IHistoryData[];
  isRestoring: boolean;
  options?: IFabricHistoryOptions;
  previousState?: string;
  undo(): Promise<void>;
  redo(): Promise<void>;
  capture(): Promise<void>;
  restore(index: number): Promise<void>;
  clear(): void;
}

export interface IFabricHistoryContext extends IFabricHistory {
  canUndo: boolean;
  canRedo: boolean;
}

export interface IFabricHistoryProviderProps {
  canvas: import("fabric").Canvas;
  options?: IFabricHistoryOptions;
  children: import("react").ReactNode;
}
