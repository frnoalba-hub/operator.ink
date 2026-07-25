import sharp from 'sharp';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const source = resolve(root, 'public/operator-logo.png');

await sharp(source)
  .extract({ left: 18, top: 334, width: 992, height: 286 })
  .resize({ width: 900 })
  .png({ compressionLevel: 9 })
  .toFile(resolve(root, 'public/operator-wordmark.png'));

await sharp(source)
  .extract({ left: 22, top: 350, width: 270, height: 270 })
  .resize(256, 256, { fit: 'contain', background: '#090909' })
  .png({ compressionLevel: 9 })
  .toFile(resolve(root, 'public/operator-icon.png'));

await sharp({
  create: {
    width: 1200,
    height: 630,
    channels: 3,
    background: '#090909',
  },
})
  .composite([
    {
      input: Buffer.from('<svg width="1200" height="630"><rect x="914" width="286" height="630" fill="#3158f4"/><rect x="64" y="180" width="18" height="18" fill="#3158f4"/></svg>'),
    },
    {
      input: await sharp(resolve(root, 'public/operator-wordmark.png'))
        .resize({ width: 410 })
        .png()
        .toBuffer(),
      left: 64,
      top: 48,
    },
    {
      input: Buffer.from('<svg width="1080" height="390"><style>.h{font:700 60px Arial,sans-serif;fill:#f2efe7;letter-spacing:-2px}.p{font:400 23px Arial,sans-serif;fill:#c8c3b9}.v{font:700 38px Arial,sans-serif;fill:#090909;letter-spacing:-1px}</style><text x="0" y="70" class="h">Connect what customers see</text><text x="0" y="140" class="h">to how the work gets done.</text><text x="0" y="215" class="p">Web operations · lead systems · automation · internal software</text><text x="886" y="74" class="v">FIND</text><text x="864" y="124" class="v">ANSWER</text><text x="882" y="174" class="v">MOVE</text><text x="878" y="224" class="v">KNOW</text></svg>'),
      left: 64,
      top: 205,
    },
  ])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(resolve(root, 'public/og.jpg'));
