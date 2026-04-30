/// <reference types="vite/client" />

interface Window {
  electronAPI?: {
    showSaveDialog: (options: any) => Promise<any>;
    readFile: (filePath: string) => Promise<{ success: boolean; content?: string; error?: string }>;
    writeFile: (filePath: string, content: string) => Promise<{ success: boolean; error?: string }>;
    onOpenFile: (callback: (filePath: string) => void) => void;
  }
}
