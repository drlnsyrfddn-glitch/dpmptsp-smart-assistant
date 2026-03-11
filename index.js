import 'dotenv/config'; // Memuat API key dari file .env [cite: 237, 284]
import express from 'express'; // Menyiapkan REST API [cite: 236, 285]
import cors from 'cors'; // Mengizinkan request lintas domain [cite: 239, 285]
import { GoogleGenAI } from '@google/genai'; // SDK Gemini Al terbaru [cite: 238, 275]

const app = express();
const port = process.env.PORT || 3000;

// Inisialisasi Google AI menggunakan API Key dari .env [cite: 277, 286]
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

// Konfigurasi Model Utama sesuai materi Sesi 3 [cite: 278, 287]
const GEMINI_MODEL = "gemini-2.5-flash"; 

app.use(cors()); // Middleware CORS [cite: 279, 288]
app.use(express.json()); // Middleware parsing JSON [cite: 280, 288]
app.use(express.static('public')); // Melayani file statis di folder public (HTML, JS, CSS) [cite: 383, 388]

// Endpoint Utama Chatbot [cite: 291, 293]
app.post('/generate-text', async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: 'Prompt is required' });
        }

        console.log("Pesan diterima:", prompt);

        // Memanggil model Gemini Al dengan konfigurasi parameter [cite: 301, 153]
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            // Format contents sesuai spesifikasi Sesi 3 [cite: 297, 300]
            contents: [
                {
                    role: "user",
                    parts: [{ text: prompt }]
                }
            ],
            // Pengaturan parameter untuk kreativitas dan instruksi sistem [cite: 305, 316]
            config: {
                temperature: 0.7, // Mengontrol keacakan (0.0 - 2.0). Nilai tinggi = lebih kreatif [cite: 199, 307]
                top_p: 0.95,      // Nucleus sampling untuk membatasi keacakan [cite: 199]
                top_k: 40,        // Membatasi pilihan kata pada token paling mungkin [cite: 199]
                // Menetapkan persona dan batasan asisten [cite: 209, 211, 308]
                systemInstruction: "Kamu adalah 'DPMPTSP Smart Assistant' Morowali. Bantu investor memahami potensi nikel, pariwisata, dan alur perizinan OSS RBA secara profesional. Gunakan poin-poin jika penjelasan panjang.."
            },
        });

        // Mengirimkan hasil teks kembali ke frontend [cite: 309, 318]
        res.status(200).json({ result: response.text });

    } catch (error) {
        console.error("Kesalahan Backend:", error.message);
        res.status(500).json({ error: 'Internal Server Error', message: error.message }); // Penanganan error [cite: 311, 319]
    }
});

// Menjalankan server [cite: 281, 282, 289]
app.listen(port, () => {
    console.log(`🚀 DPMPTSP Smart Assistant running on http://localhost:${port}`);
});