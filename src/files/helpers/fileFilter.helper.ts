export const fileFilter = (
  req: Express.Request,
  file: Express.Multer.File,
  callback: (error: Error | null, acceptFile: boolean) => void
): void => {

  if (!file) {
    callback(new Error('File is empty'), false);
    return;
  }

  const fileExtension = (file.mimetype ?? '').split('/')[1]?.toLowerCase() ?? '';
  const allowedExtensions = ['jpg', 'jpeg', 'png', 'gif'];
  if (!allowedExtensions.includes(fileExtension)) {
    callback(new Error('Invalid file type'), false);
    return;
  }

  callback(null, true);
}