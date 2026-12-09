const form = document.getElementById("reportForm");
const generateBtn = document.getElementById("generateBtn");
const resetBtn = document.getElementById("resetBtn");
const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");
const reportOutput = document.getElementById("reportOutput");
const messageEl = document.getElementById("message");

function getVal(id, fallback = "-") {
    const el = document.getElementById(id);
    if (!el) return fallback;
    const value = el.value.trim();
    return value !== "" ? value : fallback;
}

function showMessage(text, isError = false) {
    messageEl.textContent = text;
    messageEl.style.color = isError ? "#f87171" : "#38bdf8";
}

function buildReportText() {
    const hostname = getVal("hostname");
    const incident = getVal("incident");
    const petugas = getVal("petugas");
    const durasi = getVal("durasi");
    const tiket = getVal("tiket", "0");
    const impact = getVal("impact", "0");
    const rootcause = getVal("rootcause");
    const progress = getVal("progress");
    const note = getVal("note");

    const timestamp = new Date().toLocaleString("id-ID", {
        dateStyle: "medium",
        timeStyle: "short"
    });

    return [
        "=== FOLLOW UP MONITORING & INCIDENT REPORT ===",
        `Waktu Generate : ${timestamp}`,
        `Hostname OLT   : ${hostname}`,
        `No. Incident   : ${incident}`,
        `Nama Petugas   : ${petugas}`,
        `Durasi Down    : ${durasi}`,
        `Jumlah Tiket   : ${tiket}`,
        `Potensi Impact : ${impact}`,
        "",
        "[PRE ROOTCAUSE]",
        rootcause,
        "",
        "[UPDATE PROGRESS]",
        progress,
        "",
        "[NOTE]",
        note
    ].join("\n");
}

generateBtn.addEventListener("click", () => {
    const reportText = buildReportText();
    reportOutput.value = reportText;
    showMessage("Laporan berhasil dibuat.");
});

resetBtn.addEventListener("click", () => {
    form.reset();
    reportOutput.value = "";
    showMessage("Form telah direset.");
});

copyBtn.addEventListener("click", async () => {
    const text = reportOutput.value.trim();
    if (!text) {
        showMessage("Generate report terlebih dahulu sebelum menyalin.", true);
        return;
    }

    try {
        await navigator.clipboard.writeText(text);
        showMessage("Laporan berhasil disalin ke clipboard.");
    } catch {
        reportOutput.select();
        document.execCommand("copy");
        showMessage("Laporan berhasil disalin.");
    }
});

downloadBtn.addEventListener("click", () => {
    const text = reportOutput.value.trim();
    if (!text) {
        showMessage("Generate report terlebih dahulu sebelum mengunduh file TXT.", true);
        return;
    }

    const rawHostname = getVal("hostname", "OLT-REPORT")
        .replace(/[^a-zA-Z0-9-_]+/g, "_");
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${rawHostname}_report.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showMessage(`File ${rawHostname}_report.txt berhasil diunduh.`);
});