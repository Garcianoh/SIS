import sharp from 'sharp'
import { mkdirSync, readdirSync } from 'node:fs'
import { join, parse } from 'node:path'

const origem = 'imagens-originais'
const destino = 'public/img'
mkdirSync(destino, { recursive: true })

for (const ficheiro of readdirSync(origem)) {
  const { name } = parse(ficheiro)
  // heróis: 1920 px de largura; retratos: 800 px
  const largura = name.startsWith('hero-') ? 1920 : 800
  await sharp(join(origem, ficheiro))
    .rotate()
    .resize({ width: largura, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(join(destino, `${name}.webp`))
  console.log('ok', name)
}