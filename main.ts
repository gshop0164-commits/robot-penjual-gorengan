// Robot Penjual Gorengan — cerita pendek untuk animasi AI.
// Program ini menulis satu cerita (maksimal 1000 karakter) ke /output/entry.txt.
// Cerita: komedi sci-fi yang hangat — robot tua penjual gorengan di gang Jakarta,
// yang ternyata menyimpan kenangan tentang kakek pembuatnya.
import { mkdirSync, writeFileSync } from "node:fs";

const story = `Setiap sore, di gang sempit dekat stasiun, robot tua bernama Bimo menggoreng bakwan di wajan hitam. Tangannya berkarat, matanya lampu kuning yang redup, tapi gorengannya selalu renyah.

Suatu senja yang hujan, seorang gadis kecil berhenti di depan gerobaknya. Tetes hujan jatuh ke minyak panas dan mendesis, uapnya naik seperti asap dapur. "Baunya seperti gorengan Kakek," bisiknya.

Bimo membeku. Di dadanya, sebuah panel tua berderit terbuka: selembar foto kusam — seorang kakek tersenyum sambil memeluk robot kecil yang baru jadi.

"Tuan Darma…" suara Bimo serak. "Beliau yang mengajariku menggoreng. Katanya, gorengan yang enak adalah obat rindu."

Gadis itu tertawa sambil menangis. Ia membeli sebungkus bakwan, lalu menempelkan stiker bunga di dahi Bimo.

Sejak hari itu, setiap sore Bimo menggoreng untuk satu pelanggan kecilnya — dan lampu di matanya tak pernah redup lagi.`;

// Penjaga gerbang: cerita harus 1–1000 karakter, bukan hanya spasi.
const text = story.trim();
if (text.length < 1 || text.length > 1000) {
  throw new Error(`Panjang cerita ${text.length} karakter, harus 1-1000.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Cerita ditulis: ${text.length} karakter -> /output/entry.txt`);
