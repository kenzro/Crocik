import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const BRAIN_DIR = 'C:/Users/Lenovo/.gemini/antigravity/brain/b919b23c-4cc0-47a6-848c-94e1bd3c94fd';
const UPLOAD_DIR = path.join(BRAIN_DIR, '.user_uploaded');
const OUT_DIR = path.join(ROOT, 'public', 'assets', 'images');

// Keep hero backgrounds & logo, and convert all 7 real user-uploaded photos to 800x533 WebP (< 80 KB)
const IMAGE_JOBS = [
  // User photo 1 -> Ketangkasan (vertical portrait: focus slightly above center so child on ladder + mentor are both framed)
  {
    src: path.join(UPLOAD_DIR, 'media_1796984863711_7781a8ae.jpg'),
    out: 'kegiatan-ketangkasan.webp',
    width: 800,
    height: 533,
    maxKb: 80,
    initialQuality: 80,
    verticalCropRatio: 0.34,
  },
  // User photo 2 -> Kreativitas (landscape)
  {
    src: path.join(UPLOAD_DIR, 'media_1796984912377_373bfad7.jpg'),
    out: 'kegiatan-kreativitas.webp',
    width: 800,
    height: 533,
    maxKb: 80,
    initialQuality: 80,
    fitPosition: 'centre',
  },
  // User photo 3 -> Tentang Crocki (landscape)
  {
    src: path.join(UPLOAD_DIR, 'media_1796984960384_4dbfc0cb.jpg'),
    out: 'tentang-crocki.webp',
    width: 800,
    height: 533,
    maxKb: 80,
    initialQuality: 80,
    fitPosition: 'centre',
  },
  // User photo 4 -> Kertas Kreatif (landscape)
  {
    src: path.join(UPLOAD_DIR, 'media_1796985051726_78ffb46a.jpg'),
    out: 'kegiatan-kertas-kreatif.webp',
    width: 800,
    height: 533,
    maxKb: 80,
    initialQuality: 80,
    fitPosition: 'centre',
  },
  // User photo 5 -> Mural (vertical portrait: focus middle band where kids are painting with palettes)
  {
    src: path.join(UPLOAD_DIR, 'media_1796985160939_7e38158f.jpg'),
    out: 'kegiatan-mural.webp',
    width: 800,
    height: 533,
    maxKb: 80,
    initialQuality: 80,
    verticalCropRatio: 0.32,
  },
  // User photo 6 -> Bermain di Alam (vertical portrait: focus kids + mentor + tent + pine trees)
  {
    src: path.join(UPLOAD_DIR, 'media_1796985216166_c171bc62.jpg'),
    out: 'kegiatan-bermain-di-alam.webp',
    width: 800,
    height: 533,
    maxKb: 80,
    initialQuality: 80,
    verticalCropRatio: 0.36,
  },
  // User photo 7 -> Bermain Sama Hewan (vertical portrait: focus bearded dragon on hat + full smiling boy's face)
  {
    src: path.join(UPLOAD_DIR, 'media_1796985239665_b399a71b.jpg'),
    out: 'kegiatan-bermain-hewan.webp',
    width: 800,
    height: 533,
    maxKb: 80,
    initialQuality: 80,
    verticalCropRatio: 0.26,
  },
];

async function encodeRealPhoto(job) {
  const meta = await sharp(job.src).rotate().metadata();
  const srcW = meta.width || job.width;
  const srcH = meta.height || job.height;

  let pipeline = sharp(job.src).rotate();

  // For portrait photos targeting 3:2 landscape, extract an explicit well-framed 3:2 window
  if (typeof job.verticalCropRatio === 'number' && srcH > srcW) {
    const cropW = srcW;
    const cropH = Math.min(srcH, Math.round((srcW * job.height) / job.width));
    const maxTop = Math.max(0, srcH - cropH);
    const top = Math.min(maxTop, Math.max(0, Math.round(maxTop * job.verticalCropRatio)));
    pipeline = pipeline.extract({ left: 0, top, width: cropW, height: cropH });
  }

  let quality = job.initialQuality;
  let buffer;
  while (quality >= 52) {
    buffer = await pipeline
      .clone()
      .resize(job.width, job.height, {
        fit: 'cover',
        position: job.fitPosition || 'centre',
      })
      .webp({ quality, effort: 5 })
      .toBuffer();

    const kb = buffer.length / 1024;
    if (kb <= job.maxKb || quality <= 56) {
      return { buffer, quality, kb, srcW, srcH };
    }
    quality -= 4;
  }
  return { buffer, quality, kb: buffer.length / 1024, srcW, srcH };
}

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  for (const job of IMAGE_JOBS) {
    const { buffer, quality, kb, srcW, srcH } = await encodeRealPhoto(job);
    const outPath = path.join(OUT_DIR, job.out);
    await fs.writeFile(outPath, buffer);
    console.log(
      `[OK] ${job.out.padEnd(32)} src=${srcW}x${srcH} -> ${job.width}x${job.height}  q=${quality}  ${kb.toFixed(1)} KB (< ${job.maxKb} KB)`
    );
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
