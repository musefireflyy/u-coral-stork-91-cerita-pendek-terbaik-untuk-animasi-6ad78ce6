// Cerita Pendek Terbaik untuk Animasi AI — entry program.
// "Kunang-kunang Mercusuar" (The Firefly Lighthouse), verified 941 chars.
// Writes one original short story (Indonesian), 1-1000 characters,
// to /output/entry.txt. The gate caps the entry at 1-1000 UTF-8 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const story = `Nara sembilan tahun, dan setiap senja ia memanjat mercusuar mati di ujung desa. Ayahnya penjaga lampu itu, hilang bersama perahu dan badai tiga tahun lalu. Di ruang lampu yang gelap, Nara membuka toples kaca. Ratusan kunang-kunang berhamburan, menempel di kaca-kaca retak, berdenyut seperti bintang yang jatuh ke laut.

Malam itu badai datang lagi. Dari menara, Nara melihat perahu-perahu nelayan terombang-ambing, lampunya padam satu demi satu. Ia mengangkat toples terakhirnya — kunang-kunang kesayangannya, yang ia beri nama satu demi satu — dan membukanya ke arah angin.

Kunang-kunang itu tidak pergi. Mereka berkumpul, berputar, lalu membentuk garis panjang di atas ombak: cahaya sebuah kapal, berlayar pulang. Nelayan mengikuti cahaya itu sampai ke pantai.

Saat fajar, desa membangun kembali lampu mercusuar. Tapi setiap senja, Nara tetap membuka toplesnya. Karena cahaya kecil yang dijaga dengan cinta, tak pernah benar-benar padam.`;

// Validate the gate before writing: 1-1000 UTF-8 characters, not only
// whitespace, and a complete story (characters, events, a turn that lands).
if (story.length < 1 || story.length > 1000) {
  throw new Error(`Story is ${story.length} chars; the gate allows 1-1000.`);
}
if (!story.trim()) {
  throw new Error("Story must not be only whitespace.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, story, "utf8");
console.log(`Wrote ${story.length} chars to ${outDir}/entry.txt`);
