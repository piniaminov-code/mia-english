"use strict";
/* Shared by all lesson pages: what Mia does with a word besides hearing it.
   HerTurn - after "עכשיו תורך" she can record herself, and then hear the teacher and herself one after the other.
             The recording lives in memory for those few seconds only: it is never saved and never sent anywhere.
   Missed  - words that were missed in the games are asked once more before the recap.
   Both use the page's own stage, owl, sayLine, setBubble, Sfx, cheer, shuffle, sleep and alive. */

document.head.insertAdjacentHTML("beforeend", `<style>
.mic{width:84px; height:84px; flex:none; border:none; border-radius:50%; font-size:40px; line-height:1; cursor:pointer; visibility:hidden;
  background:linear-gradient(180deg,#FFA47E,var(--coral)); box-shadow:0 6px 0 #E0693C, var(--shadow); touch-action:manipulation; transition:box-shadow .08s linear;}
.mic.ready,.mic.asking,.mic.recording,.mic.me{visibility:visible;}
.mic.ready{animation:micReady 1.1s ease-in-out infinite;}
.mic.ready:active{transform:translateY(4px); box-shadow:0 2px 0 #E0693C;}
.mic.asking{opacity:.7;}
.mic.recording{background:#E5484D; box-shadow:0 0 0 calc(5px + 26px * var(--level, 0)) rgba(229,72,77,.3);}
.mic.me{background:linear-gradient(180deg,#5ED6C0,var(--teal)); box-shadow:0 6px 0 #2A9A87, var(--shadow); animation:micSays .35s ease-in-out infinite alternate;}
.bigcard.says{animation:micSays .35s ease-in-out infinite alternate;}
body.recording #repeatBtn,body.recording .bigcard{pointer-events:none;}
.turn{display:flex; flex-direction:column; align-items:center; gap:14px;}
.turn .bigcard{width:min(72vw,300px,42vh);}
.turn .bigcard .emo:not(.num){font-size:min(34vw,140px,20vh);}
@keyframes micReady{0%,100%{transform:scale(1);} 50%{transform:scale(1.09);}}
@keyframes micSays{from{transform:scale(1);} to{transform:scale(1.06);}}
@media (max-height:480px){ /* a phone on its side: the button stands beside the card, and the three answers stand in one row */
  .turn{flex-direction:row; gap:26px;}
  .turn .bigcard .word{font-size:30px;}
  .turn .bigcard .digit{font-size:19vh;}
  .optgrid:not(.four){grid-template-columns:repeat(3,1fr); width:min(88vw,460px);}
  .optgrid:not(.four) .opt{grid-column:auto; width:auto;}
}
@media (prefers-reduced-motion:reduce){.mic,.bigcard.says{animation:none !important;}}
</style>`);

const HerTurn = (() => {
  const FIRST = 5000, SHORT = 2600, AGAIN = 3500; // how long the button waits for a tap
  const LONGEST = 3500, QUIET = 800;              // a recording ends after this long, or after this much quiet
  const VOICE = 0.02;                             // louder than this is a voice
  const AC = window.AudioContext || window.webkitAudioContext;
  let off = !(AC && window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  let passed = 0; // words in a row that she did not record: the lesson stops waiting long
  let ctx = null;
  if (!off && navigator.permissions) navigator.permissions.query({ name: "microphone" }).then(p => { if (p.state === "denied") off = true; }).catch(() => {});

  /* the teaching card with the button under it: its place is kept from the start, and it is seen only when it is her turn */
  const card = html => off ? html : '<div class="turn">' + html + '<button type="button" class="mic" id="micBtn" aria-label="להקליט אותי אומרת את המילה">🎤</button></div>';

  const look = (btn, name, icon) => { btn.className = "mic " + name; btn.textContent = icon || "🎤"; };
  const tapWithin = (btn, ms) => new Promise(res => {
    const done = yes => { clearTimeout(t); btn.onclick = null; res(yes); };
    const t = setTimeout(() => done(false), ms);
    btn.onclick = () => done(true);
  });

  /* waits for her to record the word (up to three times), or moves on by itself */
  async function offer(en, s) {
    const btn = document.getElementById("micBtn");
    if (off || !btn) return sleep(2400);
    let tries = 0, wait = passed > 1 ? SHORT : FIRST;
    while (tries < 3 && !off) {
      look(btn, "ready");
      setBubble('<span class="en">' + en + '</span> 🎤');
      if (!await tapWithin(btn, wait) || !alive(s)) break;
      tries++;
      wait = AGAIN;
      await listenAndPlay(btn, en, s);
      if (!alive(s)) return;
    }
    passed = tries ? 0 : passed + 1;
    look(btn, "");
  }

  async function listenAndPlay(btn, en, s) {
    look(btn, "asking");
    Player.stop();
    let stream;
    try { ctx = ctx || new AC(); ctx.resume().catch(() => {}); } catch (e) { off = true; return; }
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: true } }); }
    catch (e) { off = true; return; } // no microphone, or the answer was no: the lesson goes on without the button
    let mine = null;
    try { mine = await record(btn, stream, s); }
    catch (e) { off = true; if (window.__logErr) window.__logErr("record", e && (e.message || e.name)); } // this device cannot do it
    document.body.classList.remove("recording");
    stream.getTracks().forEach(t => t.stop());
    if (off || !alive(s)) return;
    if (!mine) { look(btn, "asking"); setBubble("לא שמעתי אותך. עוד פעם? 🎤"); await sleep(1500); return; }
    look(btn, "asking", "👧");
    setBubble('<span class="en">' + en + '</span> 👂');
    await sleep(300); // the tablet moves back from the microphone to the loudspeaker
    const word = document.getElementById("bigcard");
    if (word) word.classList.add("says");
    owl.classList.add("talking");
    await sayLine({ key: "en/" + en, t: en, lang: "en" });
    owl.classList.remove("talking");
    if (word) word.classList.remove("says");
    if (!alive(s)) return;
    await sleep(250);
    look(btn, "me", "👧");
    await play(mine);
    if (!alive(s)) return;
    look(btn, "asking", "👧");
    Sfx.star(); cheer();
    await sleep(500);
  }

  /* records until she has finished the word; gives back the part with her voice, or null when nothing was heard */
  async function record(btn, stream, s) {
    const rec = new MediaRecorder(stream), chunks = [];
    rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    const stopped = new Promise(res => { rec.onstop = res; });
    const from = ctx.createMediaStreamSource(stream), meter = ctx.createAnalyser();
    meter.fftSize = 1024;
    from.connect(meter);
    const wave = new Float32Array(meter.fftSize);
    look(btn, "recording");
    document.body.classList.add("recording");
    rec.start();
    const start = performance.now();
    let voiceAt = 0, cut = false;
    for (;;) {
      await sleep(40);
      meter.getFloatTimeDomainData(wave);
      const level = Math.sqrt(wave.reduce((sum, v) => sum + v * v, 0) / wave.length), now = performance.now();
      btn.style.setProperty("--level", Math.min(1, level * 9).toFixed(2));
      if (level > VOICE) voiceAt = now;
      cut = document.hidden || !alive(s); // the screen went off, or she left the lesson
      if (cut || now - start > LONGEST || (voiceAt && now - voiceAt > QUIET)) break;
    }
    from.disconnect();
    rec.stop();
    await stopped;
    if (cut) return null; // a recording that was cut may not open, and that does not mean that this device cannot record
    const bytes = await new Blob(chunks, { type: rec.mimeType }).arrayBuffer();
    const sound = await new Promise((res, rej) => { const p = ctx.decodeAudioData(bytes, res, rej); if (p) p.catch(rej); });
    const data = sound.getChannelData(0), step = Math.round(sound.sampleRate / 100);
    let peak = 0;
    for (const v of data) if (Math.abs(v) > peak) peak = Math.abs(v);
    if (peak < VOICE * 1.5) return null;
    // without the silence before and after, and as loud as the teacher
    const loud = i => { for (let k = i; k < i + step && k < data.length; k++) if (Math.abs(data[k]) > Math.max(VOICE, peak * 0.12)) return true; return false; };
    let a = 0, b = data.length;
    while (a < b && !loud(a)) a += step;
    while (b > a && !loud(Math.max(0, b - step))) b -= step;
    const first = Math.max(0, a / sound.sampleRate - 0.12), last = Math.min(sound.duration, b / sound.sampleRate + 0.2);
    return { sound, at: first, length: last - first, gain: Math.min(0.9 / peak, 10) };
  }

  function play(mine) {
    return new Promise(res => {
      const from = ctx.createBufferSource(), volume = ctx.createGain();
      ctx.resume().catch(() => {});
      from.buffer = mine.sound;
      volume.gain.value = mine.gain;
      from.connect(volume);
      volume.connect(ctx.destination);
      from.onended = res;
      from.start(0, mine.at, mine.length);
      setTimeout(res, mine.length * 1000 + 600); // never stall the lesson
    });
  }

  return { card, offer };
})();

const Missed = (() => {
  const words = new Set();
  return {
    clear: () => words.clear(),
    note: en => words.add(en),
    /* asks the missed words of this lesson once more with ask(list), or goes straight to next(s) */
    async again(all, s, ask, next) {
      const list = shuffle(all.filter(w => words.has(w.en)));
      if (!list.length) return next(s);
      stage.innerHTML = "";
      setBubble("עוד פעם אחת, המילים שהתבלבלנו בהן 💪");
      await sleep(1400);
      if (alive(s)) ask(list);
    }
  };
})();
