
export enum AppMode {
  WRITING = 'WRITING',
  BRAINSTORM = 'BRAINSTORM',
  ZEN = 'ZEN'
}

export interface CanvasState {
  content: string;
  mode: AppMode;
  lastSaved: Date;
}

export interface GeminiResponse {
  text: string;
  isError?: boolean;
}
