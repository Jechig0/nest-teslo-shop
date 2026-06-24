

export const fileNamer = (
  req: Express.Request,
  file: Express.Multer.File,
  callback: (error: Error | null, filename: string) => void
): void => {

  if (!file) {
    callback(new Error('File is empty'), '');
    return;
  }

  const fileExtension = (file.mimetype ?? '').split('/')[1]?.toLowerCase() ?? '';
  const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
  const filename = `${file.fieldname}-${uniqueSuffix}.${fileExtension}`;

  callback(null, filename);
}