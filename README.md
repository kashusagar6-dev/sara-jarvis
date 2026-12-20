<div align="center">

<img src="assets/sara.png" width="140" alt="SARA logo" />

# SARA — Apna JARVIS 🤖

### Hindi mein sunti hai, sochti hai, aur screen dekh kar kaam karti hai

**Developer: NISHU** · Version 13.0.0 · Windows / macOS

[![Instagram](https://img.shields.io/badge/Instagram-%40shanir.ai-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/shanir.ai)
[![YouTube](https://img.shields.io/badge/YouTube-%40JavaGoat9-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@JavaGoat9)
[![Telegram](https://img.shields.io/badge/Telegram-%40shaniraii-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/shaniraii)

</div>

---

## 🎬 Demo Video

[![SARA Demo — click karke video dekho](docs/screenshots/cover.jpg)](docs/demo.mp4)

> Upar wali photo par click karo — poori demo video chalegi.
> "Hey SARA, Chrome browser kholo, isme YouTube search karo" — aur SARA khud kar deti hai.

![SARA demo](media/sara-demo.gif)

---

## ✨ SARA kya-kya karti hai?

| Feature | Detail |
|---|---|
| 🎙️ **"Hey SARA" wake word** | Bolte hi purple HUD on, animated aankhein blink karti hain |
| 🗣️ **Hindi / Hinglish voice** | Hindi mein bolo, Hindi mein jawab — background noise ignore |
| 👁️ **Screen dekh kar click** | Har click se pehle fresh screenshot, button verify karke hi click — andha click nahi |
| 🖱️ **Apna alag virtual mouse** | Purple gradient cursor khud chalta hai, tumhara mouse tumhare paas rehta hai |
| 🌐 **Chrome + YouTube** | "Chrome kholo, YouTube par music search karo" — sirf wahi search, extra kuch nahi |
| ✅ **Verify karke bolti hai** | Kaam asal mein hua tabhi "ho gaya" — jhootha done kabhi nahi |
| 🔐 **Approval sirf bade kaam par** | Paisa / delete / send par voice se "haan" — routine kaam bina roke |
| 🎨 **Premium Settings** | Bar size, mouse size, transparency — sab live slider se |
| 🔊 **ElevenLabs voice** | Apni pasand ki awaaz Settings se jodo |

---

## 📸 Screenshots

| Ask SARA bar (v13) | Premium Settings (v10) |
|---|---|
| ![Ask SARA bar](docs/screenshots/sara-v13-preview.png) | ![Premium Settings](docs/screenshots/sara-v10-preview.png) |

| Purple HUD | Dashboard |
|---|---|
| ![Purple HUD](docs/screenshots/sara-v8-hud-preview.png) | ![Dashboard](media/dashboard-dark.png) |

---

## 🚀 Kaise chalaye? (Windows)

1. **Node.js 22.13+** install karo — https://nodejs.org
2. Is repo ko download / clone karo
3. Folder ke andar **`run.bat`** par double-click karo
4. Pehli baar setup khud hoga (voice model download hoga, thoda time lagega) — kaali window band mat karna
5. App khule to **Connections** mein apni **Gemini API key** daalo
   - Free key yahan se milti hai: https://aistudio.google.com/apikey
   - ⚠️ Key sirf app ki Settings mein daalni hai, kisi ko bhejni nahi hai
6. Bolo: **"Hey SARA, YouTube kholo"** 🎉

```bash
# Ya terminal se:
npm ci
npm start
```

---

## 🧠 Brain (AI key)

SARA ko screen dekhne ke liye **vision wala model** chahiye:

- ✅ **Google Gemini** (free key, screen dekh sakta hai) — sabse best
- Text-only model (jaise DeepSeek) screen nahi dekh sakta, click andha rahega

Free key ki daily limit hoti hai — "unlimited free" nahi hai, sach yahi hai.

---

## ⚠️ Sach baatein (limits)

- Windows mein ek hi system cursor hota hai — click ke exact pal par cursor target par jaakar turant wapas aa jata hai. Ghumna-phirna SARA ke alag virtual mouse se hota hai.
- Galat click kabhi-kabhi ho sakta hai — **Esc** dabao, SARA ruk jayegi.
- Screen aur awaaz session ke time AI provider (Gemini) ko jaati hai — sensitive cheezein khuli mat rakho.
- Paisa, message, delete, post se pehle SARA tumhari "haan" maangegi.

---

## 👨‍💻 Developer

**NISHU** — bina coding seekhe, sirf WhatsApp par Muse se baat karke banaya gaya JARVIS.

- 📸 Instagram: [@shanir.ai](https://www.instagram.com/shanir.ai)
- ▶️ YouTube: [@JavaGoat9](https://www.youtube.com/@JavaGoat9)
- ✈️ Telegram: [@shaniraii](https://t.me/shaniraii)

---

## 📜 Licence & Credit

MIT Licence — dekho [LICENSE](LICENSE).

SARA **[Jiwa](https://github.com/AryaBandhu/jiwa)** (MIT) par based hai.
Original Jiwa copyright Aryabandhu aur Yashu Developer ka hai — credit unhi ko jaata hai. 🙏

<div align="center">

**⭐ Pasand aaye to star kar do — agli video mein mobile wala JARVIS aa raha hai! 📱**

</div>
