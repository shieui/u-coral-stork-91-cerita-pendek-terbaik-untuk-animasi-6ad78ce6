// Cerita Pendek Terbaik untuk Animasi AI
// Writes one original short story (Indonesian) to /output/entry.txt.
// Pure Node.js stdlib, no network, no dependencies, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY = `Setiap subuh, Nara, sembilan tahun, berdiri di ujung dermaga kayu yang lapuk dan melemparkan botol kaca ke laut. Dengan krayon peninggalan ayahnya, ia menggambar di kertas kecil: seekor paus bersayap, bulan yang bisa berenang, dan ayahnya, nelayan yang tak pernah pulang dari badai tiga tahun lalu.

Suatu pagi, ombak mengembalikan sebuah botol. Bukan botolnya. Di dalamnya ada gambar yang sama persis dengan gambar terakhirnya, paus bersayap itu, tapi di bawahnya tertulis dengan tulisan tangan yang ia kenali: "Terima kasih. Ayah melihatnya dari sini."

Nara menatap laut. Di kejauhan seekor paus melompat tinggi, dan sesaat, di punggungnya yang berkilau, tampak sosok seorang lelaki melambaikan tangan.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, STORY, "utf8");
console.log(`Wrote ${[...STORY].length} characters to ${outPath}`);
