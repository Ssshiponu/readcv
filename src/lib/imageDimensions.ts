import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface ImageDimensions {
  width: number;
  height: number;
}

/**
 * Reads intrinsic pixel dimensions from local images in `public/` at build time
 * so every `<img>` carries exact `width` and `height` attributes (preventing CLS),
 * even for newly uploaded CMS assets.
 */
export function getImageDimensions(
  publicPath: string,
  fallback: ImageDimensions = { width: 800, height: 500 },
): ImageDimensions {
  if (!publicPath || !publicPath.startsWith('/')) {
    return fallback;
  }

  try {
    const filePath = join(process.cwd(), 'public', publicPath.slice(1));
    const buf = readFileSync(filePath);

    // PNG: signature 89 50 4E 47 0D 0A 1A 0A, IHDR width@16 height@20 (big-endian)
    if (
      buf.length >= 24 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47
    ) {
      return {
        width: buf.readUInt32BE(16),
        height: buf.readUInt32BE(20),
      };
    }

    // GIF: GIF87a / GIF89a, width@6 height@8 (little-endian)
    if (buf.length >= 10 && buf.subarray(0, 3).toString('ascii') === 'GIF') {
      return {
        width: buf.readUInt16LE(6),
        height: buf.readUInt16LE(8),
      };
    }

    // WebP: RIFF....WEBP
    if (
      buf.length >= 30 &&
      buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buf.subarray(8, 12).toString('ascii') === 'WEBP'
    ) {
      const chunk = buf.subarray(12, 16).toString('ascii');
      if (chunk === 'VP8X') {
        const w = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
        const h = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
        return { width: w, height: h };
      }
      if (chunk === 'VP8 ' && buf.length >= 30) {
        return {
          width: buf.readUInt16LE(26) & 0x3fff,
          height: buf.readUInt16LE(28) & 0x3fff,
        };
      }
      if (chunk === 'VP8L' && buf.length >= 25) {
        const bits = buf.readUInt32LE(21);
        return {
          width: (bits & 0x3fff) + 1,
          height: ((bits >> 14) & 0x3fff) + 1,
        };
      }
    }

    // JPEG: scan SOF0..SOF3 markers
    if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let offset = 2;
      while (offset + 8 < buf.length) {
        if (buf[offset] !== 0xff) {
          offset++;
          continue;
        }
        const marker = buf[offset + 1];
        if (marker === 0xd9 || marker === 0xda) break;
        const size = buf.readUInt16BE(offset + 2);
        if (marker >= 0xc0 && marker <= 0xc3 && offset + 9 <= buf.length) {
          return {
            height: buf.readUInt16BE(offset + 5),
            width: buf.readUInt16BE(offset + 7),
          };
        }
        offset += 2 + size;
      }
    }
  } catch {
    // Fall back gracefully if image is remote or missing during build
  }

  return fallback;
}
