import path from 'node:path'

export const isValidPath = (filePath: string) => {
  if (!filePath || typeof filePath !== 'string') return false;
  try {
    // Prevent directory traversal
    if (filePath.includes('..')) return false;

    // Ensure it's an absolute path
    if (!path.isAbsolute(filePath)) return false;

    // Restrict to allowed extensions for security
    const allowedExtensions = ['.md', '.markdown', '.txt'];
    const ext = path.extname(filePath).toLowerCase();
    if (!allowedExtensions.includes(ext)) return false;

    return true;
  } catch (e) {
    return false;
  }
};
