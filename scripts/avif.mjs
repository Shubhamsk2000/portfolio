// Writes a smaller AVIF next to each hero picture; the WebP stays as the fallback.
// Run `node scripts/avif.mjs` after changing any of them.
import sharp from 'sharp'

const FILES = ['parallax/l1-foreground', 'parallax/l2-hill', 'parallax/l3-bushes', 'parallax/l4-sky', 'pet/pikachu']

await Promise.all(FILES.map(async (name) => {
  const base = `public/images/${name}`
  const { size } = await sharp(`${base}.webp`).avif({ quality: 55, effort: 6 }).toFile(`${base}.avif`)
  console.log(`${name}.avif ${Math.round(size / 1024)} KB`)
}))
