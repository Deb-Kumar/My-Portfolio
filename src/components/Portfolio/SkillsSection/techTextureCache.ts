import * as THREE from 'three';

const textureCache = new Map<string, THREE.CanvasTexture>();

/**
 * Generates and caches a crisp 256x256 WebGL CanvasTexture from a technology's SVG markup.
 * Returns immediately with a clean texture that updates as soon as the SVG image decodes.
 */
export function getTechLogoTexture(id: string, svgMarkup: string): THREE.CanvasTexture {
  const existing = textureCache.get(id);
  if (existing) return existing;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, size, size);
      const pad = 28;
      ctx.drawImage(img, pad, pad, size - pad * 2, size - pad * 2);
      texture.needsUpdate = true;
    }
    URL.revokeObjectURL(url);
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
  };
  img.src = url;

  textureCache.set(id, texture);
  return texture;
}
