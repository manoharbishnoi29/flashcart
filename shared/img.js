export function compressImage(file, max = 900, q = 0.6) {
  return new Promise((ok, no) => {
    if (!file.type.startsWith("image/")) return no({ message: "Sirf photo (image) file chuno" });
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const r = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      ok(c.toDataURL("image/jpeg", q));
    };
    img.onerror = () => no({ message: "Photo padhi nahi ja saki" });
    img.src = url;
  });
}
