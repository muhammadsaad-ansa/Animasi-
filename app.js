const API_BASE = ""; // For hosted backend, set e.g. https://your-service.example
const $ = id => document.getElementById(id);
let lastOutput = "";
$("create").addEventListener("click", async () => {
  const idea = $("idea").value.trim();
  if (!idea) { alert("Tulis ide animasi terlebih dahulu."); return; }
  $("create").disabled = true; $("create").textContent = "AI SEDANG BEKERJA...";
  $("result").hidden = false; $("status").textContent = "MEMPROSES";
  $("output").textContent = "Menyiapkan tim AI...";
  const payload = { idea, style: $("style").value, quality: $("quality").value, duration: $("duration").value, mode: "automatic" };
  try {
    if (!API_BASE) throw new Error("Backend belum dipasang. Ini pratinjau rencana lokal.");
    const res = await fetch(API_BASE + "/api/collaborate", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
    if (!res.ok) throw new Error("Server merespons " + res.status);
    const data = await res.json(); lastOutput = data.result || JSON.stringify(data,null,2);
    $("status").textContent = "SELESAI";
  } catch (e) {
    lastOutput = `PRATINJAU WORKFLOW (belum terhubung ke server AI)\n\nIDE: ${idea}\nGAYA: ${payload.style}\nTARGET: ${payload.quality}\nDURASI: ${payload.duration}\n\n1. GEMINI — Buat logline, tema, karakter, dunia, dan alur cerita.\n2. CLAUDE — Kembangkan storyboard per adegan, kamera, pencahayaan, dan gerakan.\n3. CHATGPT — Periksa konsistensi, susun prompt model 3D dan prompt video/render.\n4. RENDER — Kirim aset/prompt ke Blender atau penyedia video yang kompatibel.\n\nCATATAN: ${e.message}\nTarget ${payload.quality} adalah target output. 18K memerlukan upscaling/render eksternal dan tidak dijamin tersedia dari generator video.`;
    $("status").textContent = "PRATINJAU";
  }
  $("output").textContent = lastOutput;
  $("create").disabled = false; $("create").textContent = "✦ MULAI KOLABORASI AI";
});
$("copy").addEventListener("click", async () => { if(lastOutput){try{await navigator.clipboard.writeText(lastOutput);alert("Hasil disalin.");}catch(e){alert("Tidak dapat menyalin pada perangkat ini.");}}});
