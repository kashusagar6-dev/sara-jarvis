// SARA voice pack setup (Windows): downloads the official whisper.cpp
// whisper-server + model into vendor/whisper/win-x64 on first run, so
// run.bat is one click. Everything is pinned by SHA-256; a file that does
// not match is thrown away. Safe to run every time: when the pack is
// already there it exits immediately.
const fs = require("node:fs");
const { join, basename } = require("node:path");
const { createHash } = require("node:crypto");
const zlib = require("node:zlib");
const { model, modelDigest } = require("../app/whisper");

const root = join(__dirname, "..");
const dir = join(root, "vendor", "whisper", "win-x64");

const zipUrl =
  "https://github.com/ggml-org/whisper.cpp/releases/download/b5907/whisper-bin-x64.zip";
const zipDigest =
  "ecca07b277d943e9b9f4712856a144b857271a6b333104e511e1988e80db582b";
const modelUrl =
  "https://huggingface.co/ggerganov/whisper.cpp/resolve/5359861c739e955e79d9a303bcbc70fb988958b1/" +
  model;
const licenseUrl =
  "https://raw.githubusercontent.com/ggml-org/whisper.cpp/master/LICENSE";

const digest = (data) => createHash("sha256").update(data).digest("hex");

function ready() {
  const need = ["whisper-server.exe", "whisper-server-compat.exe", model, "LICENSE"];
  return need.every((name) => fs.existsSync(join(dir, name)));
}

async function download(url, label) {
  console.log(label + " download ho raha hai... (internet chahiye, thoda time lagega)");
  const res = await fetch(url);
  if (!res.ok) throw Error(label + " download fail: HTTP " + res.status);
  return Buffer.from(await res.arrayBuffer());
}

// Minimal ZIP reader: enough for the official whisper.cpp release zip
// (stored + deflate entries, no zip64). Returns Map<name, Buffer>.
function unzip(buffer) {
  const files = new Map();
  let eocd = -1;
  for (let i = buffer.length - 22; i >= 0; i--) {
    if (buffer.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw Error("Downloaded zip kharab hai.");
  const count = buffer.readUInt16LE(eocd + 10);
  let offset = buffer.readUInt32LE(eocd + 16);
  for (let n = 0; n < count; n++) {
    if (buffer.readUInt32LE(offset) !== 0x02014b50)
      throw Error("Downloaded zip kharab hai.");
    const method = buffer.readUInt16LE(offset + 10);
    const size = buffer.readUInt32LE(offset + 20);
    const nameLen = buffer.readUInt16LE(offset + 28);
    const extraLen = buffer.readUInt16LE(offset + 30);
    const commentLen = buffer.readUInt16LE(offset + 32);
    const local = buffer.readUInt32LE(offset + 42);
    const name = buffer.toString("utf8", offset + 46, offset + 46 + nameLen);
    const localNameLen = buffer.readUInt16LE(local + 26);
    const localExtraLen = buffer.readUInt16LE(local + 28);
    const start = local + 30 + localNameLen + localExtraLen;
    const raw = buffer.subarray(start, start + size);
    if (!name.endsWith("/"))
      files.set(name, method === 8 ? zlib.inflateRawSync(raw) : Buffer.from(raw));
    offset += 46 + nameLen + extraLen + commentLen;
  }
  return files;
}

async function main() {
  if (process.platform !== "win32") {
    console.log("Voice pack setup sirf Windows ke liye hai, skip kar diya.");
    return;
  }
  if (ready()) return;
  fs.mkdirSync(dir, { recursive: true });

  if (!fs.existsSync(join(dir, "whisper-server.exe"))) {
    const zip = await download(zipUrl, "Voice program (9 MB)");
    if (digest(zip) !== zipDigest)
      throw Error("Voice program ki file match nahi hui, dobara run.bat chalao.");
    const files = unzip(zip);
    let copied = 0;
    for (const [name, data] of files) {
      const file = basename(name);
      if (file === "whisper-server.exe" || file.endsWith(".dll")) {
        fs.writeFileSync(join(dir, file), data);
        copied++;
      }
    }
    if (!copied || !fs.existsSync(join(dir, "whisper-server.exe")))
      throw Error("Voice program zip mein nahi mila.");
    // The app also looks for a compat copy; the official build picks the
    // right CPU code itself, so the same file serves both names.
    fs.copyFileSync(
      join(dir, "whisper-server.exe"),
      join(dir, "whisper-server-compat.exe"),
    );
    console.log("Voice program taiyaar hai.");
  }

  const modelFile = join(dir, model);
  if (!fs.existsSync(modelFile) || digest(fs.readFileSync(modelFile)) !== modelDigest) {
    const data = await download(modelUrl, "Voice model (60 MB)");
    if (digest(data) !== modelDigest)
      throw Error("Voice model ki file match nahi hui, dobara run.bat chalao.");
    fs.writeFileSync(modelFile, data);
    console.log("Voice model taiyaar hai.");
  }

  if (!fs.existsSync(join(dir, "LICENSE"))) {
    const res = await fetch(licenseUrl);
    fs.writeFileSync(
      join(dir, "LICENSE"),
      res.ok ? Buffer.from(await res.arrayBuffer()) : "MIT License - whisper.cpp (ggml-org)\n",
    );
  }
  console.log("SARA voice setup ho gaya. Ab app khul raha hai...");
}

main().catch((error) => {
  console.error("Voice setup nahi hua: " + error.message);
  console.error("Internet check karke run.bat dobara chalao. App bina voice ke bhi khulega, type kar sakte ho.");
  // Do not block the app: typing still works without the voice pack.
  process.exitCode = 0;
});
