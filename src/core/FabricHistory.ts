import { Canvas } from "fabric";
import {
  IFabricHistory,
  IFabricHistoryOptions,
  IHistoryData,
} from "../types/fabric.types";

export class FabricHistory implements IFabricHistory {
  canvas: Canvas;
  options?: IFabricHistoryOptions | undefined;
  redoStack: IHistoryData[] = [];
  undoStack: IHistoryData[] = [];
  isRestoring: boolean = false;
  previousState?: string | undefined;

  constructor(canvas: Canvas, options?: IFabricHistoryOptions) {
    this.canvas = canvas;
    this.options = options;
  }

  private getCanvas() {
    if (!this.canvas) throw new Error("Fabric canvas instance is not defined");
    return this.canvas;
  }

  async capture() {
    if (this.isRestoring) return;
    try {
      const canvas = this.getCanvas();
      const currentState = await canvas.toJSON();

      if (!currentState) return;

      let currentStateString: string;

      try {
        currentStateString = JSON.stringify(currentState);
      } catch (error) {
        throw new Error(`Failed to serialize canvas state: ${error}`);
      }

      if (this.previousState === currentStateString) return;

      this.undoStack.push({
        version: "1.0.0",
        snapshots: [currentState],
        index: this.undoStack.length,
      });

      this.previousState = currentStateString;

      if (this.options?.limit && this.undoStack.length > this.options.limit) {
        this.undoStack.shift();
      }

      this.redoStack = [];
    } catch (error) {
      console.error("Error capturing canvas state:", error);
    }
  }

  async restore(index: number) {
    this.isRestoring = true;
    try {
      const canvas = this.getCanvas();
      const snapshot = this.undoStack[index];

      if (!snapshot) throw new Error("No snapshot found at the provided index");

      await canvas.loadFromJSON(
        snapshot.snapshots[0],
        this.canvas.renderAll.bind(this.canvas)
      );
    } catch (error) {
      console.error("Error restoring canvas state:", error);
    } finally {
      this.isRestoring = false;
    }
  }

  async undo() {
    if (this.undoStack.length <= 1 || !this.canvas) return;
    const lastState = this.undoStack.pop();
    const prevState = this.undoStack[this.undoStack.length - 1];

    if (lastState) this.redoStack.push(lastState);

    if (prevState) {
      await this.restore(prevState.index);
      this.previousState = JSON.stringify(prevState.snapshots[0]);
    }
  }

  async redo() {
    if (this.redoStack.length === 0 || !this.canvas) return;
    const nextState = this.redoStack.pop();

    if (!nextState) return;

    await this.restore(nextState.index);

    this.undoStack.push(nextState);
    this.previousState = JSON.stringify(nextState.snapshots[0]);
  }

  clear() {
    this.undoStack = [];
    this.redoStack = [];
    this.previousState = undefined;
  }
}
