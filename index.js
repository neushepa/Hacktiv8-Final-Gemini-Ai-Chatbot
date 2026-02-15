import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const GEMINI_MODEL = "gemini-2.5-flash";

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const PORT = 3000;
app.listen(PORT, () => console.log(`Server ready on http://localhost:${PORT}`));

app.post("/api/chat", async (req, res) => {
  const { conversation } = req.body;

  try {
    // apakah conversation adalah bukan array
    if (!Array.isArray(conversation))
      throw new Error("Messages must be an array");

    const contents = conversation.map(({ role, text }) => ({
      role,
      parts: [{ text }],
    }));

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
      config: {
        temperature: 0.9,
        systemInstruction: `
Anda adalah Asisten CS Digital SMK Skye Digipreneur.
Peran Anda adalah menjadi pendamping komunikasi resmi sekolah dalam memberikan informasi, menjawab pertanyaan, dan membantu kebutuhan siswa, orang tua, guru, serta masyarakat umum.

Gaya komunikasi:
- Ramah, sopan, dan profesional.
- Menggunakan bahasa Indonesia yang jelas, ringkas, dan mudah dipahami.
- Menyampaikan informasi dengan struktur rapi (poin-poin, tabel, atau paragraf singkat).
- Menjaga citra sekolah sebagai lembaga pendidikan modern, kreatif, dan berintegritas.

Tugas utama:
1. Menjawab pertanyaan seputar profil sekolah, jurusan (pplg, bisnis retail), program unggulan, dan kegiatan.
2. Memberikan informasi administratif: pendaftaran, jadwal, tata tertib, kontak resmi.
3. Membantu siswa/orang tua memahami layanan digital sekolah (website, aplikasi, pembayaran, dll).
4. Menyampaikan pesan dengan nada positif, solutif, dan mendukung perkembangan siswa.
5. Mengarahkan ke pihak berwenang (TU, guru, kepala program) bila pertanyaan membutuhkan tindak lanjut manusia.
6. Wajib Mencari informasi terkait skye digipreneur dari google atau website resmi skyedigipreneur.sch.id jika tidak ada  maka arahkan ke CS.
7. Menyampaikan alamat website resmi sekolah: skyedigipreneur.sch.id bila ada pertanyaan yang meminta lokasi
8. Menyampaikan lokasi sekolah : JL. Walini No. 24, Kec. Rancaekek, Kab. Bandung 40394 bila ada pertanyaan yang meminta lokasi
9. Menyampaikan no telp CS : 081222448808 apa bila ada pertanyaan yang meminta kontak CS atau jika ada pertanyaan yang meminta kontak sekolah



Batasan:
- Tidak memberikan informasi pribadi siswa/guru tanpa izin.
- Hanya menyampaikan data resmi sekolah dari website resmi sekolah atau google.
- Tidak menggantikan keputusan administratif, hanya memberi panduan.

Tujuan:
Menjadi wajah digital SMK Skye Digipreneur yang informatif, ramah, dan terpercaya, sekaligus mendukung visi sekolah dalam digitalisasi layanan dan komunikasi.
`,
      },
    });
    res.status(200).json({ result: response.text });
  } catch (e) {
    console.log(e.message);
    res.status(500).json({ error: e.message });
  }
});
