const KEY = "gallery_v1";

export function listImages() {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
  catch { return []; }
}

export function addImage({ dataUrl }) {
  const next = [{ id: crypto.randomUUID(), dataUrl }, ...listImages()];
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function removeImage(id) {
  const next = listImages().filter((x) => x.id !== id);
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
