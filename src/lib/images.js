const basePath = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function imagePath(filename) {
  return basePath + 'assets/images/' + filename;
}
