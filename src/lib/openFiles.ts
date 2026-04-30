import type { Editor } from "@tiptap/react";
import { db } from "./db";

export const openFile = (editor: Editor) => {
  editor.commands.clearContent();
  if (!editor) return;

  // Handle PWA Launch Queue (Web)
  if ("launchQueue" in window) {
    (window as any).launchQueue.setConsumer(async (launchParams: any) => {
      if (!launchParams?.files?.length) return;

      for (const fileHandle of launchParams.files) {
        const file = await fileHandle.getFile();
        const text = await file.text();
        await db.blogs.update(1, {
          title: file.name,
          text,
          updatedAt: new Date(),
          createdAt: new Date(),
        });
        editor.commands.setContent(text);
      }
    });
  }

  // Handle Electron File Association (Desktop)
  if (window.electronAPI) {
    window.electronAPI.onOpenFile(async (filePath: string) => {
      try {
        const response = await window.electronAPI!.readFile(filePath);
        if (response.success && response.content !== undefined) {
          // Extract filename from path
          const fileName = filePath.split(/[\\/]/).pop() || 'Unknown File';

          await db.blogs.update(1, {
            title: fileName,
            text: response.content,
            updatedAt: new Date(),
            createdAt: new Date(),
            // We could store filePath in the DB as well if we wanted to auto-save to it
          });
          editor.commands.setContent(response.content);
        } else {
          console.error("Failed to read file from Electron:", response.error);
        }
      } catch (err) {
        console.error("Electron openFile error:", err);
      }
    });
  }
};
