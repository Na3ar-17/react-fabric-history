export type IHistoryData = {
  version: 1;
  snapshots: unknown[];
  index: number;
};

export interface IFabricHistory {
  undo(): Promise<void>;
  redo(): Promise<void>;
  capture(label?: string): void;
  canUndo(): boolean;
  canRedo(): boolean;
  exportHistory(): IHistoryData;
  loadHistoryFromJson(data: IHistoryData, apply?: boolean): Promise<void>;
  destroy(): void;
}
