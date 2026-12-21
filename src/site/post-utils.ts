export function postDate(value: string) {
  return new Date(/[T:]|UTC|GMT/.test(value) ? value : `${value} UTC`);
}

export function ogPath(path: string) {
  const slug = path.slice("/blog/".length).replace(/\/$/, "");
  return `/og/${slug || "index"}.png`;
}
