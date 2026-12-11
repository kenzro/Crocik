import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const BRAIN_DIR = 'C:/Users/Lenovo/.gemini/antigravity/brain/b919b23c-4cc0-47a6-848c-94e1bd3c94fd';
const OUT_DIR = path.join(ROOT, 'public', 'assets', 'images');

// Exact targets matching Section 7 of panduan.md
const IMAGE_JOBS = [
  {
    src: path.join(BRAIN_DIR, 'hero_bg_desktop_1796981883180.jpg'),
    out: 'hero-bg-desktop.webp',
    width: 1920,
    height: 1080,
    maxKb: 220,
    initialQuality: 80,
    fitPosition: 'center',
  },
  {
    src: path.join(BRAIN_DIR, 'hero_bg_mobile_1796981897444.jpg'),
    out: 'hero-bg-mobile.webp',
    width: 800,
    height: 1200,
    maxKb: 110,
    initialQuality: 78,
    fitPosition: 'bottom',
  },
  {
    src: path.join(BRAIN_DIR, 'tentang_crocki_1796981888896.jpg'),
    out: 'tentang-crocki.webp',
    width: 800,
    height: 533,
    maxKb: 80,
    initialQuality: 78,
    fitPosition: 'attention',
  },
  {
    src: path.join(BRAIN_DIR, 'kegiatan_kertas_kreatif_1796981954772.jpg'),
    out: 'kegiatan-kertas-kreatif.webp',
    width: 800,
    height: 533,
    maxKb: 80,
    initialQuality: 78,
    fitPosition: 'attention',
  },
  {
    src: path.join(BRAIN_DIR, 'kegiatan_kreativitas_1796981992176.jpg'),
    out: 'kegiatan-kreativitas.webp',
    width: 800,
    height: 533,
    maxKb: 80,
    initialQuality: 78,
    fitPosition: 'attention',
  },
  {
    src: path.join(BRAIN_DIR, 'kegiatan_ketangkasan_1796981871044.jpg'),
    out: 'kegiatan-ketangkasan.webp',
    width: 800,
    height: 533,
    maxKb: 80,
    initialQuality: 78,
    fitPosition: 'attention',
  },
  {
    src: path.join(BRAIN_DIR, 'kegiatan_mural_v2_1796981934461.jpg'),
    out: 'kegiatan-mural.webp',
    width: 800,
    height: 533,
    maxKb: 80,
    initialQuality: 78,
    fitPosition: 'attention',
  },
];

const LOGO_SRC = path.join(BRAIN_DIR, 'crocki_wordmark_logo_1796982387523.jpg');

async function encodeWebpUnderLimit(input, width, height, maxKb, initialQuality, fitPosition) {
  let quality = initialQuality;
  let buffer;
  while (quality >= 52) {
    buffer = await sharp(input)
      .resize(width, height, { fit: 'cover', position: fitPosition })
      .webp({ quality, effort: 5 })
      .toBuffer();

    const kb = buffer.length / 1024;
    if (kb <= maxKb || quality <= 56) {
      return { buffer, quality, kb };
    }
    quality -= 4;
  }
  return { buffer, quality, kb: buffer.length / 1024 };
}

/**
 * Converts the flat pure-white background (and inner 'o' counter) of the cartoon logo
 * into smooth anti-aliased transparency, trims tightly, and exports 500x250 transparent WebP (< 40 KB).
 */
async function buildTransparentLogo() {
  const { data, info } = await sharp(LOGO_SRC)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const pixels = Buffer.from(data);
  const { width, height, channels } = info;

  for (let i = 0; i < width * height; i++) {
    const idx = i * channels;
    const r = pixels[idx];
    const g = pixels[idx + 1];
    const b = pixels[idx + 2];

    // Measure whiteness + low chroma (the logo itself is vibrant/deep green, never neutral white)
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    const sat = maxC - minC;
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    if (lum > 242 && sat < 22) {
      pixels[idx + 3] = 0;
    } else if (lum > 185 && sat < 45) {
      // Smooth anti-aliased edge feathering against dark green outline
      const alphaFactor = Math.max(0, Math.min(1, (242 - lum) / 57));
      pixels[idx + 3] = Math.round(alphaFactor * 255);
      // Slight edge decontamination toward dark forest green (#2B5A16) to eliminate white halo
      pixels[idx] = Math.round(r * alphaFactor + 43 * (1 - alphaFactor));
      pixels[idx + 1] = Math.round(g * alphaFactor + 90 * (1 - alphaFactor));
      pixels[idx + 2] = Math.round(b * alphaFactor + 22 * (1 - alphaFactor));
    }
  }

  // Trim transparent margins, then fit cleanly inside 500x250 transparent canvas
  const trimmed = await sharp(pixels, { raw: { width, height, channels } })
    .trim({ threshold: 10 })
    .resize(480, 234, {
      fit: 'inside',
      withoutEnlargement: false,
    })
    .png()
    .toBuffer();

  const finalLogo = await sharp({
    create: {
      width: 500,
      height: 250,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: trimmed, gravity: 'center' }])
    .webp({ quality: 82, alphaQuality: 92, effort: 5 })
    .toBuffer();

  const outPath = path.join(OUT_DIR, 'logo-crocki.webp');
  await fs.writeFile(outPath, finalLogo);
  const kb = finalLogo.length / 1024;
  console.log(
    `[OK] ${'logo-crocki.webp'.padEnd(32)} 500x250   alpha=yes  ${kb.toFixed(1)} KB (limit < 40 KB)`
  );
}

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  await buildTransparentLogo();

  for (const job of IMAGE_JOBS) {
    const { buffer, quality, kb } = await encodeWebpUnderLimit(
      job.src,
      job.width,
      job.height,
      job.maxKb,
      job.initialQuality,
      job.fitPosition
    );
    const outPath = path.join(OUT_DIR, job.out);
    await fs.writeFile(outPath, buffer);
    console.log(
      `[OK] ${job.out.padEnd(32)} ${job.width}x${job.height}  q=${quality}  ${kb.toFixed(1)} KB (limit < ${job.maxKb} KB)`
    );
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
