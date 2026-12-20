SARA App v14
Developer: NISHU

v14 mein naya:
- Har jagah naam SARA hai — purana naam UI se poori tarah hata diya
- Screen par SARA v14 dikhega

v13 mein naya:
- Bar space/kata text fix: bar chauda hai, "Ask SARA" poora dikhega,
  mic ke paas faltu space nahi
- Bar size slider live hai: ghumate hi bar chhota-bada dikhega
- Background halka transparent: Premium Settings mein transparency
  slider (40%-100%), live apply hota hai
- Screen par SARA v13 dikhega

v12 mein naya:
- Bar aadha cut fix: bar size badhao to height bhi saath badhti hai,
  SARA face, waveform aur mic button poora dikhega, kata nahi
- Screen dekh kar click: har click se pehle SARA fresh screenshot leti
  hai, button ka naam screen par verify karti hai (control map, na mile
  to OCR zoom karke padhti hai), tabhi click karti hai
- Button screen par saaf na mile to andha click nahi hoga — SARA ruk
  kar dobara dekhegi
- Screen par SARA v12 dikhega

Sach baat: screen dekhne ke liye vision wala model chahiye. Gemini key
Connections mein daalo (free key aistudio.google.com/apikey se) — Gemini
screen dekh sakta hai. DeepSeek jaisa text-only model screen nahi dekh
sakta, usse click andha hoga. Key sirf Settings/Connections mein daalo,
chat mein kabhi nahi.


LAPTOP PAR CHALAO (ek click):
1. Node.js 22.13+ install karo: https://nodejs.org
2. ZIP kholo, SARA folder ke andar run.bat par double-click karo
3. Pehli baar voice setup khud hoga (internet chahiye, ~70 MB download,
   kuch minute lagenge) — kaali window band mat karna
4. App khule to Connections/Settings mein apni Gemini API key daalo
   (chat mein mat bhejo)
5. "Hey SARA" ON karo aur bolo: "Hey SARA, YouTube kholo"

v11 mein naya — SARA face Ask bar + Premium Settings:
- Ball ki jagah SARA ka face hai, animated aankhein blink karti hain
- Beech mein "Ask SARA" type karne ka box, saath mein mic button
- Do-line wala Settings button app ke andar hi page kholta hai
- Premium Settings page: bar ka size, SARA mouse ka size (chhota-bada),
  side screen on/off + left/right, sab slider se manage karo
- ElevenLabs awaaz: key aur Voice ID sirf Settings mein daalo,
  "Awaaz test karo" se sun kar check karo. Key chat mein kabhi mat bhejo,
  wo sirf is computer par save hoti hai aur screen par wapas nahi dikhti
- Screen par SARA v11 dikhega

v9 mein naya — Hey SARA par purple HUD on:
- "Hey SARA" bolte hi poori screen par Ultron jaisa HUD on ho jata hai,
  lekin colour SARA jaisa purple gradient hai (purple -> pink -> orange)
- HUD effect ke saath aata hai: chamak ke saath frame khulta hai, upar
  "HEY SARA · SUN RAHI HOON" chip, ghumte rings wala orb, scan line aur
  neeche voice wave
- SARA ka alag virtual mouse bhi ab purple hai, saath mein "SARA" label
- Dashboard par bhi purple orb aur HUD corner frame hai, screen par
  SARA v11 dikhega
- HUD "go to sleep", Stop ya Esc se band ho jata hai; kuch na bolo to
  khud hat jata hai
- Tumhara asal mouse tumhare paas rehta hai — SARA use ghumati nahi
- Mouse hilane se pause nahi hoga (v6 wala fix barkarar)

SACH BAAT (Windows ki limit):
Windows mein poori screen par ek hi system cursor hota hai, dusra asal
mouse banana possible nahi hai. Isliye SARA ka cursor alag virtual hai,
lekin click ke exact pal par system cursor ko target par jaana padta hai
— wo turant tumhare mouse wali jagah par wapas aa jata hai. Matlab
ghumna-phirna SARA ke alag mouse se hota hai, tumhara mouse sirf click
ke ek pal ke liye hilta hai.

Sach baat: Windows par final test tumhare laptop par hoga.
Atke to screenshot bhej dena.

v11 mein naya:
- Routine kaam bina approval, jo bologe wahi hoga
- Approval sirf bade kaam par (paisa/delete/run/send), voice se "haan / allow kar do / send kar do"
- Background noise ignore, main voice sunegi
- "Chrome browser kholo isme YouTube search karo" asal mein Chrome mein YouTube kholega, screen par verify karke hi "khul gaya" bolegi, na khule to sach bolegi
- Message box par ek hi click, phir type, baar-baar click nahi
- Screen par SARA v11 dikhega, developer NISHU