export function applyPaintingTheme(imageUrl: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = imageUrl;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return resolve();

      canvas.width = 50;
      canvas.height = 50;
      ctx.drawImage(img, 0, 0, 50, 50);

      const { data } = ctx.getImageData(0, 0, 50, 50);
      let rTotal = 0;
      let gTotal = 0;
      let bTotal = 0;
      let count = 0;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Ignore near-white/black borders so rich pigments dominate
        const brightness = (r + g + b) / 3;
        if (brightness > 25 && brightness < 230) {
          rTotal += r;
          gTotal += g;
          bTotal += b;
          count++;
        }
      }

      if (count === 0) return resolve();

      const r = Math.round(rTotal / count);
      const g = Math.round(gTotal / count);
      const b = Math.round(bTotal / count);

      // Perceived luminance to ensure readable foreground text
      const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const foreground = luminance > 0.55 ? "#1c1917" : "#fafaf9";

      const root = document.documentElement;
      root.style.setProperty("--primary", `rgb(${r}, ${g}, ${b})`);
      root.style.setProperty("--primary-foreground", foreground);
      root.style.setProperty("--ring", `rgb(${r}, ${g}, ${b})`);
      resolve();
    };

    img.onerror = () => resolve();
  });
}

export function resetPaintingTheme() {
  const root = document.documentElement;
  root.style.removeProperty("--primary");
  root.style.removeProperty("--primary-foreground");
  root.style.removeProperty("--ring");
}



