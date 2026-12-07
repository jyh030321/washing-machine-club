// ══════════ 커스텀 설정 (숫자·색만 바꾸면 바로 반영 · 단위: 화면 430×852 기준 px) ══════════
// ── 세탁기 / 전체 ──
let washerSize = 500;     // 세탁기 본체 너비 (원본 비율 유지, 높이는 자동)
let washerY = 466;        // 세탁기 중심 y 위치 (클수록 아래로)
let U = 0.22;             // 이미지 UI 전체 배율 (키우려면 0.25, 줄이려면 0.2)
let outlineSize = 1;      // 이미지·패드 검은 외곽선 두께 (0이면 끔)
// ── 메인(Main) 화면 ──
let recmixMargin = 18;    // REC·MIX 버튼 ↔ 글자(REC / MIX) 사이 간격
// ── 믹스(Mix) 화면 ──
let drumSize = 312;       // 드럼(링 이미지) 지름 — 옷이 들어가는 공간도 같이 커짐
let playBtnSize = 40;     // 페이더 옆 재생 버튼
let faderSize = 66;       // 페이더 길이
let drawerBtnSize = 88;   // Beat / Midi / Mic 서랍 버튼 너비 (재생 버튼+페이더가 이 폭 안에 들어감)
let playFaderGap = 6;     // 재생 버튼 ↔ 페이더 사이 간격
let drawerColGap = 14;    // 서랍 칸(Beat / Midi / Mic)과 칸 사이 최소 간격
let knobSize = 28;        // 노브 크기 (노브 지름 = knobSize × 2.1)
let knobLineSize = 2.5;   // 노브 둘레 게이지 선 굵기
let waveBtnSize = 64;     // 파형(Wave) 버튼 너비
let recBtnSize = 34;      // 녹음(REC) 버튼 지름 (홈 버튼 왼쪽)
let padW = 172, padH = 58;// XY 패드 크기
// ── 녹음(REC) / 편집(Edit) 화면 ──
let editLift = 40;        // 녹음 화면 Edit 버튼을 위로 올리는 양
let editPlaySize = 44;    // 편집 화면 ▶ / Once / Loop 버튼 지름
let editDrumMax = 112;    // 편집 화면 드럼(파형) 최대 반지름
let editEqH = 88;         // 편집 화면 EQ 패드 높이
let editRailInset = 62;   // 크롭 페이더 좌우 여백 (START / END 글자 자리)
let fadeMaxSec = 2;       // Fade In / Out 노브 최대치(초)
// ── 글자 크기 ──
let titleTS = 30;
let knobTS = 7;
let panelTSL = 10;
let panelTSM = 8;
let waveDensity = 0.1;
let scrollPad = 40;        // 웹페이지처럼 아래로 내릴 때, 세탁기 맨 아래 밑에 남기는 여백 (클수록 더 내려감)
let beatY = 160;           // BEAT MAKER 박스의 Y 위치 (클수록 아래로)
let midiY = 160;           // MIDI 박스의 Y 위치 (클수록 아래로)
let maxFPS = 30;           // 화면 갱신 속도 (60=부드럽지만 폰이 뜨거워짐 · 30=절반 부하 · 24=더 시원)
let pixelCap = 1.5;        // 화면 해상도 상한 (2=선명 · 1.5=기본 · 1=가장 가벼움)
let sandRes = 160;       // 모래 입자 해상도 (클수록 입자가 작고 많아짐 · 140=굵게, 200=기본, 260=아주 곱게 / 너무 크면 느려짐)
let sandGrain = 0.5;     // 소리 날 때 입자 한 알의 크기(칸 단위. 1 = 1칸, 0.5 = 반 칸으로 아주 곱게, 2 = 굵게)
// ── 물 ──
let waterBlend = 'difference';   // 물 혼합 방식: 'difference' = 아래 이미지 색 반전 / 'exclusion' = 부드러운 반전 / 'source-over' = 그냥 덮기
let waterColor = [255, 255, 255]; // 물 색 (흰색 + difference = 완전 색 반전, 파랑 [23,43,255] 등을 넣으면 반전+색조)
let waterOpacity = 1;             // 물 진하기 0~1 (1 = 완전 반전, 0.5 = 반쯤)
// ── 모래 무늬(클라드니) ↔ 음높이 대응 ──
let sandPitchMin = 80;    // 이 주파수(Hz) 이하 = 가장 단순한 무늬
let sandPitchMax = 4000;  // 이 주파수(Hz) 이상 = 가장 복잡한 무늬 (줄이면 같은 음에서 더 복잡해짐)
let sandCurve = 0.75;     // 음높이 → 복잡도 곡선 (1 = 직선, 작을수록 저음부터 빨리 복잡해짐, 클수록 고음에서 급격히)
let sandSimple = 4;       // 가장 단순한 무늬의 복잡도 (n²+m²)
let sandComplex = 194;    // 가장 복잡한 무늬의 복잡도 (14²+... 최대 약 390까지 의미 있음, 클수록 촘촘)
let sandHold = 3;         // 새 음이 이 프레임 수만큼 이어져야 무늬 전환 (클수록 안정적, 작을수록 민감)
let sandBlend = 0.07;     // 무늬 전환 속도 (프레임당 비율, 클수록 빠르게 바뀜)
// ── 문구 / 색 ──
let titleText = 'WMC'; // 기본 타이틀
let subText = 'Washing Machine Club';
const BLUE = '#172BFF', PINK = '#FF00AE', WHITE = '#FFFFFF', GREY = '#EAEBEC', MID = '#D9D9D9';
// ═══════════════════════════════════════════════════════════════════════════════

// ===== Washing Machine Club : sketch.js (세로형, 슬라이드 색상 기준) =====
const LW = 430, LH = 852;
let S = 1, OX = 0, OY = 0;// 화면 맞춤 배율/오프셋



// ── Tone.js 체인: Player → PitchShift → Distortion → Delay → Filter → Gain → Limiter → 출력
const master = new Tone.Limiter(-1).toDestination();
const mainGain = new Tone.Gain(0.8).connect(master);

const filter = new Tone.Filter({ type: 'lowpass', frequency: 20000 }).connect(mainGain);
const reverb = new Tone.Reverb({ decay: 3.2, preDelay: 0.01, wet: 0 }).connect(filter);
const delay = new Tone.FeedbackDelay({ delayTime: '8n', feedback: 0, wet: 0 }).connect(reverb);   // 에코 → 리버브 → 필터
const distortion = new Tone.Distortion({ distortion: 0, wet: 0, oversample: '2x' }).connect(delay);
const shifter = new Tone.PitchShift({ pitch: 0, windowSize: 0.1 }).connect(distortion);    // Beat/파일용 (파일은 속도로 오른 피치를 상쇄)
const shifter2 = new Tone.PitchShift({ pitch: 0, windowSize: 0.1 }).connect(distortion);   // Midi/Mic용 (노브 피치 그대로)
// 세 채널(Beat·Midi·Mic) 모두 → 피치 → 왜곡 → 에코 → 필터 체인을 지난 뒤 mainGain(고정 출력)으로. 페이더는 체인 앞에서 각 채널 볼륨만 조절
const mainIn = new Tone.Gain(0.8).connect(shifter);        // Beat 채널 페이더
const subGain = new Tone.Gain(0.8).connect(shifter2);      // Midi 채널 페이더
const wave = new Tone.Waveform(128); mainGain.connect(wave);   // 수위선용 파형
const fft = new Tone.FFT(256); mainGain.connect(fft);           // 소리의 주파수 성분(스펙트럼) → 모래 무늬를 실시간으로 만듦



// ── 비트메이커: Main(Detergent) 슬롯용. 모든 악기 → shifter(= 피치/왜곡/에코/필터 체인) 공통 사용
const beatOut = new Tone.Gain(1).connect(mainIn);
const kick = new Tone.MembraneSynth({ pitchDecay: 0.05, octaves: 5, envelope: { attack: 0.001, decay: 0.3, sustain: 0 }, volume: -2 }).connect(beatOut);
const bSnare = new Tone.NoiseSynth({ noise: { type: 'white' }, envelope: { attack: 0.001, decay: 0.16, sustain: 0 }, volume: -8 }).connect(new Tone.Filter(1500, 'highpass').connect(beatOut));
const hat = new Tone.NoiseSynth({ noise: { type: 'white' }, envelope: { attack: 0.001, decay: 0.04, sustain: 0 }, volume: -16 }).connect(new Tone.Filter(7000, 'highpass').connect(beatOut));
const perc = new Tone.MembraneSynth({ pitchDecay: 0.02, octaves: 2, envelope: { attack: 0.001, decay: 0.2, sustain: 0 }, volume: -8 }).connect(beatOut);
const bass = new Tone.Synth({ oscillator: { type: 'sine' }, envelope: { attack: 0.005, decay: 0.3, sustain: 0.3, release: 0.15 }, volume: -4 }).connect(beatOut);
const ROWS = ['Kick', 'Snare', 'Hats', 'Perc', 'Bass', 'Rec'];   // Rec = 내가 녹음/편집한 소리
const pat = ROWS.map(() => new Array(16).fill(false));      // 6줄 × 16스텝
[[0, 6, 10], [4, 12], [0, 2, 4, 6, 8, 10, 12, 14], [], [0, 10]].forEach((a, r) => a.forEach(c => { pat[r][c] = true; }));   // 기본 붐뱁 패턴
let bpm = 90, swingPct = 56, step = 0, playStep = -1;
let beatSamp = null, beatSampDur = 1;                       // Beat의 Rec 줄에서 쓰는 샘플(편집 화면 → USE IN BEAT)
function buildBeatSamp(buf) { if (beatSamp) beatSamp.dispose(); beatSamp = new Tone.Sampler({ urls: { C4: buf }, release: 0.05 }).connect(beatOut); beatSampDur = buf.duration; }
const beatClock = new Tone.Clock(time => {                  // Transport와 별개 클럭(16분음표) → Dry Sheet와 충돌 없음
  const s = step % 16, d = 1 / beatClock.frequency.value;
  const t = time + (s % 2 ? 2 * d * swingPct / 100 - d : 0);   // 스윙: 홀수 스텝을 뒤로 민다
  if (pat[0][s]) kick.triggerAttackRelease('C2', d, t);
  if (pat[1][s]) bSnare.triggerAttackRelease(d * 0.8, t);
  if (pat[2][s]) hat.triggerAttackRelease(d * 0.3, t);
  if (pat[3][s]) perc.triggerAttackRelease('G4', d * 0.5, t);
  if (pat[4][s]) { bass.oscillator.type = oscType; bass.triggerAttackRelease('C2', d * 1.5, t); }   // 파형 버튼 = 베이스 음색
  Tone.Draw.schedule(() => { playStep = s; }, t);
  step++;
}, 4);



// ── MIDI 롤: Sub(Softener) 슬롯용. 악기 = 녹음한 소리(샘플러) 또는 신스 → subGain(Softener 페이더)
const MIDI_NOTES = ['C5', 'A4', 'G4', 'E4', 'D4', 'C4', 'A3', 'G3'];   // 도 펜타토닉(아무렇게 찍어도 어울림), 위가 높은 음
const midi = MIDI_NOTES.map(() => new Array(16).fill(false));
[[3, 0], [3, 8], [2, 4], [2, 12], [0, 6], [4, 10]].forEach(([r, c]) => { midi[r][c] = true; });   // 데모 멜로디
const midiSynth = new Tone.PolySynth(Tone.Synth, { oscillator: { type: 'triangle' }, envelope: { attack: 0.01, decay: 0.2, sustain: 0.3, release: 0.3 }, volume: -6 }).connect(subGain);
let sampler = null, useSample = true, mPlay = -1, sampDur = 1;
function buildSampler(buf) {                                // Sub 소리가 로드되면 샘플러로도 준비 (C4 = 원음)
  if (sampler) sampler.dispose();
  sampler = new Tone.Sampler({ urls: { C4: buf }, release: 0.15 }).connect(subGain);
  sampDur = buf.duration;
}
// 샘플은 음 길이와 상관없이 '끝까지' 재생: 낮은 음은 느리게 재생돼서 짧은 길이만 울리면 앞부분만 나오고 소리가 사라져 보임
function playMidi(inst, notes, d, t) {
  const arr = [].concat(notes);
  if (inst === sampler) arr.forEach(n => { const rate = Math.pow(2, (Tone.Frequency(n).toMidi() - 60) / 12); inst.triggerAttackRelease(n, constrain(sampDur / rate, 0.1, 8), t); });
  else inst.triggerAttackRelease(arr, d, t);
}
const midiInst = () => (useSample && sampler && sampler.loaded ? sampler : midiSynth);

// ── 공용 시퀀서 클럭: Beat와 Midi의 스타트 및 박자를 항상 동일하게 동기화
let seqStep = 0;
const seqClock = new Tone.Clock(time => {
  const s = seqStep % 16, d = 1 / seqClock.frequency.value;
  const t = time + (s % 2 ? 2 * d * swingPct / 100 - d : 0);

  if (on[0] && mainMode === 'beat') {
    if (pat[0][s]) kick.triggerAttackRelease('C2', d, t);
    if (pat[1][s]) bSnare.triggerAttackRelease(d * 0.8, t);
    if (pat[2][s]) hat.triggerAttackRelease(d * 0.3, t);
    if (pat[3][s]) perc.triggerAttackRelease('G4', d * 0.5, t);
    if (pat[4][s]) { bass.oscillator.type = oscType; bass.triggerAttackRelease('C2', d * 1.5, t); }
    if (pat[5][s] && beatSamp && beatSamp.loaded) beatSamp.triggerAttackRelease('C4', min(beatSampDur, 6), t);
    Tone.Draw.schedule(() => { playStep = s; }, t);
  }

  if (on[1] && subMode === 'midi') {
    const notes = MIDI_NOTES.filter((n, r) => midi[r][s]);
    if (notes.length) {
      const inst = midiInst();
      if (inst === midiSynth) midiSynth.set({ oscillator: { type: oscType } });
      playMidi(inst, notes, d * 0.9, time);
    }
    Tone.Draw.schedule(() => { mPlay = s; }, time);
  }

  seqStep++;
}, 4);




// ── 라이브 마이크 채널: 마이크 → micGain → 왜곡/에코/필터 체인 (스피커로 쓰면 하울링 → 이어폰 권장)
const micGain = new Tone.Gain(0.8).connect(shifter2);
let micStream = null, micNode = null, micMsg = '';
function micHelp(err) {                                       // 마이크가 막혔을 때 이유와 해결 방법을 화면에 알려줌
  const n = (err && err.name) || 'Error';
  toast('Mic blocked (' + n + ')\n' + (n === 'NotAllowedError' ? 'Allow the microphone: Safari aA > Website Settings > Microphone. Inside the p5 page it may stay blocked: open the sketch in its own tab.' : 'Audio is busy. Reload the page and try again.'), 6000);
}
function toggleMic() {
  if (on[3]) {
    on[3] = false; try { micNode.disconnect(); } catch (e) {}
    if (micStream) micStream.getTracks().forEach(t => t.stop());
    micStream = micNode = null; if (sr.state !== 'rec') setAudioMode(false); return;
  }
  micMsg = '';
  setAudioMode(true);                                       // iOS: 'playback' 모드에선 마이크가 InvalidStateError로 막힘 → 먼저 마이크 모드로
  navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).then(st => {
    micStream = st; micNode = Tone.getContext().createMediaStreamSource(st); Tone.connect(micNode, micGain); on[3] = true;
  }).catch(err => { micMsg = 'Mic blocked'; setAudioMode(false); micHelp(err); });
}

let mainP = null, subP = null;                              // 메인/서브 플레이어
const on = [false, false, false];                           // 재생 상태: Main, Sub, Snare
let curRate = 1, tRate = 1, angle = 0, oscType = 'sine';
let mainMode = 'none', subMode = 'none', panel = null, recTab = 'rec';   // subMode: none/file/midi, recTab: 'rec'/'midi'                      // 메인 소스: none/file/beat, 열린 패널: null/'beat'/'rec'
let clothes = null, gray = null, vivid = null, blurImg = null;                            // 업로드 이미지, 흑백 버전




// ── 이미지 에셋: Images/ 폴더 → 없으면 루트 → 둘 다 없으면 직접 그린 UI로 대체
const IMG = {};
const ASSETS = {                                            // 키: [후보 파일명...] (앞에서부터 찾음)
  bg: ['Background.png'],
  washer: ['Toggles_Washer.png'],                           // 세탁기 본체 (배경 위, 컨트롤 아래)
  btn: ['Toggles_Detergent.png'], drum: ['Toggles_Clothes.png'],
  fader: ['Toggles_Fader.png'], faderBtn: ['Toggles_FaderButton.png'],
  knob: ['Toggles_Knob.png'], rec: ['Toggles_Recording.png'],
  playOff: ['Toggles_PlaybuttonOff.png', 'Toggles_PlayButtonOff.png'],
  playOn: ['Toggles_PlayButtonOn.png', 'Toggles_PlaybuttonOn.png'],
  sawOff: ['Toggles_SawtoothOff.png'], sawOn: ['Toggles_SawtoothOn.png']
};
const WAVE_LINE = 2;                                      // 파형 버튼 위 선 굵기 (얇게: 0.5 ~ 굵게: 1.5)
const SHOW_TEXT = { btn: true, knob: true };               // 이미지에 글자가 이미 있으면 false로
let pending = Object.keys(ASSETS).length + 2, readyAt = -1;   // 이미지(+폰트)가 다 준비될 때까지 첫 화면을 숨김
function loadAssets() {
  for (const [k, names] of Object.entries(ASSETS)) {
    const paths = names.flatMap(n => ['Images/' + n, n]);   // Images/ 폴더 우선, 없으면 루트
    const tryAt = i => loadImage(paths[i], im => { IMG[k] = im; pending--; }, () => { if (i + 1 < paths.length) tryAt(i + 1); else pending--; });
    tryAt(0);
  }
}


function shadowOn(k = 1) {                                  // 캔버스 그림자 (화면 배율 반영, push/pop으로 복원됨)
  const d = S * pixelDensity(), c = drawingContext;
  c.shadowColor = 'rgba(0,0,0,0.38)'; c.shadowBlur = 7 * k * d; c.shadowOffsetX = 3 * k * d; c.shadowOffsetY = 3 * k * d;
}

function glowOn(col = 'rgba(23, 43, 255, 0.85)', blur = 14) {
  const d = S * pixelDensity(), c = drawingContext;
  c.shadowColor = col;
  c.shadowBlur = blur * d;
  c.shadowOffsetX = 0;
  c.shadowOffsetY = 0;
}



// ── 폰트: Helvetica Extended Black.ttf (Images/ 또는 루트에 두면 자동 적용, 없으면 기본 Helvetica)
let FONT = null, FS = 1;
const FONT_FILES = ['Fonts/Helvetica_Extended_Black.ttf', 'Fonts/Helvetica Extended Black.ttf'];   // 밑줄 이름(웹 호스팅용) 우선, 공백 이름(에디터)도 시도

function loadFontFile(i = 0) {
  if (i >= FONT_FILES.length) { pending--; return; }
  loadFont(FONT_FILES[i],
    f => { FONT = f; FS = 0.8; textFont(FONT); pending--; }, // 성공 시 p5.Font 객체 저장
    () => loadFontFile(i + 1)                                // 실패 시 다음 경로 시도
  );
}
// 한글 폰트: 글자에 한글이 있으면 neurimboGothicRegular.otf로 표시 (Fonts/ 또는 루트에 두면 자동 적용)
let KFONT = null, koScale = 1;   // koScale: 한글 타이틀 크기 배율 (크기만 조절하고 싶을 때)
const KFONT_FILES = ['Fonts/neurimboGothicRegular.otf', 'neurimboGothicRegular.otf', 'Images/neurimboGothicRegular.otf'];
const hasKo = t => /[\u1100-\u11FF\u3130-\u318F\uA960-\uA97F\uAC00-\uD7AF\uD7B0-\uD7FF]/.test(t || '');
// 어디서든 한글이 들어간 글자는 자동으로 느림보고딕으로 그림 (text / textWidth를 감싸서 글자별로 폰트를 고름)
(function () {
  const P = p5.prototype;
  ['text', 'textWidth'].forEach(fn => {
    const orig = P[fn];
    P[fn] = function (str, ...rest) {
      if (KFONT && hasKo(String(str))) {
        const prev = this.textFont();
        this.textFont(KFONT);
        try { return orig.call(this, str, ...rest); } finally { this.textFont(prev); }
      }
      return orig.call(this, str, ...rest);
    };
  });
})();
function loadKFont(i = 0) {
  if (i >= KFONT_FILES.length) { pending--; return; }
  loadFont(KFONT_FILES[i], f => { KFONT = f; pending--; }, () => loadKFont(i + 1));
}
const ts = n => n * FS, bd = () => (FONT ? NORMAL : BOLD);// 글자 크기 보정 / 폰트 자체가 Black이라 굵게 안 겹침

function pic(k, cx, cy, w, h, sh = 1) {                    // 상자 안에 비율 유지로 그리기(그림자 sh배), 없으면 false
  const im = IMG[k]; if (!im) return false;
  const sc = min(w / im.width, h / im.height);
  imgO(k, cx, cy, im.width * sc, im.height * sc, sh);
  return true;
}




// ── 이미지 원본 크기(px)를 기준으로 배치: 모든 UI 이미지를 같은 배율 U로만 줄여서 그림 (칸에 억지로 맞추지 않음)
const NATIVE = { btn: [615, 292], drum: [946, 946], fader: [292, 623], faderBtn: [292, 292], knob: [292, 292], rec: [292, 292],
  playOn: [292, 292], playOff: [292, 292], sawOn: [292, 292], sawOff: [292, 292], mic: [615, 292] };
const KS = { btn: .65, mic: .65, playOn: .5, playOff: .5, fader: .48, faderBtn: .48, rec: .4, sawOn: .5, sawOff: .5, drum: 1.2, knob: 1 };   // 요소별 크기 배율(U에 곱함) — 새 레이아웃 시안에 맞춤
const sz = k => [NATIVE[k][0] * U * (KS[k] || 1), NATIVE[k][1] * U * (KS[k] || 1)];
// 그림자·발광은 매 프레임 shadowBlur로 그리면 아주 느려서, 한 번만 이미지에 구워 두고 그 이미지를 그림
const SPR = {}, GLOWS = { blue: ['rgba(23,43,255,0.85)', 12], pink: ['rgba(255,0,174,0.95)', 14] };
let outlineW = outlineSize;                                           // 이미지 외곽선 두께(px). 0이면 끔
function outlined(im, w, h, Q, pad) {                       // 이미지 모양(투명도)을 따라 검은 외곽선을 더한 캔버스
  const cv = document.createElement('canvas'); cv.width = Math.ceil((w + pad * 2) * Q); cv.height = Math.ceil((h + pad * 2) * Q);
  const c = cv.getContext('2d'), src = im.canvas || im.elt;
  if (outlineW > 0) {
    const sil = document.createElement('canvas'); sil.width = cv.width; sil.height = cv.height;
    const sc = sil.getContext('2d');
    sc.drawImage(src, pad * Q, pad * Q, w * Q, h * Q);
    sc.globalCompositeOperation = 'source-in'; sc.fillStyle = '#000'; sc.fillRect(0, 0, sil.width, sil.height);
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; c.drawImage(sil, Math.cos(a) * outlineW * Q, Math.sin(a) * outlineW * Q); }
  }
  c.drawImage(src, pad * Q, pad * Q, w * Q, h * Q);
  return cv;
}
function sprite(k, sh, glow, w0, h0) {
  const im = IMG[k], Q = pixelDensity() * S;
  const w = w0 || im.width * U * (KS[k] || 1), h = h0 || im.height * U * (KS[k] || 1), pad = 30;
  const id = [k, sh, glow || '', Q.toFixed(2), w.toFixed(1), h.toFixed(1), outlineW].join('|');
  if (SPR[id]) return SPR[id];
  const cv = document.createElement('canvas'); cv.width = Math.ceil((w + pad * 2) * Q); cv.height = Math.ceil((h + pad * 2) * Q);
  const c = cv.getContext('2d');
  if (glow) { c.shadowColor = GLOWS[glow][0]; c.shadowBlur = GLOWS[glow][1] * Q; }
  else if (sh) { c.shadowColor = 'rgba(0,0,0,0.38)'; c.shadowBlur = 7 * sh * Q; c.shadowOffsetX = 3 * sh * Q; c.shadowOffsetY = 3 * sh * Q; }   // shadowOn()과 같은 값
  c.drawImage(outlined(im, w, h, Q, pad), 0, 0);
  return (SPR[id] = { cv, w, h, pad });
}
function imgO(k, cx, cy, w, h, sh = 0, glow = null) {                    // 지정 크기로 그리기 + 외곽선(+그림자)
  if (!IMG[k]) return false;
  const s = sprite(k, sh, glow, w, h);
  drawingContext.drawImage(s.cv, cx - s.w / 2 - s.pad, cy - s.h / 2 - s.pad, s.w + 2 * s.pad, s.h + 2 * s.pad);
  return true;
}
function fitImg(k, cx, cy, bw, bh, sh = 1, glow = null) {                // 상자(bw×bh) 안에 원본 비율 유지로 그리기(+외곽선·그림자)
  const im = IMG[k]; if (!im) return false;
  const sc = min(bw / im.width, bh / im.height);
  return imgO(k, cx, cy, im.width * sc, im.height * sc, sh, glow);
}
function fitSize(k, bw, bh) { const im = IMG[k]; return im ? im.width * min(bw / im.width, bh / im.height) : bw; }
function nat(k, cx, cy, sh = 1, glow = null) {              // 원본 크기 × U로 중앙 정렬 (sh: 그림자 배율, glow: 'blue'|'pink')
  const im = IMG[k]; if (!im) return false;
  const s = sprite(k, sh, glow);
  drawingContext.drawImage(s.cv, cx - s.w / 2 - s.pad, cy - s.h / 2 - s.pad, s.w + 2 * s.pad, s.h + 2 * s.pad);
  return true;
}




// ── 컨트롤 (v: 0~1, def: 더블탭 리셋 값)
// ── 레이아웃: 세탁기 본체(WS) 안의 비율로 컨트롤 위치를 정한다. layoutAll()이 화면 크기·이미지가 바뀔 때 다시 계산
const WAR0 = 1363 / 798;                                    // 세탁기 이미지 기본 세로/가로 비율 (이미지가 로드되면 실제 비율로 대체)
const WS = { x: 0, y: 0, w: 0, h: 0 };
const K = {
  pitch: { t: 'knob', x: 0, y: 0, r: knobSize, v: .5, def: .5, label: 'Pitch' },
  speed: { t: 'knob', x: 0, y: 0, r: knobSize, v: .5, def: .5, label: 'Speed' },
  dist:  { t: 'knob', x: 0, y: 0, r: knobSize, v: 0,  def: 0,  label: 'Dist' },
  pass:  { t: 'knob', x: 0, y: 0, r: knobSize, v: .5, def: .5, label: 'Pass' }
};
const F = {
  main: { t: 'fader', x0: 0, x1: 0, y: 0, v: .8, def: .8, label: 'Beat' },
  sub:  { t: 'fader', x0: 0, x1: 0, y: 0, v: .8, def: .8, label: 'Midi' },
  mic:  { t: 'fader', x0: 0, x1: 0, y: 0, v: .8, def: .8, label: 'Mic' }
};
const XY = { t: 'xy', x: 0, y: 0, w: padW, h: padH, vx: 0, vy: 0 };     // 오른쪽 아래 패드. X: 에코(Echo), Y: 리버브(Reverb)
const echoAmt = () => XY.vx, distAmt = () => K.dist.v, revAmt = () => XY.vy;     // 에코 = 패드 X, 리버브 = 패드 Y, 왜곡 = 노브
const ctls = [...Object.values(K), ...Object.values(F), XY];
const D = { x: 0, y: 0, r: 0 };
const BTN_EDIT = { x: 0, y: 0, w: 0, h: 0 };                 // 녹음 페이지 하단 Edit 버튼
const BTN_MAIN = { x: 0, y: 0, w: 0, h: 0 }, BTN_SUB = { x: 0, y: 0, w: 0, h: 0 }, BTN_MIC = { x: 0, y: 0, w: 0, h: 0 };
const REC = { x: 0, y: 0, r: 0 };
const WV = ['sine', 'triangle', 'square', 'sawtooth'].map(t => ({ t, x: 0, y: 0, w: 0, h: 0, ix: 0, iy: 0 }));
const TG = [0, 1, 3].map(i => ({ i, x: 0, y: 0, w: 0, h: 0 }));          // 재생(i: 0 Main, 1 Sub, 3 Mic)
let BW = 0, BH = 0;
const SAFE = { l: .057, r: .962, t: .066, b: .966 };         // 세탁기 이미지 안쪽 '안전 영역'(이미지 크기에 대한 비율) — 모든 컨트롤은 이 안에만 배치
let uiInset = 8;                                            // 세탁기 가장자리에서 UI를 더 안쪽으로 띄우는 거리(px)
let safeDone = false;
function detectSafe(im) {                                   // 세탁기 PNG의 투명/불투명 영역을 읽어서 '앞면 사각형'을 찾는다 (윗면 원근·둥근 모서리·테두리 제외)
  try {
    const W = 100, H = round(W * im.height / im.width), c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'); g.drawImage(im.canvas || im.elt, 0, 0, W, H); const d = g.getImageData(0, 0, W, H).data;
    const L = [], R = []; let top = -1, bot = -1, wmax = 0;
    for (let y = 0; y < H; y++) {
      let a = -1, b = -1;
      for (let x = 0; x < W; x++) { if (d[(y * W + x) * 4 + 3] > 200) { if (a < 0) a = x; b = x; } }
      L.push(a); R.push(b); if (a >= 0) { if (top < 0) top = y; bot = y; wmax = max(wmax, b - a + 1); }
    }
    if (top < 0 || wmax > W * 0.995) return;                // 전부 불투명한 이미지: 기본값 사용
    let ft = top; while (ft < bot && R[ft] - L[ft] + 1 < wmax * 0.94) ft++;   // 앞면이 시작되는 줄
    const span = bot - ft, y0 = ft + floor(span * 0.04), y1 = bot - floor(span * 0.07); let l = 0, r = W;
    for (let y = y0; y <= y1; y++) { if (L[y] >= 0) { l = max(l, L[y]); r = min(r, R[y] + 1); } }
    SAFE.l = l / W + 0.03; SAFE.r = r / W - 0.03; SAFE.t = ft / H + 0.02; SAFE.b = (bot + 1) / H - 0.035;
    safeDone = true;
  } catch (e) {}
}
function layoutAll() {
  const im = IMG.washer, ar = im ? im.height / im.width : WAR0;
  if (im && im.width > 1 && !safeDone) detectSafe(im);
  WS.w = washerSize; WS.h = washerSize * ar; WS.x = LW / 2 - WS.w / 2; WS.y = washerY - WS.h / 2;
  const sL = WS.x + SAFE.l * WS.w + uiInset, sR = WS.x + SAFE.r * WS.w - uiInset, sT = WS.y + SAFE.t * WS.h + uiInset * 0.5, sB = WS.y + SAFE.b * WS.h - uiInset * 0.5, sW = sR - sL;
  BW = min(drawerBtnSize, sW / 3 - 4); BH = BW * 292 / 615;

  // ① 위쪽 묶음: 재생 버튼 + 페이더 / 서랍 버튼 (3열, 안전 영역을 3등분)
  const rowPlay = sT + (playBtnSize + 6) / 2 + 2, rowBtn = rowPlay + max(playBtnSize + 6, 46) / 2 + BH / 2 + 2;
  const grp = playBtnSize + playFaderGap + faderSize;
  BW = min(max(drawerBtnSize, grp), sW / 3 - drawerColGap); BH = BW * 292 / 615;   // 서랍 버튼 = 재생 버튼+페이더가 들어가는 칸(XMin~XMax), 칸 사이는 14px 이상 띄움
  const th0 = faderSize * 0.5, fb = IMG.faderBtn, fr = IMG.fader, hw = fb ? th0 * min(1, fb.height / fb.width) : th0;   // 손잡이가 차지하는 가로 폭
  [F.main, F.sub, F.mic].forEach((f, j) => {
    const a = sL + j * sW / 3, span = sW / 3, gl = a + span / 2 - BW / 2;   // 그룹 왼쪽 끝 = 아래 버튼의 왼쪽 끝
    const avail = BW - playBtnSize - playFaderGap;                                      // 재생 버튼 오른쪽 6px 뒤 ~ 칸 오른쪽 끝
    f.len = avail; const railL = fr ? fr.height * min(th0 / fr.width, avail / fr.height) : avail;   // 실제 레일 길이
    const g = TG[j]; g.w = g.h = playBtnSize + 6; g.x = gl + playBtnSize / 2 - g.w / 2; g.y = rowPlay - g.h / 2;
    const rc = gl + BW - railL / 2;
    f.x0 = rc - railL / 2 + hw / 2 + 1; f.x1 = rc + railL / 2 - hw / 2 - 1; f.y = rowPlay;
    const b = [BTN_MAIN, BTN_SUB, BTN_MIC][j]; b.w = BW; b.h = BH; b.x = a + span / 2 - BW / 2; b.y = rowBtn - BH / 2;
  });

  // ② 아래쪽 묶음: 파형 버튼 2×2 + XY 패드 (아래 가장자리에 붙임)
  const px = waveBtnSize * 1.08, py = waveBtnSize * 0.62, wh = waveBtnSize * 0.3;
  const cx0 = sL + px / 2 + waveBtnSize * 0.5 + 2, cy0 = sB - py / 2 - wh;
  WV.forEach((b, i) => { const ix = cx0 + (i % 2 - 0.5) * px, iy = cy0 + (floor(i / 2) - 0.5) * py; b.ix = ix; b.iy = iy; b.w = waveBtnSize + 4; b.h = py; b.x = ix - b.w / 2; b.y = iy - b.h / 2; });
  const wvRight = cx0 + px / 2 + waveBtnSize / 2 + 8;
  XY.w = constrain(padW, 40, sR - wvRight); XY.h = padH; XY.x = sR - XY.w; XY.y = sB - padH;

  // ③ 노브 4개: 파형 묶음 바로 위
  const knobD = knobSize * 2.1, kR = knobD + 12, ky = cy0 - py / 2 - wh - 12 - kR / 2;
  Object.values(K).forEach((c, i) => { c.x = sL + kR / 2 + (sW - kR) * i / 3; c.y = ky; c.r = knobSize; });

  // ④ 드럼: 서랍 버튼 아래 ~ 노브 위 사이 중앙, 남는 공간·안전 영역 안에서만 커짐
  const top = rowBtn + BH / 2 + 6, bot = ky - kR / 2 - 6;
  D.r = min(drumSize / 2, (bot - top) / 2, sW / 2); D.x = (sL + sR) / 2; D.y = (top + bot) / 2;

  // ⑤ REC: 오른쪽 위 모서리(안전 영역 안)
  REC.r = recBtnSize / 2; REC.x = HOME.x - 16 - REC.r - 10; REC.y = homeY();   // 홈 버튼 왼쪽 옆
  BTN_EDIT.w = min(drawerBtnSize * 1.5, sW * 0.5); BTN_EDIT.h = BTN_EDIT.w * 292 / 615; BTN_EDIT.x = (sL + sR) / 2 - BTN_EDIT.w / 2; BTN_EDIT.y = min(sB, LH - 30) - BTN_EDIT.h - 26 - editLift;
  SF.l = sL; SF.r = sR; SF.t = sT; SF.b = sB; setPN();
  bgDirty = true;
}

// ── 오디오 반영 (매 프레임 호출)
const _v = {};                                              // 직전 값 기억: 값이 바뀔 때만 오디오 파라미터를 갱신 (매 프레임 갱신하면 부하·끊김 원인)
function sp(p, v, key, eps = 1e-4) { if (_v[key] === undefined || Math.abs(_v[key] - v) > eps) { p.value = v; _v[key] = v; } }
function applyAudio() {
  if (mainP && Math.abs(mainP.playbackRate - curRate) > 0.0005) mainP.playbackRate = curRate;
  sp(seqClock.frequency, bpm / 15 * curRate, 'seq', 1e-3);
  const pv = map(K.pitch.v, 0, 1, -12, 12) - (mainMode === 'beat' ? 0 : 12 * Math.log2(curRate));   // 파일은 속도로 오른 피치 상쇄
  if (_v.pitch === undefined || Math.abs(_v.pitch - pv) > 0.01) { shifter.pitch = pv; _v.pitch = pv; shifter.wet.value = Math.abs(pv) < 0.05 ? 0 : 1; }
  const pv2 = map(K.pitch.v, 0, 1, -12, 12);
  if (_v.pitch2 === undefined || Math.abs(_v.pitch2 - pv2) > 0.01) { shifter2.pitch = pv2; _v.pitch2 = pv2; shifter2.wet.value = Math.abs(pv2) < 0.05 ? 0 : 1; }
  if (_v.dist === undefined || Math.abs(_v.dist - distAmt()) > 0.004) { distortion.distortion = distAmt(); _v.dist = distAmt(); }   // 이 값을 바꾸면 왜곡 곡선을 새로 계산함
  sp(distortion.wet, constrain(distAmt() * 4, 0, 1), 'dwet', 0.002); sp(delay.wet, echoAmt(), 'ewet', 0.002); sp(delay.feedback, echoAmt() * 0.7, 'efb', 0.002); sp(reverb.wet, revAmt() * 0.85, 'rwet', 0.002);
  const p = K.pass.v; let ft, ff;                           // DJ 필터: 중앙=OFF, 왼쪽=하이패스, 오른쪽=로우패스
  if (p > 0.53) { ft = 'lowpass'; ff = 20000 * Math.pow(0.01, (p - 0.53) / 0.47); }
  else if (p < 0.47) { ft = 'highpass'; ff = 20 * Math.pow(60, (0.47 - p) / 0.47); }
  else { ft = 'lowpass'; ff = 20000; }
  if (_v.ft !== ft) { filter.type = ft; _v.ft = ft; }
  if (_v.ff === undefined || Math.abs(_v.ff - ff) / ff > 0.003) { filter.frequency.value = ff; _v.ff = ff; }
  sp(mainIn.gain, F.main.v, 'g0', 0.002); sp(subGain.gain, F.sub.v, 'g1', 0.002); sp(micGain.gain, F.mic.v, 'g3', 0.002);
}

function loadAudio(which, file, nm) {
  const old = which === 'main' ? mainP : subP;
  if (old) { old.stop(); old.dispose(); }
  const p = new Tone.Player({ url: URL.createObjectURL(file), loop: true, onload: () => { if (which === 'sub') { buildSampler(p.buffer.get()); sampName = nm || (file.name || 'Sample').replace(/\.[^.]+$/, '').slice(0, 24); } } });
  p.connect(which === 'main' ? mainIn : subGain);
  if (which === 'main') { mainP = p; on[0] = false; mainMode = 'file'; playStep = -1; } 
  else { subP = p; on[1] = false; subMode = 'file'; recTab = 'rec'; mPlay = -1; }
  syncSeqClock();
}

// 👇 공용 시퀀서 클럭 제어 함수 추가
function syncSeqClock() {
  const beatActive = on[0] && mainMode === 'beat';
  const midiActive = on[1] && subMode === 'midi';
  if (beatActive || midiActive) {
    if (seqClock.state !== 'started') { seqStep = 0; seqClock.start(); }
  } else {
    seqClock.stop();
    playStep = -1;
    mPlay = -1;
  }
}

// 👇 toggle() 내부의 beatClock / midiClock 제거 및 syncSeqClock() 연결
function toggle(i) {
  if (i === 3) { toggleMic(); return; }
  if (i === 0 && mainMode === 'beat') {                      // 비트메이커 재생/정지
    on[0] = !on[0];
    if (!on[0]) playStep = -1;
    syncSeqClock();
    return;
  }
  if (i === 1 && subMode === 'midi') {                        // MIDI 롤 재생/정지
    on[1] = !on[1];
    if (!on[1]) mPlay = -1;
    syncSeqClock();
    return;
  }
  const p = i === 0 ? mainP : subP;
  if (!p || !p.loaded) return;
  if (p.state === 'started') { p.stop(); on[i] = false; } else { p.start(); on[i] = true; }
}

function loadClothes(f) {
  loadImage(URL.createObjectURL(f), img => {
    const s = min(1, 600 / max(img.width, img.height));    // 큰 사진은 600px로 축소
    const w = Math.round(img.width * s), h = Math.round(img.height * s);
    clothes = createGraphics(w, h); clothes.pixelDensity(1); clothes.image(img, 0, 0, w, h);
    gray = createGraphics(w, h); gray.pixelDensity(1); gray.image(clothes, 0, 0);
    gray.loadPixels();
    for (let i = 0; i < gray.pixels.length; i += 4) {
      const g = (gray.pixels[i] + gray.pixels[i + 1] + gray.pixels[i + 2]) / 3;
      gray.pixels[i] = gray.pixels[i + 1] = gray.pixels[i + 2] = g;
    }
    gray.updatePixels();                                    // 채도 감소용 흑백본(한 번만 계산)
    vivid = createGraphics(w, h); vivid.pixelDensity(1); vivid.image(clothes, 0, 0);   // 채도 증가용 쨍한 버전(한 번만 계산)
    vivid.loadPixels();
    for (let i = 0; i < vivid.pixels.length; i += 4) {
      const r = vivid.pixels[i], g = vivid.pixels[i + 1], b = vivid.pixels[i + 2], l = (r + g + b) / 3;
      vivid.pixels[i] = constrain(l + (r - l) * 3, 0, 255); vivid.pixels[i + 1] = constrain(l + (g - l) * 3, 0, 255); vivid.pixels[i + 2] = constrain(l + (b - l) * 3, 0, 255);
    }
    vivid.updatePixels();
    initSand(); toast('Clothes loaded');
  }, () => toast('Could not open this image\nTry a JPG or PNG'));
}




// ── 녹화: 캔버스 영상 + Tone 출력 → mp4(지원 시) / webm
let rec = null, chunks = [], recState = 'idle', blobOut = null;
const recDest = Tone.getContext().createMediaStreamDestination();
master.connect(recDest);

function recTap() {
  if (recState === 'idle') {
    const cs = drawingContext.canvas.captureStream(30);
    const stream = new MediaStream([...cs.getVideoTracks(), ...recDest.stream.getAudioTracks()]);
    const mime = ['video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t));
    rec = new MediaRecorder(stream, mime ? { mimeType: mime } : {});
    chunks = [];
    rec.ondataavailable = e => chunks.push(e.data);
    rec.onstop = () => { blobOut = new Blob(chunks, { type: rec.mimeType }); recState = 'ready'; };
    rec.start(); recState = 'rec';
  } else if (recState === 'rec') {
    rec.stop();
  } else if (recState === 'ready') {                        // 저장은 탭 안에서 호출해야 iOS 공유창이 열림
    const ext = blobOut.type.includes('mp4') ? 'mp4' : 'webm';
    const nm = (titleText === 'WMC' ? '' : titleText).replace(/[\\/:*?"<>|\n]+/g, ' ').trim().slice(0, 40) || 'washing-machine-club';   // 타이틀에서 정한 이름으로 저장
    const f = new File([blobOut], nm + '.' + ext, { type: blobOut.type });
    if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f] }).catch(() => {});
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(blobOut); a.download = f.name; a.click(); }
    recState = 'idle';
  }
}




// ── p5
function setup() { pixelDensity(min(pixelCap, window.devicePixelRatio || 1)); createCanvas(windowWidth, windowHeight); frameRate(maxFPS); noTouchGestures(); layout(); textFont('Helvetica'); loadAssets(); loadFontFile(); loadKFont(); }   // 해상도 상한 2배(아이폰 3배는 무거움)
let panY = 0, panV = 0, pan = { cand: false, on: false, sy: 0, p0: 0, ly: 0 };   // 웹페이지식 스크롤: panY = 화면을 내린 양(px, 0 이하)
function panMin() { const base = (height - LH * S) / 2, bottom = max(LH, WS.y + WS.h) + scrollPad; return min(0, height - (base + bottom * S)); }   // 맨 아래까지 내렸을 때의 값
function setPan(v) { panY = constrain(v, panMin(), 0); OY = (height - LH * S) / 2 + panY; }
function layout() { S = min(width / LW, height / LH); OX = (width - LW * S) / 2; layoutAll(); setPan(panY); }   // 화면 맞춤 값은 크기가 바뀔 때만 계산
function windowResized() { resizeCanvas(windowWidth, windowHeight); layout(); }

function draw() {
  setPN(); syncClothesInput();
  if (!pan.on && abs(panV) > 0.4) { const o = panY; setPan(panY + panV); panV = panY === o ? 0 : panV * 0.93; } else if (!pan.on) panV = 0;   // 관성 스크롤
  tRate = map(K.speed.v, 0, 1, 0.5, 2);
  curRate += (tRate - curRate) * 0.15;                      // 속도 변화를 부드럽게
  applyAudio();
  if (sr.state === 'rec' && millis() - sr.t0 > 30000) recFinish();   // 녹음 최대 30초
  if (on[0]) angle += 0.02 * curRate * (60 / maxFPS);              // 재생 중에만 회전

  background(GREY);
  if (readyAt < 0) { if (pending <= 0 || millis() > 5000) { readyAt = millis(); layoutAll(); } else return; }   // 로딩 중엔 빈 화면
  drawBg(page === 'main');
  push(); translate(OX, OY); scale(S);

  const _ed = page === 'rec' && editOpen && ed.buf, _t = titleText, _s = subText;
  if (_ed) { titleText = ed.name; subText = edSel().toFixed(2) + ' s'; }    // 편집 화면: 제목 = 녹음 파일 이름, 부제 = 선택 구간 초
  drawTitle();
  titleText = _t; subText = _s;

  if (page === 'main') { drawMain(); }
  else if (page === 'rec') { if (editOpen) { drawEditPage(); } else { drawRecDrum(); } if (!editOpen) drawBtn(BTN_EDIT, 'Edit'); drawHome(); }
  else {
    drawBtn(BTN_MAIN, 'Beat'); drawBtn(BTN_SUB, midiName); drawBtn(BTN_MIC, micMsg ? 'Blocked' : 'Mic', IMG.mic ? 'mic' : 'btn');
    drawRec(); drawDrum();
    Object.values(K).forEach(drawKnob);
    WV.forEach(drawWv); TG.forEach(drawTg); Object.values(F).forEach(drawFader); drawXY(); drawPanel();   // 패널은 맨 위(파형 버튼도 덮음)
    drawHome();
  }
  pop();
  noStroke(); fill(000000,50); textSize(knobTS); textStyle(bd()); textAlign(CENTER, BOTTOM);
  text('Washing Machine Club - Designed by Juannun', width / 2, height - 10);   // 크레딧

  const fa = 1 - constrain((millis() - readyAt) / 500, 0, 1);   // 준비 완료 후 부드럽게 나타남
  if (fa > 0) { noStroke(); fill(234, 235, 236, 255 * fa); rect(0, 0, width, height); }
}

// ── 페이지: main(시작) → rec(녹음·편집) / mix(세탁기 믹서)
let page = 'main';
const goMain = () => { page = 'main'; panel = null; dragging = null; };
const goRec = () => { page = 'rec'; panel = null; editOpen = false; dragging = null; };
const goMix = () => { page = 'mix'; panel = null; dragging = null; };
const HOME = { x: LW - 32, y: 50, r: 16 };                  // 메인으로 가는 홈 버튼(픽토그램만, 타이틀 윗선보다 5px 아래에서 시작)
const homeY = () => 30 + ts(titleTS) * 0.1 + 5 + 9;
const MAINB = { rec: { cx: LW / 2, cy: 290, d: 190 }, mix: { cx: LW / 2, cy: 560, d: 190 } };
function pictogram(kind, cx, cy, s, col) {                  // 세제 / 세탁기 픽토그램 (코드로 그린 선 아이콘, 기준 크기 100)
  push(); translate(cx, cy); scale(s / 100); noFill(); stroke(col); strokeWeight(3.2); strokeCap(ROUND); strokeJoin(ROUND);
  if (kind === 'detergent') {
    rect(-11, -48, 22, 11, 3);                                                   // 뚜껑
    rect(-16, -37, 32, 7, 2);                                                    // 목
    beginShape(); vertex(-16, -30); bezierVertex(-30, -26, -38, -14, -38, 2); vertex(-38, 36); bezierVertex(-38, 46, -32, 49, -24, 49);
    vertex(24, 49); bezierVertex(32, 49, 38, 46, 38, 36); vertex(38, 2); bezierVertex(38, -14, 30, -26, 16, -30); endShape(CLOSE);   // 통
    push(); translate(21, -8); rotate(-0.28); ellipse(0, 0, 14, 30); pop();      // 손잡이 구멍
    beginShape(); vertex(-28, 4); bezierVertex(-28, -10, -18, -17, -8, -17); bezierVertex(-2, -17, 2, -12, 3, -3); bezierVertex(4, 8, 8, 16, 14, 20);
    bezierVertex(20, 24, 28, 22, 28, 36); vertex(-28, 38); endShape(CLOSE);       // 라벨(액체) 외곽
    for (let k = 0; k < 2; k++) { beginShape(); for (let x = -22; x <= -2; x += 2) { vertex(x, 20 + k * 9 + sin((x + 22) * 0.45) * 2.2); } endShape(); }   // 물결 두 줄
  } else {
    rect(-38, -46, 76, 92, 9);                                                   // 본체
    line(-38, -26, 38, -26);                                                     // 상단 패널 선
    circle(-26, -36, 7); line(-14, -36, -6, -36); rect(10, -41, 20, 10, 3);      // 다이얼 / 표시창(START)
    circle(0, 12, 54); circle(0, 12, 38);                                        // 문 / 유리
    beginShape(); for (let x = -18; x <= 18; x += 3) { vertex(x, 14 + sin(x * 0.28) * 4.5); } endShape();   // 물결
  }
  pop();
}
function drawHome() {                                       // 홈 픽토그램만(배경 원 없음)
  HOME.y = homeY(); const x = HOME.x, y = HOME.y;
  push(); noFill(); stroke(BLUE); strokeWeight(2.4); strokeCap(ROUND); strokeJoin(ROUND);
  drawingContext.shadowColor = 'rgba(23,43,255,0.55)'; drawingContext.shadowBlur = 8 * S;
  beginShape(); vertex(x - 10, y - 1); vertex(x, y - 9); vertex(x + 10, y - 1); endShape();
  beginShape(); vertex(x - 7.5, y - 2); vertex(x - 7.5, y + 9); vertex(x + 7.5, y + 9); vertex(x + 7.5, y - 2); endShape();
  line(x - 2.5, y + 9, x - 2.5, y + 3); line(x + 2.5, y + 9, x + 2.5, y + 3); line(x - 2.5, y + 3, x + 2.5, y + 3);
  pop();
}
function drawMain() {                                       // 메인: 로고 아래 원형 버튼 2개 (Toggles_SawtoothOff 버튼 + 흰색 픽토그램)
  [['rec', 'detergent', 'REC', 'Record · Edit sound'], ['mix', 'machine', 'MIX', 'Beat · Midi · Mic · Effects']].forEach(([k, ic, t1, t2]) => {
    const r = MAINB[k];
    if (!fitImg('sawOff', r.cx, r.cy, r.d, r.d)) { push(); shadowOn(); noStroke(); fill('#172BFF'); circle(r.cx, r.cy, r.d); pop(); }
    pictogram(ic, r.cx, r.cy, r.d * 0.5, WHITE);
    noStroke(); fill(BLUE); textAlign(CENTER, CENTER); textStyle(bd()); textSize(ts(16)); text(t1, r.cx, r.cy + r.d / 2 + recmixMargin);
    fill(90); textStyle(NORMAL); textSize(ts(9)); text(t2, r.cx, r.cy + r.d / 2 + recmixMargin + 20);
  });
}
let titleG = null, titleKey = '';
function drawTitle() {                                      // 글로우(shadowBlur)가 들어간 타이틀은 글자가 바뀔 때만 다시 굽는다
  const Q = pixelDensity() * S, ttl = ts(titleTS), pad = 26, W = 260 + pad * 2, H = 200;
  const key = [titleText, subText, FONT ? 1 : 0, KFONT ? 1 : 0, titleTS, Q.toFixed(2)].join('|');
  if (key !== titleKey) {
    if (!titleG) titleG = createGraphics(W, H);
    titleG.pixelDensity(Q); titleG.clear();
    const g = titleG, c = g.drawingContext;
    const koT = KFONT && hasKo(titleText), koS = KFONT && hasKo(subText);   // 한글이면 느림고딕, 아니면 기존 폰트
    const sz1 = koT ? titleTS * koScale : ttl, sz2 = (koS ? titleTS * koScale : ttl) / 2;
    const lead = sz1 * 1.15, nl = titleText.split('\n').length;
    // 폰트마다 윗선 여백이 달라서 TOP 정렬 대신 '베이스라인' 기준으로 배치 → 폰트가 바뀌어도 간격 유지
    g.noStroke(); g.fill(BLUE); g.textAlign(LEFT, BASELINE); g.textLeading(lead);
    g.textFont(koT ? KFONT : (FONT || 'Helvetica')); g.textSize(sz1); g.textStyle(koT ? NORMAL : bd());
    c.shadowColor = 'rgba(23, 43, 255, 0.9)'; c.shadowBlur = 16 * Q;
    g.text(titleText, pad, pad + sz1 * 0.8);
    if (subText) {
      g.textFont(koS ? KFONT : (FONT || 'Helvetica')); g.textSize(sz2); g.textStyle(NORMAL); g.textLeading(sz2 * 1.2);
      c.shadowColor = 'rgba(23, 43, 255, 0.7)'; c.shadowBlur = 10 * Q;
      g.text(subText, pad, pad + (nl - 1) * lead + sz1 * 0.8 + sz2 * 1.5);
    }
    c.shadowColor = 'rgba(0,0,0,0)'; c.shadowBlur = 0;
    titleKey = key;
  }
  image(titleG, 30 - pad, 30 - pad, W, H);
}

let bgCv = null, bgPlain = null, bgDirty = true;                            // 배경은 화면 크기가 바뀔 때만 한 번 그려 저장해 두고 매 프레임엔 붙이기만 함
let washCv = null;
function drawBg(plain) {
  const im = IMG.bg; if (!im) return;
  if (bgDirty || !bgCv) {
    const Q = pixelDensity(), sc = max(height / im.height, width / im.width);
    bgCv = document.createElement('canvas'); bgCv.width = Math.ceil(width * Q); bgCv.height = Math.ceil(height * Q);
    bgCv.getContext('2d').drawImage(im.canvas || im.elt, (width - im.width * sc) / 2 * Q, (height - im.height * sc) / 2 * Q, im.width * sc * Q, im.height * sc * Q);
    bgPlain = document.createElement('canvas'); bgPlain.width = bgCv.width; bgPlain.height = bgCv.height; bgPlain.getContext('2d').drawImage(bgCv, 0, 0);   // 세탁기 없는 배경(메인·녹음 페이지용)
    washCv = IMG.washer ? outlined(IMG.washer, WS.w * S, WS.h * S, Q, 4) : null;   // 세탁기 본체(외곽선 포함)는 따로 한 번만 굽고, 매 프레임 현재 위치(밀기 반영)에 그린다
    bgDirty = false;
  }
  drawingContext.drawImage(bgPlain, 0, 0, width, height);
  if (!plain && washCv) drawingContext.drawImage(washCv, OX + WS.x * S - 4, OY + WS.y * S - 4, washCv.width / pixelDensity(), washCv.height / pixelDensity());
}

function drawBtn(b, label, key = 'btn') {
  if (!nat(key, b.x + b.w / 2, b.y + b.h / 2)) { push(); shadowOn(); noStroke(); fill(MID); rect(b.x, b.y, b.w, b.h, 8); pop(); }
  if (SHOW_TEXT.btn || !IMG[key]) { noStroke(); fill(BLUE); textAlign(CENTER, CENTER); textSize(ts(12)); textStyle(bd()); text(label, b.x + b.w / 2, b.y + b.h / 2); }
}




// 녹음
function drawRec() {
  const isRec = recState === 'rec';
  const pulse = (sin(frameCount * 0.12) + 1) * 0.5; // 0 ~ 1 동기화 주기

  // 1. 금속 버튼 본체는 그대로 고정 출력
  if (!fitImg('rec', REC.x, REC.y, recBtnSize, recBtnSize, 1)) {
    push(); shadowOn(); noStroke(); fill('#E4E4E4'); circle(REC.x, REC.y, REC.r * 2); pop();
  }

  // 2. 마이크 아이콘: 본체 색상은 원래 BLUE 그대로 유지 + 뒤쪽 Glow만 밝게 발광
  push();
  const glowCol = isRec ? `rgba(255, 60, 200, ${0.6 + pulse * 0.4})` : 'rgba(90, 180, 255, 0.95)';
  const blurAmt = isRec ? 8 + pulse * 12 : 10;

  // 뒷배경에 밝은 빛만 먼저 쏘아줌
  push();
  glowOn(glowCol, blurAmt);
  translate(REC.x, REC.y); scale(recBtnSize / 26 * 0.7);                  // 마이크 아이콘은 버튼 크기에 비례
  rectMode(CENTER); noStroke(); fill(isRec ? PINK : BLUE);
  rect(0, -3.4, 4.9, 8.3, 2.6);
  noFill(); stroke(isRec ? PINK : BLUE); strokeWeight(1.5); strokeCap(SQUARE);
  arc(0, -1.5, 11, 10.5, 0, PI);
  line(0, 3.8, 0, 7);
  pop();

  // 위에는 원래 메인 컬러(BLUE / PINK) 선명하게 덮어그리기
  translate(REC.x, REC.y); scale(recBtnSize / 26 * 0.7);                  // 마이크 아이콘은 버튼 크기에 비례
  rectMode(CENTER); noStroke(); fill(isRec ? PINK : BLUE);
  rect(0, -3.4, 4.9, 8.3, 2.6);
  noFill(); stroke(isRec ? PINK : BLUE); strokeWeight(1.5); strokeCap(SQUARE);
  arc(0, -1.5, 11, 10.5, 0, PI);
  line(0, 3.8, 0, 7);
  pop();

  // 3. 하단 Stop / Save 라벨: 원래 PINK / BLUE 유지 + Glow만 동기화 발광
  const label = { idle: '', rec: 'Stop', ready: 'Save' }[recState];
  if (label) {
    const col = isRec ? PINK : BLUE;
    textAlign(CENTER, CENTER); textSize(ts(10)); textStyle(bd()); noStroke();

    push();
    glowOn(isRec ? `rgba(255, 60, 200, ${0.6 + pulse * 0.4})` : 'rgba(90, 180, 255, 0.95)', isRec ? 8 + pulse * 12 : 10);
    fill(col);
    text(label, REC.x, REC.y + REC.r + 12);
    pop();

    fill(col); // 본체 글자색은 원래 컬러 그대로 선명하게 유지
    text(label, REC.x, REC.y + REC.r + 12);
  }
} 

function oscShape(t) {                                      // 파형 버튼 → 수위선 노이즈 모양
  if (oscType === 'sine') return Math.sin(t);
  if (oscType === 'triangle') return Math.asin(Math.sin(t)) * 2 / Math.PI;
  if (oscType === 'square') return Math.sin(t) >= 0 ? 1 : -1;
  return ((t / Math.PI) % 2 + 2) % 2 - 1;
}

// ── 모래(클라드니) 효과: 사진 픽셀이 입자가 되어, 소리가 나면 진동판 위 모래처럼 마디선(패턴)으로 모이고 조용하면 사진으로 돌아옴
const SAND = { R: sandRes, n: 0, e: 0, amt: 0, hz: 300, cur: [0, 2], prev: [0, 2], t: 1, cand: '', cc: 0 };
// 클라드니 정사각 판: 진동 모드 (n, m) = 가로·세로 마디 수. 모드의 고유 주파수는 대략 n²+m²에 비례 → 음높이가 높을수록 마디가 많은 복잡한 무늬
const SAND_MODES = [];
for (let n_ = 0; n_ <= 14; n_++) { for (let m_ = n_ + 1; m_ <= 14; m_++) { SAND_MODES.push([n_, m_, n_ * n_ + m_ * m_]); } }
function sandModeFor(hz) {                                   // 음높이(Hz) → 가장 가까운 모드
  const s_ = sandSimple + (sandComplex - sandSimple) * Math.pow(constrain((hz - sandPitchMin) / (sandPitchMax - sandPitchMin), 0, 1), sandCurve);   // n²+m² 목표값 (낮은 음 = 단순, 높은 음 = 복잡)
  let best = SAND_MODES[0], bd = 1e9;
  for (const md of SAND_MODES) { const d = Math.abs(md[2] - s_); if (d < bd) { bd = d; best = md; } }
  return best;
}
function initSand() {
  const R = SAND.R, side = max(clothes.width, clothes.height);   // 긴 변을 드럼 지름에 맞춤(원본이 잘리지 않음)
  const t = document.createElement('canvas'); t.width = t.height = R;
  const tc = t.getContext('2d');
  tc.drawImage(clothes.canvas, 0, 0, clothes.width, clothes.height, (side - clothes.width) / 2 / side * R, (side - clothes.height) / 2 / side * R, clothes.width / side * R, clothes.height / side * R);
  const src = new Uint32Array(tc.getImageData(0, 0, R, R).data.buffer);
  const hx = [], hy = [], col = [];
  for (let py = 0; py < R; py++) {                          // (p5 에디터 루프 보호가 중괄호 없는 중첩 for에서 오류를 내므로 항상 { } 사용)
    for (let px = 0; px < R; px++) {
      const nx = (px + 0.5) / R * 2 - 1, ny = (py + 0.5) / R * 2 - 1;
      if (nx * nx + ny * ny <= 1 && (src[py * R + px] >>> 24) > 100) { hx.push(nx); hy.push(ny); col.push(src[py * R + px] | 0xFF000000); }   // 이미지가 없는 여백엔 입자 없음
    }
  }
  SAND.base = Uint32Array.from(col); SAND.dcol = Uint32Array.from(col); SAND.ck = '';
  SAND.n = hx.length; SAND.hx = Float32Array.from(hx); SAND.hy = Float32Array.from(hy); SAND.col = Uint32Array.from(col);
  SAND.x = Float32Array.from(hx); SAND.y = Float32Array.from(hy);
  SAND.RB = R * 2;                                          // 출력 캔버스는 입자 격자의 2배 해상도 → 입자를 칸보다 작게(0.5칸) 그릴 수 있음
  SAND.cv = document.createElement('canvas'); SAND.cv.width = SAND.cv.height = SAND.RB;
  SAND.cx = SAND.cv.getContext('2d'); SAND.im = SAND.cx.createImageData(SAND.RB, SAND.RB); SAND.buf = new Uint32Array(SAND.im.data.buffer);
}
function sandColors() {                                     // Pitch↓ = 채도↓, Pitch↑ = 채도↑, Dist↑ = 대비↑ (값이 바뀔 때만 입자 색을 다시 계산)
  const sat = K.pitch.v < 0.5 ? 1 - (0.5 - K.pitch.v) * 2 : 1 + (K.pitch.v - 0.5) * 4, con = 1 + distAmt() * 0.9, key = sat.toFixed(2) + '|' + con.toFixed(2);
  if (key === SAND.ck) { return; }
  SAND.ck = key;
  const b = SAND.base, d = SAND.dcol;
  for (let i = 0; i < b.length; i++) {
    const c = b[i]; let r = c & 255, g = (c >> 8) & 255, bl = (c >> 16) & 255;
    const l = (r + g + bl) / 3;
    r = l + (r - l) * sat; g = l + (g - l) * sat; bl = l + (bl - l) * sat;
    r = (r - 128) * con + 128; g = (g - 128) * con + 128; bl = (bl - 128) * con + 128;
    d[i] = 0xFF000000 | (constrain(bl, 0, 255) << 16) | (constrain(g, 0, 255) << 8) | constrain(r, 0, 255);
  }
}
function updateSand() {
  const S_ = SAND, R = S_.R, w = wave.getValue();
  let sum = 0;
  for (let i = 0; i < w.length; i++) { sum += w[i] * w[i]; }
  S_.e += (Math.sqrt(sum / w.length) - S_.e) * 0.2;
  const en = constrain(S_.e * 5, 0, 1), active = en > 0.04;     // 소리 세기
  S_.amt += ((active ? 1 : 0) - S_.amt) * Math.min(1, 0.08 * (60 / maxFPS));
  if (S_.amt < 0.01) { S_.amt = 0; return; }
  if (active) {                                                  // 실제 소리의 가장 강한 음높이(Hz)를 FFT에서 찾아 모드 선택
    const f = fft.getValue(); let bi = 1, bv = -Infinity;
    for (let k = 1; k < 150; k++) { if (f[k] > bv) { bv = f[k]; bi = k; } }
    if (bv > -80) {
      const a0 = f[bi - 1], a1 = f[bi], a2 = f[bi + 1], dl = (a0 - 2 * a1 + a2) ? 0.5 * (a0 - a2) / (a0 - 2 * a1 + a2) : 0;   // 포물선 보간으로 칸 사이 값까지
      const hz = (bi + constrain(dl, -0.5, 0.5)) * Tone.getContext().sampleRate / 2 / f.length;
      S_.hz += (hz - S_.hz) * 0.5;
      const md = sandModeFor(S_.hz), key = md[0] + ',' + md[1];
      if (key === S_.cand) { S_.cc++; } else { S_.cand = key; S_.cc = 0; }
      if (S_.cc === sandHold && (md[0] !== S_.cur[0] || md[1] !== S_.cur[1])) { S_.prev = S_.cur; S_.cur = [md[0], md[1]]; S_.t = 0; }   // 3프레임 연속 같을 때만 전환(깜빡임 방지)
    }
  }
  S_.t = Math.min(1, S_.t + sandBlend * (60 / maxFPS));                                // 이전 모드 → 새 모드로 부드럽게 섞임
  sandColors();
  const { x, y, hx, hy, n, buf } = S_, col = S_.dcol;
  const cn = S_.cur[0] * Math.PI, cm = S_.cur[1] * Math.PI, pn = S_.prev[0] * Math.PI, pm = S_.prev[1] * Math.PI, wt = S_.t, wp = 1 - S_.t;
  const dA = distAmt(), k1 = 1 + dA * 2.4, k2 = dA * 0.01 * en;
  const stp = maxFPS > 40 ? 2 : 1;
  for (let i = stp === 2 ? (frameCount & 1) : 0; i < n; i += stp) {                 // 입자의 절반씩 번갈아 갱신(속도 2배 보정) → 부하 절반
    let X = x[i], Y = y[i];
    if (active) {
      const u = (X + 1) * 0.5, v = (Y + 1) * 0.5;                                  // 판 위의 위치(0~1)
      let F = wt * (Math.cos(cn * u) * Math.cos(cm * v) - Math.cos(cm * u) * Math.cos(cn * v));   // 클라드니 모드: cos(nπu)cos(mπv) − cos(mπu)cos(nπv)
      if (wp > 0.01) { F += wp * (Math.cos(pn * u) * Math.cos(pm * v) - Math.cos(pm * u) * Math.cos(pn * v)); }
      const f = Math.min(1, Math.abs(F) * 0.5);                                       // 0 = 마디선(모래가 모임)
      const st = ((0.07 * en * f + 0.002) * k1 + k2) * 1.4;                          // 마디(f≈0)에서는 덜 흔들려 모래가 모임
      X += (Math.random() - 0.5) * 2 * st; Y += (Math.random() - 0.5) * 2 * st;
      const r2 = X * X + Y * Y; if (r2 > 1) { const k = 0.995 / Math.sqrt(r2); X *= k; Y *= k; }
    } else { X += (hx[i] - X) * 0.11; Y += (hy[i] - Y) * 0.11; }  // 조용하면 사진으로 복귀
    x[i] = X; y[i] = Y;
  }
  buf.fill(0);
  const RB = S_.RB, gs = Math.max(1, Math.round(2 * (1 - S_.amt) + 2 * sandGrain * S_.amt));   // 알갱이 한 변(출력 픽셀): 조용할 땐 2(사진이 빈틈없이), 소리 날수록 sandGrain×2
  for (let i = 0; i < n; i++) {
    const p = (((y[i] + 1) * 0.5 * (RB - gs)) | 0) * RB + (((x[i] + 1) * 0.5 * (RB - gs)) | 0), c = col[i];
    for (let gy = 0; gy < gs; gy++) { for (let gx = 0; gx < gs; gx++) { buf[p + gy * RB + gx] = c; } }
  }
  S_.cx.putImageData(S_.im, 0, 0);
}
function drawCloth(a, alpha, sz) {                          // tint()는 프레임마다 픽셀을 전부 계산해서 느림 → globalAlpha 사용
  const ctx = drawingContext;
  push(); rotate(a); imageMode(CENTER);
  const k = sz / max(clothes.width, clothes.height), w = clothes.width * k, h = clothes.height * k;
  if (alpha >= 1) { ctx.globalAlpha = alpha / 255; image(clothes, 0, 0, w, h); }
  if (K.pitch.v < 0.5) { ctx.globalAlpha = alpha / 255 * (0.5 - K.pitch.v) * 2; image(gray, 0, 0, w, h); }   // Pitch↓ = 채도↓
  else if (vivid && K.pitch.v > 0.52) { ctx.globalAlpha = alpha / 255 * (K.pitch.v - 0.5) * 2; image(vivid, 0, 0, w, h); }   // Pitch↑ = 채도↑
  if (distAmt() > 0.02) { blendMode(OVERLAY); ctx.globalAlpha = alpha / 255 * distAmt(); image(clothes, 0, 0, w, h); blendMode(BLEND); }   // Distortion = 대비↑
  pop();
}

function drawRecDrum() {                                    // 녹음 페이지 드럼: 누르면 녹음 시작/정지. 대기=안내, 녹음 중=실시간 파형, 이후=녹음 파형
  const inner = IMG.drum ? D.r * 0.81 : D.r - 9, ctx = drawingContext, recing = sr.state === 'rec', has = !!ed.buf;
  noStroke(); fill(0); circle(D.x, D.y, inner * 2);
  ctx.save(); ctx.beginPath(); ctx.arc(D.x, D.y, inner, 0, TWO_PI); ctx.clip();
  const pulse = (sin(frameCount * 0.15) + 1) / 2;
  if (recing) {
    noStroke(); fill(255, 0, 174, 30 + 40 * pulse); circle(D.x, D.y, inner * 2);
    if (sr.an) {
      sr.an.getByteTimeDomainData(sr.buf); stroke(PINK); strokeWeight(2.5); noFill(); beginShape();
      for (let i = 0; i < sr.buf.length; i += 2) { vertex(D.x - inner + i * inner * 2 / sr.buf.length, D.y + (sr.buf[i] - 128) / 128 * inner * 0.8); }
      endShape();
    }
    noStroke(); fill(WHITE); textAlign(CENTER, CENTER); textStyle(bd()); textSize(ts(14)); text(((millis() - sr.t0) / 1000).toFixed(1) + ' s', D.x, D.y - inner * 0.62);
    textSize(ts(9)); text('Tap to stop', D.x, D.y + inner * 0.66);
  } else if (has) {
    noStroke(); const n = ed.peaks.length / 2, my = D.y;
    for (let c = 0; c < n; c++) { const x = D.x - inner + c / n * inner * 2; fill('#FFC94D'); rect(x, my - ed.peaks[c * 2 + 1] * ed.norm * inner * 0.7, max(1, inner * 2 / n), max(1, (ed.peaks[c * 2 + 1] - ed.peaks[c * 2]) * ed.norm * inner * 0.7), 0); }
    fill(WHITE); textAlign(CENTER, CENTER); textStyle(bd()); textSize(ts(11)); text(ed.name + '  ' + ed.dur.toFixed(1) + 's', D.x, D.y - inner * 0.62);
    fill(190); textStyle(NORMAL); textSize(ts(9)); text('Tap to re-record', D.x, D.y + inner * 0.66);
  } else {
    noStroke(); fill(PINK); circle(D.x, D.y - 14, 26 + 4 * pulse); fill(WHITE); textAlign(CENTER, CENTER); textStyle(bd()); textSize(ts(13));
    text(({ asking: 'Allow the microphone…', denied: 'Mic blocked\nallow it in settings', silent: 'No sound picked up\ncheck the mic', error: 'Too short\ntry again' })[sr.state] || 'Tap to record', D.x, D.y + 28);
  }
  drawGlass(inner);
  ctx.restore();
  if (IMG.drum) { imgO('drum', D.x, D.y, D.r * 2, D.r * 2); } else { noFill(); stroke(MID); strokeWeight(18); circle(D.x, D.y, D.r * 2); }
  if (recing) { noFill(); stroke(255, 0, 174, 120 + 100 * pulse); strokeWeight(3); circle(D.x, D.y, inner * 2 + 4); noStroke(); }
}
function drawDrum() {
  const inner = IMG.drum ? D.r * 0.81 : D.r - 9, ctx = drawingContext;   // 링 이미지 안쪽에 맞춰 줄여서 바깥으로 안 튀어나오게
  noStroke(); if (clothes) fill(0); else noFill(); circle(D.x, D.y, inner * 2);          // ① 맨 뒤 검은 원 (사진이 없을 땐 그리지 않음)
  ctx.save(); ctx.beginPath(); ctx.arc(D.x, D.y, inner, 0, TWO_PI); ctx.clip();   // 드럼 밖은 안 그림
  noStroke();
  if (clothes) {                                            // ② 업로드 이미지
    push(); translate(D.x, D.y);
    const rv = 1 - 0.45 * revAmt(), sz = inner * 2 * map(F.main.v, 0, 1, 0.85, 1.1) * rv;                          // 볼륨 = 이미지 크기
    if (SAND.n) updateSand();
    const ca = 1 - SAND.amt;                                                         // 모래 효과가 켜질수록 일반 이미지는 사라짐
    if (ca > 0.01) {
      drawCloth(angle, 255 * ca, sz);
      const ea = echoAmt();
      for (let k = 3; k > 0 && ea > 0.02; k--) {                                    // Echo = 잔상: 원본 위에 밀려나며 흐려지는 복제본이 겹쳐 남음(배경이 있는 사진도 보이게 위치·회전을 같이 어긋냄)
        push(); translate(k * ea * sz * 0.07, -k * ea * sz * 0.04); drawCloth(angle - k * 0.2 * ea, ea * 170 / k * ca, sz); pop();
      }
    }
    pop();
    if (SAND.amt > 0.01) {                                                           // 모래(입자) 층
      ctx.save(); ctx.globalAlpha = SAND.amt; ctx.imageSmoothingEnabled = false;
      ctx.translate(D.x, D.y); ctx.rotate(angle);                                    // 드럼 회전에 맞춰 모래판도 같이 돎
      const sz2 = inner * (1 - 0.45 * revAmt()), ea = echoAmt();
      ctx.drawImage(SAND.cv, -sz2, -sz2, sz2 * 2, sz2 * 2);
      for (let k = 3; k > 0 && ea > 0.02; k--) {                                   // Echo = 모래 잔상
        ctx.save(); ctx.globalAlpha = SAND.amt * ea * 0.6 / k; ctx.rotate(-k * 0.2 * ea); ctx.translate(k * ea * sz2 * 0.07, -k * ea * sz2 * 0.04);
        ctx.drawImage(SAND.cv, -sz2, -sz2, sz2 * 2, sz2 * 2); ctx.restore();
      }
      ctx.restore();
    }
  } else { 
    fill(BLUE); textAlign(CENTER, CENTER); 
    textSize(ts(13)); // 👈 드럼이 커진 비율에 맞춰 글자 크기도 11 → 13으로 확대
    textStyle(bd()); 
    text('Load Clothes\n(jpg / png)', D.x, D.y - 8); 
  }
  if (clothes) { drawWater(inner); drawGlass(inner); }     // 사진이 없을 땐 물·유리 원을 그리지 않음
  ctx.restore();



  
  // ④ 커진 D.r * 2 크기에 맞춰 드럼 테두리 링 이미지 그리기
  if (IMG.drum) {
    imgO('drum', D.x, D.y, D.r * 2, D.r * 2);
  } else {
    noFill(); stroke(MID); strokeWeight(18); circle(D.x, D.y, D.r * 2);
  }
}




function drawGlass(inner, cx = D.x, cy = D.y) {             // 유리처럼 반사되는 판
  const ctx = drawingContext, g = ctx.createLinearGradient(cx - inner, cy - inner, cx + inner, cy + inner);
  g.addColorStop(0, 'rgba(255,255,255,0.38)'); g.addColorStop(0.35, 'rgba(255,255,255,0.10)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.02)'); g.addColorStop(1, 'rgba(255,255,255,0.20)');
  ctx.save(); ctx.fillStyle = g; ctx.fillRect(cx - inner, cy - inner, inner * 2, inner * 2); ctx.restore();

}




function drawWater(inner) {
  const w = wave.getValue(), level = D.y + inner * 0.3 + (0.5 - K.pass.v) * inner * 0.9;   // 필터 = 수위 위치
  const dy = 1 + distAmt() * 1.8;                                                          // Dist↑ = 파형 다이내믹↑
  noStroke(); fill(waterColor[0], waterColor[1], waterColor[2], 255 * waterOpacity);
  drawingContext.save(); drawingContext.globalCompositeOperation = waterBlend;           // 물 = 차이(Difference) 혼합: 아래 이미지 색이 반전됨
  beginShape(); vertex(D.x - inner, D.y + inner);
  // 👇 x += 6을 x += 2로 촘촘하게 만들고, oscShape(x * 0.06)을 oscShape(x * 0.18)로 높여 파동 밀도 증가
  for (let x = -inner; x <= inner; x += 2) {
    const i = floor(map(x, -inner, inner, 0, w.length - 1));
    vertex(D.x + x, level + w[i] * 30 * dy + oscShape(x * waveDensity * (1 + distAmt() * 1.5)) * 6 * dy + sin(frameCount * 0.05 * (1 + distAmt() * 3) + x * 0.05) * 3 * dy + (distAmt() > 0.02 ? (noise(x * 0.15, frameCount * 0.2) - 0.5) * 22 * distAmt() : 0));
  }
  vertex(D.x + inner, D.y + inner); endShape(CLOSE);
  drawingContext.restore();
}




function drawKnob(k) {
  const a0 = PI * 0.75, a1 = PI * 2.25, a = a0 + (a1 - a0) * k.v, knobD = k.r * 2.1, R = knobD + 12;   // knobSize 28 → 노브 59px
  
  // 배경 회색 트랙
  noFill(); strokeWeight(knobLineSize + 0.5); stroke(MID); arc(k.x, k.y, R, R, a0, a1);

  // 👇 채워지는 파란색 퍼센트 게이지 발광
  strokeWeight(knobLineSize + 4.5); stroke(23, 43, 255, 40); arc(k.x, k.y, R, R, a0, a);   // 블러 대신 겹쳐 그려 발광처럼
  strokeWeight(knobLineSize + 2.5); stroke(23, 43, 255, 70); arc(k.x, k.y, R, R, a0, a);
  strokeWeight(knobLineSize); stroke(BLUE); arc(k.x, k.y, R, R, a0, a);

  // 노브 본체
  noStroke();
  if (IMG.knob) {
    imgO('knob', k.x, k.y, knobD, knobD);
  } else {
    push(); shadowOn(); fill('#E4E4E4'); circle(k.x, k.y, knobD); pop();
  }

  // 👇 노브 위 파란 인디케이터 점 발광
  noStroke(); const dx = k.x + cos(a) * knobD * 0.3, dy = k.y + sin(a) * knobD * 0.3;
  fill(23, 43, 255, 50); circle(dx, dy, 11); fill(23, 43, 255, 90); circle(dx, dy, 8); fill(BLUE); circle(dx, dy, 5);

  if (SHOW_TEXT.knob || !IMG.knob) { 
    textAlign(CENTER, CENTER); textSize(knobTS); textStyle(bd()); fill(BLUE);
    text(k.label, k.x, k.y); 
  }
}




function drawWv(b) {
  const sel = b.t === oscType;
  if (!fitImg(sel ? 'playOn' : 'playOff', b.ix, b.iy, waveBtnSize, waveBtnSize)) { push(); shadowOn(); noStroke(); fill(sel ? '#7F95A0' : '#8FA3AB'); rect(b.x, b.y, b.w, b.h, 6); pop(); }
  stroke('WHITE'); strokeWeight(WAVE_LINE); noFill();
  
  const bw = fitSize(sel ? 'playOn' : 'playOff', waveBtnSize, waveBtnSize), x0 = b.ix - bw * 0.21, w = bw * 0.42, cy = b.iy, h = bw * 0.07;   // 버튼 이미지 크기에 비례
  beginShape();
  if (b.t === 'sawtooth') {
    vertex(x0, cy);
    vertex(x0 + w * 0.25, cy - h);
    vertex(x0 + w * 0.25, cy + h);
    vertex(x0 + w * 0.75, cy - h);
    vertex(x0 + w * 0.75, cy + h);
    vertex(x0 + w, cy);
  } else if (b.t === 'square') {
    vertex(x0, cy - h);
    vertex(x0 + w * 0.28, cy - h);
    vertex(x0 + w * 0.28, cy + h);
    vertex(x0 + w * 0.56, cy + h);
    vertex(x0 + w * 0.56, cy - h);
    vertex(x0 + w * 0.84, cy - h);
    vertex(x0 + w * 0.84, cy + h);
    vertex(x0 + w, cy + h);
  } else if (b.t === 'triangle') {
    // 👇 삼각파: 중앙 시작 → 2주기 반복 → 중앙 종료 (뾰족한 꼭짓점)
    vertex(x0, cy);
    vertex(x0 + w * 0.125, cy - h);
    vertex(x0 + w * 0.375, cy + h);
    vertex(x0 + w * 0.625, cy - h);
    vertex(x0 + w * 0.875, cy + h);
    vertex(x0 + w, cy);
  } else {
    // 사인파(sine): 2주기로 통일 (1.5주기를 원하시면 2를 1.5로 유지)
    const sv = oscType; oscType = b.t;
    for (let i = 0; i <= 40; i++) vertex(x0 + i * w / 40, cy - oscShape(i / 40 * TWO_PI * 2) * h);
    oscType = sv;
  }
  endShape();
}




function drawTg(b) {
  const i = b.i, cx = b.x + b.w / 2, cy = b.y + b.h / 2;
  const ok = fitImg('rec', cx, cy, playBtnSize, playBtnSize, 1, on[i] ? 'pink' : null);   // 재생 버튼 = Toggles_Recording.png (켜지면 분홍 발광)
  if (!ok) { push(); shadowOn(); noStroke(); fill(on[i] ? PINK : MID); circle(cx, cy, playBtnSize); pop(); }
  noStroke(); fill(on[i] ? PINK : BLUE);                       // ▶ / ❚❚ 표시는 코드로
  const u = playBtnSize / 40;                                  // ▶/❚❚ 크기도 버튼 크기에 비례
  if (on[i]) { rect(cx - 6 * u, cy - 7 * u, 4.5 * u, 14 * u, 1); rect(cx + 1.5 * u, cy - 7 * u, 4.5 * u, 14 * u, 1); }
  else triangle(cx - 5 * u, cy - 8 * u, cx - 5 * u, cy + 8 * u, cx + 8 * u, cy);
}
function drawFader(f) {                                    // 가로 페이더(세로형 이미지를 90° 돌려서 사용)
  const hx = f.x0 + f.v * (f.x1 - f.x0), th = faderSize * 0.5;
  push(); translate((f.x0 + f.x1) / 2, f.y); rotate(HALF_PI);
  const okRail = fitImg('fader', 0, 0, th, f.len || faderSize);
  pop();
  if (!okRail) { push(); shadowOn(0.6); noStroke(); fill(MID); rect(f.x0 - 8, f.y - 5, f.x1 - f.x0 + 16, 10, 5); pop(); }
  push(); translate(hx, f.y); rotate(HALF_PI);
  const okBtn = fitImg('faderBtn', 0, 0, th, th, 1.2);
  pop();
  if (!okBtn) { push(); shadowOn(1.2); noStroke(); fill(BLUE); rect(hx - 12, f.y - 20, 24, 40, 6); pop(); }
}
function drawXY() {
  if (outlineSize > 0) { stroke(0); strokeWeight(outlineSize * 2); } else { noStroke(); }
  fill(0, 127); rect(XY.x, XY.y, XY.w, XY.h);   // 패널 #000000, 불투명도 50% + 검은 외곽선(안쪽 절반은 패널에 가려짐)
  stroke(23, 43, 255, 150); strokeWeight(1);                // 파란 그리드
  for (let i = 0; i <= 14; i++) line(XY.x + i * XY.w / 14, XY.y, XY.x + i * XY.w / 14, XY.y + XY.h);
  for (let j = 0; j <= 3; j++) line(XY.x, XY.y + j * XY.h / 3, XY.x + XY.w, XY.y + j * XY.h / 3);
  const px = XY.x + XY.vx * XY.w, py = XY.y + (1 - XY.vy) * XY.h;
  stroke(BLUE); strokeWeight(1.5); line(px, XY.y + 10, px, XY.y + XY.h - 10); line(XY.x + 10, py, XY.x + XY.w - 10, py);
  noStroke(); fill(BLUE); circle(px, py, 12);
  textSize(ts(9)); textStyle(bd()); fill(255, 210); textAlign(LEFT, CENTER); text('Dry', XY.x + 8, XY.y + XY.h - 10);   // 패드 안쪽 모서리
  textAlign(RIGHT, CENTER); text('Wet', XY.x + XY.w - 8, XY.y + XY.h - 10); fill(BLUE);
  textAlign(CENTER, CENTER); fill(255, 170); text('X: Echo  Y: Reverb', XY.x + XY.w / 2, XY.y + 10);
}



// ── Sub 마이크 녹음
const sr = { state: 'idle', mr: null, stream: null, src: null, an: null, buf: null, t0: 0, chunks: [] };
let wkP = null;
function wkInit() {                                         // PCM 직접 녹음용 AudioWorklet (한 번만 등록)
  if (wkP) return wkP;
  const code = "class R extends AudioWorkletProcessor{process(i){const c=i[0]&&i[0][0];if(c)this.port.postMessage(c.slice(0));return true;}}registerProcessor('wmc-rec',R);";
  return (wkP = Tone.getContext().addAudioWorkletModule(URL.createObjectURL(new Blob([code], { type: 'application/javascript' })), 'wmc-rec'));
}
function setAudioMode(rec) { try { if (navigator.audioSession) navigator.audioSession.type = rec ? 'play-and-record' : 'playback'; } catch (e) {} }   // iOS Safari: 마이크를 쓰면 출력이 작아지는 문제 방지
function recToggle() {
  if (sr.state === 'rec') { recFinish(); return; }
  if (sr.state === 'asking') return;
  if (on[3]) toggleMic();                                   // 라이브 마이크가 켜져 있으면 끄고 녹음(두 스트림 충돌·하울링 방지)
  sr.state = 'asking';
  setAudioMode(true);                                       // iOS: 녹음하는 동안만 마이크 모드
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).then(stream => {
    try { const st_ = stream.getAudioTracks()[0].getSettings(); if (st_.noiseSuppression || st_.autoGainControl) { ed.msg = 'Device mic processing is ON (noise suppression)'; ed.msgT = millis() + 5000; } } catch (e) {}
    const rc = Tone.getContext().rawContext;
    sr.stream = stream; sr.src = rc.createMediaStreamSource(stream); sr.mode = 'pcm';
    sr.an = rc.createAnalyser(); sr.an.fftSize = 512; sr.buf = new Uint8Array(sr.an.fftSize); sr.src.connect(sr.an);   // 레벨 표시용
    sr.pcm = []; sr.n = 0;
    // MediaRecorder(m4a/webm)는 사파리에서 디코딩 실패·빈 소리가 날 수 있어서, 마이크 신호(PCM)를 워크릿으로 직접 모아 WAV 버퍼를 만든다. 워크릿이 안 되면 MediaRecorder로 대체
    Promise.resolve(wkInit()).then(() => {
      sr.wk = Tone.getContext().createAudioWorkletNode('wmc-rec'); sr.zero = rc.createGain(); sr.zero.gain.value = 0;   // 출력 0: 스피커로 안 나감(하울링 없음), 연결돼야 사파리가 계속 처리
      sr.wk.port.onmessage = e => { if (sr.state === 'rec') { sr.pcm.push(e.data); sr.n += e.data.length; } };
      sr.src.connect(sr.wk); sr.wk.connect(sr.zero); sr.zero.connect(rc.destination);
      if (rc.state !== 'running' && rc.resume) rc.resume();
      sr.t0 = millis(); sr.state = 'rec';
    }).catch(() => {
      sr.mode = 'mr';
      const mime = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(t => MediaRecorder.isTypeSupported(t));
      sr.mr = new MediaRecorder(stream, mime ? { mimeType: mime } : {}); sr.chunks = [];
      sr.mr.ondataavailable = e => sr.chunks.push(e.data);
      sr.mr.onstop = () => {
        const type = sr.mr.mimeType || 'audio/webm', f = new File([new Blob(sr.chunks, { type })], 'rec.' + (type.includes('mp4') ? 'm4a' : 'webm'), { type });
        stream.getTracks().forEach(t => t.stop()); try { sr.src.disconnect(); } catch (e) {} sr.an = null;
        loadAudio('sub', f); sr.state = 'idle';
        f.arrayBuffer().then(ab => Tone.getContext().decodeAudioData(ab)).then(ab => { edLoad(ab); sr.state = 'edit'; }).catch(() => { sr.state = 'error'; ed.msg = 'Could not read the recording'; ed.msgT = millis() + 3000; });
      };
      sr.mr.start(); sr.t0 = millis(); sr.state = 'rec';
    });
  }).catch(err => { setAudioMode(false); sr.state = 'denied'; micHelp(err); });
}
function recFinish() {
  if (sr.mode === 'mr') { setAudioMode(false); sr.mr.stop(); return; }
  const rc = Tone.getContext().rawContext, n = sr.n, pcm = sr.pcm || [];
  sr.state = 'idle';
  try { sr.stream.getTracks().forEach(t => t.stop()); } catch (e) {}
  setAudioMode(false);                                      // 녹음 끝 → 재생 모드로 되돌림(안 그러면 iOS가 소리를 아주 작게 내보냄)
  try { sr.src.disconnect(); sr.wk.disconnect(); sr.zero.disconnect(); } catch (e) {}
  sr.an = null; if (sr.wk) sr.wk.port.onmessage = null;
  if (n < rc.sampleRate * 0.15) { sr.state = 'error'; ed.msg = 'Too short — hold REC a bit longer'; ed.msgT = millis() + 3000; return; }
  const ab = rc.createBuffer(1, n, rc.sampleRate), ch = ab.getChannelData(0); let o = 0, pk = 0;
  for (const c of pcm) { ch.set(c, o); o += c.length; }
  for (let i = 0; i < n; i += 4) { const v = ch[i] < 0 ? -ch[i] : ch[i]; if (v > pk) pk = v; }
  if (pk < 0.002) { sr.state = 'silent'; ed.msg = 'No sound picked up — check the mic'; ed.msgT = millis() + 3000; return; }          // 아무 소리도 안 잡힘(마이크 권한/입력 장치 확인)
  try { buildSampler(new Tone.ToneAudioBuffer(ab)); useSample = true; setRecTab('midi'); } catch (e) {}   // 녹음본 = Midi 건반 악기(C4 = 원음, 키마다 피치 변환)
  edLoad(ab); sr.state = 'edit';
}



// ── 샘플 에디터: 녹음 → 자르기(Start/End) → Fade In/Out → EQ 모양 → 저장(WAV) / Beat / MIDI 소스로 사용
const EQR = { lo: [40, 500], mid: [200, 5000], hi: [2000, 12000] };   // EQ 노드 주파수 범위(Hz)
let sampName = 'Sample';                                       // MIDI 소리 이름 = 보낸 녹음본 이름
let beatRecName = 'Rec';                                     // Beat의 마지막 줄 이름 = 보낸 녹음본 이름
let midiName = 'MIDI', recCount = 0;                        // MIDI 이름(패널 제목·서랍 라벨), 녹음 이름 번호
const ed = { name: 'Recording', rev: false, nrm: false, buf: null, peaks: null, norm: 1, start: 0, end: 1, fi: 0.02, fo: 0.08, pl: null, dur: 0, view: 'wave',
  proc: null, dirty: false, busy: false, rt: 0, msg: '', msgT: 0, curve: null, ctx: null, eq: null };
const eqFresh = () => ({ lo: { f: 150, g: 0 }, mid: { f: 1000, g: 0 }, hi: { f: 6000, g: 0 } });
ed.eq = eqFresh();
const eqFlat = () => ['lo', 'mid', 'hi'].every(k => abs(ed.eq[k].g) < 0.05);
function edInvalidate() { ed.dirty = true; ed.rt = millis() + 150; ed.curve = null; }   // 값이 바뀌면 0.15초 뒤 편집본을 다시 만든다
function edLoad(ab) {
  ed.want = false;
  recCount++; ed.name = 'Recording ' + recCount; ed.rev = false; EK.gate.v = 0; EK.norm.v = 0; EK.fin.v = EK.fin.def; EK.fout.v = EK.fout.def; ed.fiV = -1; ed.foV = -1; ed.loop = false; ed.gate = 0; ed.nAmt = 0; ed.normDb = 0;
  ed.buf = ab; ed.dur = ab.duration; ed.start = 0; ed.end = ab.duration; ed.fi = 0.02; ed.fo = 0.08;
  ed.eq = eqFresh(); ed.proc = null;
  const cols = 348, ch = ab.getChannelData(0), n = ch.length; ed.peaks = new Float32Array(cols * 2);
  for (let c = 0; c < cols; c++) {
    let lo = 0, hi = 0; const a = floor(c * n / cols), b = max(a + 1, floor((c + 1) * n / cols)), st = max(1, floor((b - a) / 40));
    for (let i = a; i < b; i += st) { const v = ch[i]; if (v < lo) lo = v; if (v > hi) hi = v; }
    ed.peaks[c * 2] = lo; ed.peaks[c * 2 + 1] = hi;
  }
  let m = 0; for (let c = 0; c < cols * 2; c++) m = max(m, abs(ed.peaks[c])); ed.norm = m > 0.001 ? 1 / m : 1;   // 작은 소리도 보이게 정규화
  edInvalidate();
}
let editOpen = false;                                       // 녹음 페이지: false = 드럼(녹음) 화면, true = 편집 화면(세탁기 위에 직접)
const EK = { gate: { t: 'knob', x: 0, y: 0, r: 28, v: 0, def: 0, label: 'Gate' }, norm: { t: 'knob', x: 0, y: 0, r: 28, v: 0, def: 0, label: 'Norm' },
  fin: { t: 'knob', x: 0, y: 0, r: 28, v: 0.02, def: 0.02, label: 'In' }, fout: { t: 'knob', x: 0, y: 0, r: 28, v: 0.08, def: 0.08, label: 'Out' } };   // 게이트 / 노멀라이즈 / 페이드 인 / 페이드 아웃 노브
const fadeCap = () => min(fadeMaxSec, edSel() / 2);                   // 페이드 노브 1.0 = 최대 2초(선택 길이의 절반까지)   // 노이즈게이트 / 노멀라이즈 노브
let _eg = null, _egf = -1;
function edGeo() {                                          // 편집 화면 배치: 세탁기 안전 영역(SF) 기준
  if (_eg && _egf === frameCount) return _eg;
  const x = SF.l + 4, w = SF.r - SF.l - 8, T = SF.t, gp = 5, bw = (w - gp * 3) / 4, bh = bw * 292 / 615, cx = (SF.l + SF.r) / 2;
  const R = (xx, yy, ww, hh) => ({ x: xx, y: yy, w: ww, h: hh }), pd = editPlaySize, py = T + 8 + pd / 2, by = py + pd / 2 + 8, dr = min(editDrumMax, w / 2 - 8), dcy = by + bh + 10 + dr;
  const ry = dcy + dr + 26, ky = ry + 26 + knobSize, qy = ky + knobSize * 1.05 + 34;
  EK.gate.r = EK.norm.r = EK.fin.r = EK.fout.r = knobSize;
  [EK.gate, EK.norm, EK.fin, EK.fout].forEach((k, i) => { k.x = SF.l + w * (0.125 + 0.25 * i); k.y = ky; });
  _eg = { rev: R(x, by, bw, bh), save: R(x + (bw + gp), by, bw, bh), beat: R(x + (bw + gp) * 2, by, bw, bh), midi: R(x + (bw + gp) * 3, by, bw, bh),   // 맨 위 버튼 줄
    drum: { x: cx, y: dcy, r: dr },
    play: { x: x + pd / 2, y: py, d: pd }, loop: { x: x + w - pd / 2, y: py, d: pd }, once: { x: x + w - pd * 1.5 - 8, y: py, d: pd },   // 왼쪽 ▶ / 오른쪽 Once · Loop
    eq: R(x, qy, w, editEqH), rail: { x0: SF.l + editRailInset, x1: SF.r - editRailInset, y: ry } };
  _egf = frameCount; return _eg;
}
const eqBox = () => edGeo().eq;


function edSel() { return max(0.01, ed.end - ed.start); }
function edClamp() { ed.fi = constrain(ed.fi, 0, edSel() - ed.fo); ed.fo = constrain(ed.fo, 0, edSel() - ed.fi); }
const eqX = (f, b) => b.x + Math.log(f / 20) / Math.log(1000) * b.w, eqY = (g, b) => b.y + b.h / 2 - g / 12 * b.h * 0.42;
function edHit(x, y) {                                      // 누른 위치 → 드래그 대상 (EQ 점 / 자르기 페이더 버튼)
  const q = eqBox(), G = edGeo(), rl = G.rail;
  let best = null, bd_ = 26;
  ['lo', 'mid', 'hi'].forEach(k => { const d = dist(x, y, eqX(ed.eq[k].f, q), eqY(ed.eq[k].g, q)); if (d < bd_) { bd_ = d; best = k; } });
  if (best) return { t: 'ed', k: 'eq', n: best };
  const hs = rl.x0 + ed.start / ed.dur * (rl.x1 - rl.x0), he = rl.x0 + ed.end / ed.dur * (rl.x1 - rl.x0);
  if (abs(y - rl.y) < 26) {
    if (abs(x - hs) < 26 && abs(x - hs) <= abs(x - he)) return { t: 'ed', k: 'start' };
    if (abs(x - he) < 26) return { t: 'ed', k: 'end' };
  }
  return null;
}
function edDrag(h, x, y) {
  if (h.k === 'eq') {
    const q = eqBox(), e = ed.eq[h.n], r = EQR[h.n];
    e.f = constrain(20 * Math.pow(1000, constrain((x - q.x) / q.w, 0, 1)), r[0], r[1]);
    e.g = constrain(-(y - (q.y + q.h / 2)) / (q.h * 0.42) * 12, -12, 12);
    edInvalidate(); return;
  }
  const rl = edGeo().rail, t = constrain((x - rl.x0) / (rl.x1 - rl.x0), 0, 1) * ed.dur;     // Fader.png 위의 두 버튼 = Start / End
  if (h.k === 'start') ed.start = constrain(t, 0, ed.end - 0.05);
  else if (h.k === 'end') ed.end = constrain(t, ed.start + 0.05, ed.dur);
  edInvalidate();
}
function edBase(mk) {                                       // 자르기 + 뒤집기 + 노이즈게이트 + 페이드(선형)를 적용한 버퍼 (mk: 버퍼 만드는 함수)
  const b = ed.buf, sr_ = b.sampleRate, s0 = floor(ed.start * sr_), n = max(1, floor(ed.end * sr_) - s0);
  const out = mk(b.numberOfChannels, n, sr_), fi = floor(ed.fi * sr_), fo = floor(ed.fo * sr_);
  let gain = null;
  if (ed.gate > 0.001) {                                    // 노이즈게이트: 선택 구간 최대 음량의 (게이트값×50%) 아래는 부드럽게 줄임
    const c0 = b.getChannelData(0); let pk = 0;
    for (let i = 0; i < n; i += 4) { const v = abs(c0[s0 + i]); if (v > pk) pk = v; }
    const thr = ed.gate * 0.5 * pk, rel = Math.exp(-1 / (0.05 * sr_)), ac = 1 - Math.exp(-1 / (0.004 * sr_)), rc = 1 - Math.exp(-1 / (0.05 * sr_));
    gain = new Float32Array(n); let e = 0, g = 0;
    for (let i = 0; i < n; i++) { const v = abs(c0[s0 + i]); e = v > e ? v : e * rel; const t = e > thr ? 1 : 0; g += (t - g) * (t > g ? ac : rc); gain[i] = g; }
    if (ed.rev) { gain.reverse(); }
  }
  for (let c = 0; c < b.numberOfChannels; c++) {
    const src = b.getChannelData(c), dst = out.getChannelData(c);
    for (let i = 0; i < n; i++) {
      let g = 1; if (i < fi) g = i / fi; if (i > n - fo) g = min(g, (n - i) / fo);
      if (gain) { g *= gain[ed.rev ? n - 1 - i : i]; }
      dst[i] = src[s0 + (ed.rev ? n - 1 - i : i)] * g;
    }
  }
  return out;
}
function edNorm(buf) {                                      // 노멀라이즈(양 조절): 노브 0 = 그대로, 1 = 가장 큰 소리를 -0.4dB(0.96)까지 키움
  ed.normDb = 0;
  if (!buf || ed.nAmt < 0.005) { edPeaksOf(buf); return buf; }
  let m = 0; for (let c = 0; c < buf.numberOfChannels; c++) { const d = buf.getChannelData(c); for (let i = 0; i < d.length; i++) { const v = d[i] < 0 ? -d[i] : d[i]; if (v > m) m = v; } }
  if (m > 0.0001) {
    const k = 1 + (0.96 / m - 1) * ed.nAmt; ed.normDb = 20 * Math.log10(k);
    for (let c = 0; c < buf.numberOfChannels; c++) { const d = buf.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] *= k; }
  }
  edPeaksOf(buf); return buf;
}
function edPeaksOf(buf) {                                   // 편집 결과 파형(화면 표시용, 절대 음량 기준)
  if (!buf) { ed.pk = null; return; }
  const cols = 300, ch = buf.getChannelData(0), n = ch.length; ed.pk = new Float32Array(cols * 2);
  for (let c = 0; c < cols; c++) {
    let lo = 0, hi = 0; const a = floor(c * n / cols), z = max(a + 1, floor((c + 1) * n / cols)), st = max(1, floor((z - a) / 40));
    for (let i = a; i < z; i += st) { const v = ch[i]; if (v < lo) lo = v; if (v > hi) hi = v; }
    ed.pk[c * 2] = lo; ed.pk[c * 2 + 1] = hi;
  }
}
function edRender() {                                       // 편집본(ed.proc) 만들기: 자르기 + 게이트 + 페이드 + EQ(오프라인 렌더) + 노멀라이즈
  ed.dirty = false; ed.busy = true; ed.gate = EK.gate.v; ed.nAmt = EK.norm.v; ed.fiV = EK.fin.v; ed.foV = EK.fout.v;
  ed.fi = EK.fin.v * fadeCap(); ed.fo = EK.fout.v * fadeCap(); if (ed.fi + ed.fo > edSel()) { const k = edSel() / (ed.fi + ed.fo); ed.fi *= k; ed.fo *= k; }
  const b = ed.buf, sr_ = b.sampleRate, n = max(1, floor(ed.end * sr_) - floor(ed.start * sr_));
  if (eqFlat()) { ed.proc = edNorm(edBase((c, nn, r) => Tone.getContext().createBuffer(c, nn, r))); ed.busy = false; edAfter(); return; }
  const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, off = new OC(b.numberOfChannels, n, sr_);
  const src = off.createBufferSource(); src.buffer = edBase((c, nn, r) => off.createBuffer(c, nn, r));
  const f = [['lowshelf', ed.eq.lo], ['peaking', ed.eq.mid], ['highshelf', ed.eq.hi]].map(([t, e]) => { const q = off.createBiquadFilter(); q.type = t; q.frequency.value = e.f; q.gain.value = e.g; if (t === 'peaking') q.Q.value = 1; return q; });
  src.connect(f[0]); f[0].connect(f[1]); f[1].connect(f[2]); f[2].connect(off.destination); src.start();
  const done = r => { ed.proc = edNorm(r); ed.busy = false; edAfter(); };
  const p = off.startRendering();
  if (p && p.then) p.then(done).catch(() => { ed.proc = null; ed.busy = false; ed.dirty = false; ed.want = false; }); else off.oncomplete = e => done(e.renderedBuffer);
}
const edReady = () => !!(ed.buf && ed.proc && !ed.dirty && !ed.busy);
function edCurve(b) {                                       // EQ 응답 곡선(dB) 계산: 브라우저 필터의 실제 응답을 그대로 사용
  const N = floor(b.w), fr = new Float32Array(N), mg = new Float32Array(N), ph = new Float32Array(N), res = new Float32Array(N);
  const c = ed.ctx || (ed.ctx = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 44100));
  for (let i = 0; i < N; i++) fr[i] = 20 * Math.pow(1000, i / (N - 1));
  [['lowshelf', ed.eq.lo], ['peaking', ed.eq.mid], ['highshelf', ed.eq.hi]].forEach(([t, e]) => {
    const q = c.createBiquadFilter(); q.type = t; q.frequency.value = e.f; q.gain.value = e.g; if (t === 'peaking') q.Q.value = 1;
    q.getFrequencyResponse(fr, mg, ph); for (let i = 0; i < N; i++) res[i] += 20 * Math.log10(max(mg[i], 1e-5));
  });
  ed.curve = res;
}
function edWav(b) {                                         // AudioBuffer → 16bit WAV Blob
  const ch = b.numberOfChannels, n = b.length, len = 44 + n * ch * 2, v = new DataView(new ArrayBuffer(len));
  const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, len - 8, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, ch, true);
  v.setUint32(24, b.sampleRate, true); v.setUint32(28, b.sampleRate * ch * 2, true); v.setUint16(32, ch * 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * ch * 2, true);
  const d = []; for (let c = 0; c < ch; c++) d.push(b.getChannelData(c));
  let o = 44; for (let i = 0; i < n; i++) { for (let c = 0; c < ch; c++) { v.setInt16(o, constrain(d[c][i], -1, 1) * 32767, true); o += 2; } }
  return new Blob([v], { type: 'audio/wav' });
}
function edStart(off = 0) {                                 // 편집본을 Midi 채널(효과 체인)로 재생 시작
  const p = new Tone.Player({ url: new Tone.ToneAudioBuffer(ed.proc), loop: ed.loop, onstop: () => { if (ed.pl === p) { p.dispose(); ed.pl = null; } } }).connect(subGain);
  ed.pl = p; ed.plT0 = millis() - off * 1000; p.start(undefined, off);
}
function edPlay() {                                         // 미리듣기(토글). 아직 계산 중이면 끝나자마자 자동 재생(두 번 누를 필요 없음)
  if (ed.pl) { ed.pl.stop(); ed.pl.dispose(); ed.pl = null; return; }
  if (ed.want) { ed.want = false; return; }
  if (!edReady()) { ed.want = true; if (!ed.busy) ed.dirty = true, ed.rt = 0; return; }
  edStart();
}
function edAfter() {                                        // 편집본이 새로 만들어진 직후: ① MIDI 건반용 샘플러 갱신 ② 대기 중인 재생 시작 / 재생 중이면 새 소리로 이어서
  try { buildSampler(new Tone.ToneAudioBuffer(ed.proc)); useSample = true; sampName = ed.name; } catch (e) {}
  if (ed.want) { ed.want = false; edStart(); return; }
  if (ed.pl) { const od = ed.pl.buffer && ed.pl.buffer.duration ? ed.pl.buffer.duration : ed.proc.duration, el = (millis() - ed.plT0) / 1000, off = constrain(ed.loop ? el % od : el, 0, max(0, ed.proc.duration - 0.02)); const o = ed.pl; ed.pl = null; o.stop(); o.dispose(); if (ed.loop || el < od) edStart(off); }
}
function edSave() {                                         // 탭 안에서 동기 호출해야 iOS 공유창이 열림
  if (!edReady()) return;
  const blob = edWav(ed.proc), f = new File([blob], (ed.name.replace(/[^\w가-힣\- ]+/g, '').trim() || 'wmc-sample') + '.wav', { type: 'audio/wav' });
  toast('Saving ' + f.name);
  if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f] }).catch(() => {});
  else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = f.name; a.click(); }
}
function edUse() {                                          // 편집본을 Midi 악기(샘플러)와 Sub 루프로 사용
  if (!edReady()) { toast('Still processing…\nTry again in a second'); return; }
  if (ed.pl) edPlay();
  const f = new File([edWav(ed.proc)], 'sample.wav', { type: 'audio/wav' });
  loadAudio('sub', f, ed.name); useSample = true; sampName = ed.name; setRecTab('midi'); toast('Sent to ' + midiName + '\nPlay the keys: pitch follows the key');
}
function edUseBeat() {                                      // 편집본을 Beat의 Rec 줄에 넣기
  if (!edReady()) { toast('Still processing…\nTry again in a second'); return; }
  if (ed.pl) edPlay();
  buildBeatSamp(ed.proc); beatRecName = ed.name || 'Rec';
  if (!pat[5].some(v => v)) pat[5][0] = true;               // 비어 있으면 첫 박에 하나 찍어 둠(바로 들어볼 수 있게)
  if (page === 'rec') { if (mainMode !== 'beat') { if (mainP && mainP.state === 'started') mainP.stop(); on[0] = false; mainMode = 'beat'; } } else openBeat();
  toast('Added to Beat\nRec row · tap cells to place it');
}
function edReset() { ed.eq = eqFresh(); edInvalidate(); }

// ── 패널(비트메이커 / 녹음) : 드럼 영역 위에 덮임
const PN = { x: 27, y: 108, w: 376, h: 358 };               // 패널 위치: 믹스 위 팝업은 고정, 녹음 페이지는 세탁기 안전 영역 안(setPN)
let GX, GY, CW, RH = 36, MGX, MGY, MCW, MRH = 28;           // 비트 그리드 / MIDI 롤 위치 (setPN이 계산)
const SF = { l: 30, r: 400, t: 130, b: 800 };               // 세탁기 안쪽 안전 영역(layoutAll이 채움)
function setPN() {
  PN.x = 27; PN.y = panel === 'beat' ? beatY : midiY; PN.w = 376; PN.h = 358;
  GX = PN.x + 60; GY = PN.y + 78; CW = (PN.w - 70) / 16; MGX = PN.x + 44; MGY = PN.y + 76; MCW = (PN.w - 54) / 16;
}
function panelBtns() {
  const R = (x, y, w, h) => ({ x, y, w, h }), top = PN.y + 8, right = PN.x + PN.w;
  const b = { file: R(right - 88, top, 44, 26), close: R(right - 38, top, 30, 26), clr: R(right - 132, top, 38, 26) };
  if (panel === 'beat') Object.assign(b, {
    bpmM: R(PN.x + 46, PN.y + 40, 26, 26), bpmP: R(PN.x + 116, PN.y + 40, 26, 26),
    swM: R(PN.x + 226, PN.y + 40, 26, 26), swP: R(PN.x + 296, PN.y + 40, 26, 26)
  });
  else {                                                    // MIDI 롤
    b.title = R(PN.x + 8, PN.y + 6, 150, 30);
    b.inst = R(right - 112, PN.y + 40, 98, 26); b.bpmP = R(b.inst.x - 34, PN.y + 40, 26, 26); b.bpmM = R(b.bpmP.x - 62, PN.y + 40, 26, 26);
  }
  return b;
}



function mCellAt(x, y) {
  const c = floor((x - MGX) / MCW), r = floor((y - MGY) / MRH);
  return c >= 0 && c < 16 && r >= 0 && r < 8 ? { r, c } : null;
}


function setRecTab(t) {
  recTab = t; on[1] = false; mPlay = -1;
  if (t === 'midi') { if (subP && subP.state === 'started') subP.stop(); subMode = 'midi'; }
  else { subMode = subP ? 'file' : 'none'; }
  syncSeqClock();
}


function cellAt(x, y) {
  const c = floor((x - GX) / CW), r = floor((y - GY) / RH);
  return c >= 0 && c < 16 && r >= 0 && r < 6 ? { r, c } : null;
}


function panelTap(x, y) {                                   // 패널 안 탭 처리 (pickFile은 탭 안에서 동기 호출)
  const B = panelBtns();
  for (const [k, r] of Object.entries(B)) if (inR(r, x, y)) {
    if (k === 'close') { if (page === 'rec') goMain(); else panel = null; }
    else if (k === 'file') { const w = panel === 'beat' ? 'main' : 'sub'; pickFile('audio/*', f => { loadAudio(w, f); if (w === 'sub') { useSample = true; setRecTab('midi'); } }); panel = null; }   // MIDI 폴더 = 불러온 소리를 건반 악기로 (건반이 계속 눌리도록 MIDI 탭 유지)
    else if (k === 'clr') (panel === 'beat' ? pat : midi).forEach(row => row.fill(false));
    else if (k === 'inst') { if (sampler && sampler.loaded) useSample = !useSample; }
    else if (k === 'bpmM') bpm = max(60, bpm - 5);
    else if (k === 'bpmP') bpm = min(180, bpm + 5);
    else if (k === 'swM') swingPct = max(50, swingPct - 2);
    else if (k === 'swP') swingPct = min(76, swingPct + 2);
    return;
  }
}


function openBeat() {
  panel = 'beat';
  if (mainMode !== 'beat') { if (mainP && mainP.state === 'started') mainP.stop(); on[0] = false; mainMode = 'beat'; }   // 메인 슬롯을 비트메이커로 전환
}



function drawBtn(b, label, key = 'btn') {
  if (!fitImg(key, b.x + b.w / 2, b.y + b.h / 2, b.w, b.w)) { push(); shadowOn(); noStroke(); fill(MID); rect(b.x, b.y, b.w, b.h, 8); pop(); }
  if (SHOW_TEXT.btn || !IMG[key]) { 
    noStroke(); 
    fill(WHITE); // 배경이 어두운 서랍 내부이므로 파란색(BLUE) 대신 흰색(WHITE)을 쓰면 훨씬 잘 보입니다 (파란색 유지 시 fill(BLUE))
    textAlign(CENTER, CENTER); 
    textSize(knobTS); 
    textStyle(bd()); 
    // 👇 b.y + b.h / 2 에 + 11 을 더해 서랍 손잡이 아래쪽 빈 공간 중앙으로 이동
    text(label, b.x + b.w / 2, b.y + b.h / 4); 
  }
}




function icoBtn(r, kind, active) {                          // 아이콘 버튼 (픽토그램은 코드로 그림)
  noStroke(); if (active) fill(PINK); else fill(255, 255, 255, 40); rect(r.x, r.y, r.w, r.h, 6);
  push(); translate(r.x + r.w / 2, r.y + r.h / 2); rectMode(CORNER); const s = 15;
  fill(WHITE); stroke(WHITE); strokeCap(ROUND); strokeJoin(ROUND);
  if (kind === 'x') {                                       // 닫기: ✕
    strokeWeight(2.2); line(-s * .32, -s * .32, s * .32, s * .32); line(s * .32, -s * .32, -s * .32, s * .32);
  } else if (kind === 'wave') {                             // 파형 막대(가운데가 가장 긴 마름모 모양)
    noStroke(); const hs = [.3, .6, .85, 1, .85, .6, .3], bw = s * .11, gap = (s - bw) / 6;
    hs.forEach((h, i) => rect(-s / 2 + i * gap, -h * s / 2, bw, h * s, bw / 2));
  } else if (kind === 'sliders') {                          // 슬라이더 3줄 + 손잡이
    const ks = [.15, -.22, .25];
    for (let j = 0; j < 3; j++) { const y = (j - 1) * s * .36; stroke(WHITE); strokeWeight(s * .1); line(-s * .5, y, s * .5, y); noStroke(); fill(WHITE); circle(ks[j] * s, y, s * .34); fill(40); circle(ks[j] * s, y, s * .12); }
  } else if (kind === 'trash') {                            // 휴지통
    noStroke(); rect(-s * .5, -s * .36, s, s * .11); quad(-s * .2, -s * .36, -s * .12, -s * .5, s * .12, -s * .5, s * .2, -s * .36);
    rect(-s * .36, -s * .2, s * .72, s * .68, 0, 0, s * .14, s * .14);
  } else if (kind === 'folder') {                           // 열린 폴더
    noStroke(); beginShape(); vertex(-s * .5, -s * .42); vertex(-s * .12, -s * .42); vertex(-s * .02, -s * .3); vertex(s * .42, -s * .3); vertex(s * .42, s * .36); vertex(-s * .5, s * .36); endShape(CLOSE);
    fill(30); stroke(WHITE); strokeWeight(s * .1); quad(-s * .32, -s * .08, s * .54, -s * .08, s * .38, s * .4, -s * .48, s * .4);
  }
  pop();
}
function pBtn(r, label, active) {
  noStroke(); if (active) fill(PINK); else fill(255, 255, 255, 40); rect(r.x, r.y, r.w, r.h, 6);
  fill(WHITE); textAlign(CENTER, CENTER); textStyle(bd()); let sz = panelTSM; textSize(sz); while (sz > 3 && textWidth(label) > r.w - 8) { sz -= 0.5; textSize(sz); }   // 글자가 길면 버튼 안에 맞게 줄임
  text(label, r.x + r.w / 2, r.y + r.h / 2);
}



function drawPanel() {
  if (!panel) return;
  const B = panelBtns();
  noStroke(); fill(0, 0, 0, 245); rect(PN.x, PN.y, PN.w, PN.h, 14);
  stroke(23, 43, 255, 200); strokeWeight(1.5); noFill(); rect(PN.x, PN.y, PN.w, PN.h, 14);
  noStroke(); fill(WHITE); textAlign(LEFT, CENTER); textSize(panelTSL); textStyle(bd());
  text(panel === 'beat' ? 'BEAT MAKER' : midiName.toUpperCase(), PN.x + 12, PN.y + 21);
  if (B.close) icoBtn(B.close, 'x');
  icoBtn(B.file, 'folder'); if (B.clr) icoBtn(B.clr, 'trash');
  if (panel === 'beat') drawBeat(B); else drawRecPanel(B);
  noStroke();
}


function drawBeat(B) {
  fill(WHITE); textAlign(LEFT, CENTER); textSize(panelTSM); textStyle(bd());
  text('BPM', PN.x + 12, PN.y + 53); text('SWING', PN.x + 178, PN.y + 53);
  pBtn(B.bpmM, '−'); pBtn(B.bpmP, '+'); pBtn(B.swM, '−'); pBtn(B.swP, '+');
  fill(WHITE); textAlign(CENTER, CENTER); textSize(panelTSM);
  text(bpm, PN.x + 94, PN.y + 53); text(swingPct + '%', PN.x + 274, PN.y + 53);
  for (let r = 0; r < 6; r++) {
    const y = GY + r * RH;
    if (r === 5 && !beatSamp) fill(255, 255, 255, 90); else fill(WHITE); textAlign(LEFT, CENTER); textSize(panelTSM); textStyle(bd());
    if (r === 5) { const nm = beatSamp ? beatRecName : 'Rec', aw = GX - (PN.x + 12) - 6; let sz = panelTSM; textSize(sz); while (sz > 3 && textWidth(nm) > aw) { sz -= 0.5; textSize(sz); } text(nm, PN.x + 12, y + RH / 2); }   // 이름이 길면 칸에 닿지 않도록 글자 크기를 줄임
    else text(ROWS[r], PN.x + 12, y + RH / 2);
    for (let g = 0; g < 4; g++) { fill(255, 255, 255, g % 2 ? 12 : 26); rect(GX + g * 4 * CW, y + 2, 4 * CW, RH - 4, 4); }   // 박자 묶음 배경
    for (let c = 0; c < 16; c++) {
      if (on[0] && playStep === c) { fill(255, 255, 255, 60); rect(GX + c * CW, y + 2, CW, RH - 4); }                      // 재생 위치
      if (pat[r][c]) { fill(PINK); rect(GX + c * CW + 1.5, y + 5, CW - 3, RH - 10, 3); }
    }
  }
  fill(180); textAlign(CENTER, CENTER); textSize(ts(9)); textStyle(NORMAL);
  text(beatSamp ? 'Tap cells · drag to paint · Rec row = your sample' : 'Rec row: record on the REC page, then press Beat there', PN.x + PN.w / 2, GY + 6 * RH + 14);
}







function drawRecPanel(B) { drawMidi(B); }



function padBox(b, title) {                                 // XY 패드와 같은 스타일(검은 50% 면 + 검은 외곽선 + 파란 그리드)
  if (outlineSize > 0) { stroke(0); strokeWeight(outlineSize * 2); } else { noStroke(); }
  fill(0, 127); rect(b.x, b.y, b.w, b.h);
  stroke(23, 43, 255, 150); strokeWeight(1);
  for (let i = 0; i <= 14; i++) { line(b.x + i * b.w / 14, b.y, b.x + i * b.w / 14, b.y + b.h); }
  for (let j = 0; j <= 4; j++) { line(b.x, b.y + j * b.h / 4, b.x + b.w, b.y + j * b.h / 4); }
  noStroke(); textSize(ts(9)); textStyle(bd()); fill(255, 170); textAlign(CENTER, CENTER); text(title, b.x + b.w / 2, b.y + 10);
}
function padDot(x, y, label) {                              // 패드 위 파란 점(XY 패드와 같은 색)
  noStroke(); fill(23, 43, 255, 90); circle(x, y, 26); fill(BLUE); stroke(255, 200); strokeWeight(1); circle(x, y, 18);
  noStroke(); fill(WHITE); textAlign(CENTER, CENTER); textSize(ts(8)); textStyle(bd()); if (label) text(label, x, y + 0.5);
}
function edBtn(r, label, active) {                          // 서랍 버튼 이미지 + 라벨(켜지면 글자만 분홍)
  if (!fitImg('btn', r.x + r.w / 2, r.y + r.h / 2, r.w, r.w)) { push(); shadowOn(); noStroke(); fill(MID); rect(r.x, r.y, r.w, r.h, 8); pop(); }
  noStroke(); fill(active ? PINK : WHITE); textAlign(CENTER, CENTER); textSize(knobTS); textStyle(bd()); text(label, r.x + r.w / 2, r.y + r.h / 4);
}
function drawLoopIcon(cx, cy, r, col, loop) {               // 반복 / 한 번 아이콘(코드로 그림)
  push(); noFill(); stroke(col); strokeWeight(2.2); strokeCap(ROUND); strokeJoin(ROUND);
  if (loop) {
    arc(cx, cy, r * 1.7, r * 1.7, -0.2, PI * 0.95); arc(cx, cy, r * 1.7, r * 1.7, PI - 0.2, TWO_PI - 0.05);
    const a1 = PI * 0.95, ax = cx + cos(a1) * r * 0.85, ay = cy + sin(a1) * r * 0.85;
    noStroke(); fill(col); triangle(ax - 4, ay - 5, ax + 5, ay - 4, ax - 1, ay + 5);
    const b1 = TWO_PI - 0.05, bx = cx + cos(b1) * r * 0.85, by = cy + sin(b1) * r * 0.85;
    triangle(bx + 4, by + 5, bx - 5, by + 4, bx + 1, by - 5);
  } else {
    line(cx - r * 0.8, cy, cx + r * 0.55, cy); noStroke(); fill(col); triangle(cx + r * 0.9, cy, cx + r * 0.35, cy - 6, cx + r * 0.35, cy + 6);
  }
  pop();
}
function drawEditPage() {                                   // 편집 화면: 검은 배경 없이 세탁기 위에 직접 배치
  const G = edGeo(), q = G.eq, has = !!ed.buf;
  edBtn(G.rev, 'Reverse', ed.rev); edBtn(G.save, 'Save'); edBtn(G.beat, 'To Beat'); edBtn(G.midi, 'To ' + midiName);   // 맨 위 버튼 줄
  if (!has) { noStroke(); fill(BLUE); textAlign(CENTER, CENTER); textStyle(bd()); textSize(ts(13)); text('Nothing recorded yet\nGo back (home → REC) and record first', (SF.l + SF.r) / 2, (SF.t + SF.b) / 2 - 20); return; }
  if (!ed.dirty && (EK.gate.v !== ed.gate || EK.norm.v !== ed.nAmt || EK.fin.v !== ed.fiV || EK.fout.v !== ed.foV)) { edInvalidate(); }   // 노브가 바뀌면 다시 계산
  if (ed.dirty && millis() > ed.rt && !ed.busy) edRender();
  if (!ed.curve) edCurve(q);
  // ① 드럼(Toggles_Clothes) 안에 파형
  const dm = G.drum, inner = IMG.drum ? dm.r * 0.81 : dm.r - 9, ctx = drawingContext, my = dm.y, amp = inner * 0.78, x0 = dm.x - inner, W = inner * 2;
  noStroke(); fill(0); circle(dm.x, dm.y, inner * 2);
  ctx.save(); ctx.beginPath(); ctx.arc(dm.x, dm.y, inner, 0, TWO_PI); ctx.clip();
  const xs = x0 + ed.start / ed.dur * W, xe = x0 + ed.end / ed.dur * W, np = ed.peaks.length / 2;
  noStroke(); fill(255, 255, 255, 90);
  for (let c = 0; c < np; c++) { rect(x0 + c / np * W, my - ed.peaks[c * 2 + 1] * amp, max(1, W / np), max(1, (ed.peaks[c * 2 + 1] - ed.peaks[c * 2]) * amp), 0); }
  if (ed.pk) { fill('#FFC94D'); const n = ed.pk.length / 2, cw = (xe - xs) / n; for (let c = 0; c < n; c++) { rect(xs + c * cw, my - ed.pk[c * 2 + 1] * amp, max(1, cw + 0.5), max(1, (ed.pk[c * 2 + 1] - ed.pk[c * 2]) * amp), 0); } }
  fill(0, 0, 0, 150); rect(x0, dm.y - inner, xs - x0, inner * 2); rect(xe, dm.y - inner, x0 + W - xe, inner * 2);
  stroke(BLUE); strokeWeight(2); line(xs, dm.y - inner, xs, dm.y + inner); line(xe, dm.y - inner, xe, dm.y + inner);
  if (ed.pl && ed.proc) {                                                                 // 미리듣기 재생 위치 바(뒤집어도 왼쪽 → 오른쪽)
    const pd = max(0.01, ed.proc.duration), t = ed.loop ? ((millis() - ed.plT0) / 1000) % pd : (millis() - ed.plT0) / 1000, px = constrain(x0 + (ed.start + t * edSel() / pd) / ed.dur * W, xs, xe);
    noStroke(); fill(255, 0, 174, 60); rect(xs, dm.y - inner, px - xs, inner * 2);
    stroke(WHITE); strokeWeight(2); line(px, dm.y - inner, px, dm.y + inner);
  }
  noStroke(); fill(255, 210); textSize(ts(8)); textStyle(bd()); textAlign(CENTER, CENTER); text(ed.start.toFixed(2) + ' – ' + ed.end.toFixed(2) + ' s', dm.x, dm.y + inner * 0.82);
  drawGlass(inner, dm.x, dm.y);
  ctx.restore();
  if (IMG.drum) { imgO('drum', dm.x, dm.y, dm.r * 2, dm.r * 2); } else { noFill(); stroke(MID); strokeWeight(18); circle(dm.x, dm.y, dm.r * 2); }
  // ② 재생: Once / [▶] / Loop (Toggles_PlayButtonOn/Off)
  [[G.once, 'Once', !ed.loop, false], [G.loop, 'Loop', ed.loop, true]].forEach(([b, lb, sel, lp]) => {
    if (!fitImg(sel ? 'playOn' : 'playOff', b.x, b.y, b.d, b.d)) { push(); shadowOn(); noStroke(); fill(sel ? '#7F95A0' : '#8FA3AB'); circle(b.x, b.y, b.d); pop(); }
    noStroke(); fill(WHITE); textAlign(CENTER, CENTER); textSize(ts(9)); textStyle(bd()); text(lb, b.x, b.y);
  });
  const pl = G.play, ok = fitImg('rec', pl.x, pl.y, pl.d, pl.d, 1, ed.pl ? 'pink' : null);
  if (!ok) { push(); shadowOn(); noStroke(); fill(ed.pl ? PINK : MID); circle(pl.x, pl.y, pl.d); pop(); }
  noStroke(); fill(ed.pl ? PINK : BLUE); const u = pl.d / 40;
  if (ed.pl) { rect(pl.x - 6 * u, pl.y - 7 * u, 4.5 * u, 14 * u, 1); rect(pl.x + 1.5 * u, pl.y - 7 * u, 4.5 * u, 14 * u, 1); } else triangle(pl.x - 5 * u, pl.y - 8 * u, pl.x - 5 * u, pl.y + 8 * u, pl.x + 8 * u, pl.y);
  // ③ EQ 패드
  padBox(q, 'EQ · drag L / M / H  (left-right = Hz, up-down = dB)');
  noStroke(); fill(255, 210); textAlign(CENTER, CENTER); textSize(ts(8)); textStyle(NORMAL);
  [[100, '100'], [1000, '1k'], [10000, '10k']].forEach(([f, l]) => { stroke(255, 255, 255, 50); strokeWeight(1); line(eqX(f, q), q.y + 20, eqX(f, q), q.y + q.h - 4); noStroke(); text(l, eqX(f, q), q.y + q.h - 10); });
  noFill(); stroke(WHITE); strokeWeight(2); beginShape();
  for (let i = 0; i < ed.curve.length; i += 2) { vertex(q.x + i, constrain(q.y + q.h / 2 - ed.curve[i] / 12 * q.h * 0.42, q.y + 18, q.y + q.h - 4)); }
  endShape();
  ['lo', 'mid', 'hi'].forEach((k, i) => { padDot(eqX(ed.eq[k].f, q), eqY(ed.eq[k].g, q), 'LMH'[i]); });
  noStroke(); fill(255, 210); textAlign(RIGHT, CENTER); textSize(ts(8)); text(ed.busy || ed.dirty ? 'Processing…' : eqFlat() ? 'Flat' : 'EQ on', q.x + q.w - 8, q.y + 10);
  // ④ 자르기 페이더 (Toggles_Fader + Toggles_FaderButton 두 개 = Start / End)
  const rl = G.rail, hs = rl.x0 + ed.start / ed.dur * (rl.x1 - rl.x0), he = rl.x0 + ed.end / ed.dur * (rl.x1 - rl.x0), th = faderSize * 0.5;
  push(); translate((rl.x0 + rl.x1) / 2, rl.y); rotate(HALF_PI);
  if (IMG.fader) { push(); shadowOn(0.6); imageMode(CENTER); image(IMG.fader, 0, 0, th, rl.x1 - rl.x0 + 30); pop(); } else { noStroke(); fill(MID); rect(-4, -(rl.x1 - rl.x0) / 2, 8, rl.x1 - rl.x0, 4); }
  pop();
  noStroke(); fill(255, 0, 174, 120); rect(hs, rl.y - 2.5, he - hs, 5, 2);                       // 남길 구간
  [hs, he].forEach(hx => { push(); translate(hx, rl.y); rotate(HALF_PI); if (!fitImg('faderBtn', 0, 0, th, th, 1.2)) { noStroke(); fill(BLUE); rect(-12, -20, 24, 40, 6); } pop(); });
  noStroke(); fill(BLUE); textAlign(CENTER, CENTER); textSize(ts(8)); textStyle(bd()); text('START', rl.x0 - 34, rl.y); text('END', rl.x1 + 32, rl.y);
  // ⑤ 노브 4개
  [EK.gate, EK.norm, EK.fin, EK.fout].forEach(drawKnob);
  noStroke(); fill(BLUE); textAlign(CENTER, CENTER); textSize(ts(8)); textStyle(bd()); const ly_ = EK.gate.y + knobSize * 1.05 + 20;
  text(EK.gate.v < 0.005 ? 'Gate off' : 'Gate ' + round(EK.gate.v * 100) + '%', EK.gate.x, ly_);
  text(EK.norm.v < 0.005 ? 'Norm off' : 'Norm ' + (ed.normDb >= 0 ? '+' : '') + ed.normDb.toFixed(1) + 'dB', EK.norm.x, ly_);
  text('Fade in ' + round(EK.fin.v * fadeCap() * 1000) + 'ms', EK.fin.x, ly_); text('Fade out ' + round(EK.fout.v * fadeCap() * 1000) + 'ms', EK.fout.x, ly_);
  if (ed.msg && millis() < ed.msgT && ed.msgT !== ed.msgShown) { toast(ed.msg, 2500); ed.msgShown = ed.msgT; }   // 작은 글씨 대신 화면 중앙 알림으로 표시
}
function edTap(x, y) {                                      // 편집 화면 탭(저장은 탭 안에서 동기 호출해야 iOS 공유창이 열림)
  const G = edGeo();
  if (!ed.buf) return;
  if (dist(x, y, G.play.x, G.play.y) < G.play.d / 2) { edPlay(); return; }
  if (dist(x, y, G.once.x, G.once.y) < G.once.d / 2) { ed.loop = false; if (ed.pl) ed.pl.loop = false; return; }
  if (dist(x, y, G.loop.x, G.loop.y) < G.loop.d / 2) { ed.loop = true; if (ed.pl) ed.pl.loop = true; return; }
  if (inR(G.rev, x, y)) { ed.rev = !ed.rev; edInvalidate(); }
  else if (inR(G.save, x, y)) edSave();
  else if (inR(G.beat, x, y)) edUseBeat();
  else if (inR(G.midi, x, y)) edUse();
}



function drawMidi(B) {
  fill(WHITE); textAlign(LEFT, CENTER); textSize(ts(10)); textStyle(bd()); text('BPM', B.bpmM.x - 30, PN.y + 53);
  pBtn(B.bpmM, '−'); pBtn(B.bpmP, '+'); pBtn(B.inst, midiInst() === sampler ? sampName : 'SYNTH');
  fill(WHITE); textAlign(CENTER, CENTER); textSize(ts(12)); text(bpm, B.bpmM.x + 44, PN.y + 53);
  for (let r = 0; r < 8; r++) {
    const y = MGY + r * MRH, root = MIDI_NOTES[r][0] === 'C';
    fill(255, 255, 255, 150); textAlign(LEFT, CENTER); textSize(ts(8)); textStyle(bd()); text(MIDI_NOTES[r], PN.x + 12, y + MRH / 2);
    if (root) fill(255, 0, 174, 34); else fill(255, 255, 255, r % 2 ? 10 : 20);
    rect(MGX, y + 1, 16 * MCW, MRH - 2, 3);
    for (let c = 0; c < 16; c++) {
      if (on[1] && mPlay === c) { fill(255, 255, 255, 55); rect(MGX + c * MCW, y + 1, MCW, MRH - 2); }
      if (midi[r][c]) { fill(PINK); rect(MGX + c * MCW + 1.5, y + 3, MCW - 3, MRH - 6, 3); }
    }
  }
  stroke(255, 255, 255, 45); strokeWeight(1);
  for (let g = 0; g <= 4; g++) line(MGX + g * 4 * MCW, MGY, MGX + g * 4 * MCW, MGY + 8 * MRH);   // 박자 구분선
  noStroke(); fill(180); textAlign(CENTER, CENTER); textSize(ts(9)); textStyle(NORMAL);
  text('Tap to place notes · drag to paint · plays your recording as an instrument', PN.x + PN.w / 2, MGY + 8 * MRH + 16);
}



// ── 입력 (마우스/터치 공용)
let paintV = true, dragging = null, dragX = 0, dragY = 0, dragV = 0, moved = 0, lastC = null, lastT = 0;
const lx = () => (mouseX - OX) / S, ly = () => (mouseY - OY) / S;
const inR = (b, x, y) => x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h;


function hitCtl(c, x, y) {
  if (c.t === 'knob') return dist(x, y, c.x, c.y) < c.r + 10;
  if (c.t === 'fader') return abs(y - c.y) < 22 && x > c.x0 - 16 && x < c.x1 + 16;
  return inR(c, x, y);
}


function dragCtl(c, x, y) {
  if (c.t === 'xy') { c.vx = constrain((x - c.x) / c.w, 0, 1); c.vy = constrain(1 - (y - c.y) / c.h, 0, 1); }
  else if (c.t === 'fader') c.v = constrain(dragV + (x - dragX) / (c.x1 - c.x0), 0, 1);       // 오른쪽 = 증가
  else c.v = constrain(dragV + (dragY - y) / 150, 0, 1);                                        // 노브: 위로 = 증가
}


function resetCtl(c) { if (c.t === 'xy') { c.vx = 0; c.vy = 0; } else c.v = c.def; }

function mousePressed() {
  pan = { cand: true, on: false, sy: mouseY, p0: panY, ly: mouseY }; panV = 0;      // 컨트롤을 잡지 않고 끌면 화면을 위아래로 밂
  const x = lx(), y = ly(); dragging = null;
  if (panel === 'rec' && recTab === 'midi') { const cl = mCellAt(x, y); if (cl) { paintV = !midi[cl.r][cl.c]; midi[cl.r][cl.c] = paintV; dragging = { t: 'mgrid' }; moved = 99; if (paintV) playMidi(midiInst(), MIDI_NOTES[cl.r], 0.25, Tone.now()); return false; } }
  if (page === 'rec' && editOpen && ed.buf && sr.state !== 'rec' && sr.state !== 'asking') { const h = edHit(x, y); if (h) { dragging = h; moved = 99; edDrag(h, x, y); return false; } }
  if (panel === 'beat') { const cl = cellAt(x, y); if (cl) { paintV = !pat[cl.r][cl.c]; pat[cl.r][cl.c] = paintV; dragging = { t: 'grid' }; moved = 99; return false; } }

  if (!panel && x >= 25 && x <= 270) {
    const curTitleTS = ts(titleTS);
    const subY = 30 + titleText.split('\n').length * (curTitleTS * 1.15);

    // 1. 위쪽 타이틀 영역 클릭 시 -> 노래 제목만 수정
    if (y >= 25 && y < subY) {
      if (page === 'rec' && editOpen && ed.buf) { const n = prompt('Recording name', ed.name); if (n && n.trim()) { ed.name = n.trim().slice(0, 24); sampName = ed.name; beatRecName = ed.name; } return false; }
      const current = titleText === 'WMC' ? '' : titleText;
      const input = prompt('노래 제목을 입력하세요 🎵', current);
      if (input !== null) {
        titleText = input.trim() || 'WMC';
      }
      return false;
    }

    // 2. 아래쪽 서브타이틀 영역 클릭 시 -> 서브타이틀만 수정
    if (y >= subY && y <= subY + curTitleTS) {
      const subInput = prompt('서브 타이틀을 입력하세요 🎶', subText);
      if (subInput !== null) {
        subText = subInput.trim();
      }
      return false;
    }
  }

  if (page === 'rec' && editOpen && ed.buf) { for (const c of Object.values(EK)) { if (hitCtl(c, x, y)) { dragging = c; dragX = x; dragY = y; dragV = c.v; moved = 0; break; } } return false; }
  if (page !== 'mix') return false;
  if (panel && inR(PN, x, y)) return false;                 // 열린 패널 아래에 있는 페이더·노브를 잡지 않음 (패널의 폴더 버튼 등이 눌리게)
  for (const c of ctls) if (hitCtl(c, x, y)) {
    dragging = c; dragX = x; dragY = y; dragV = c.v; moved = 0;
    if (c.t === 'xy') dragCtl(c, x, y);
    break;
  }
  return false;
}




let lastMoveT = 0;
function mouseDragged() {
  lastMoveT = millis();
  if (!dragging) {
    if (pan.cand && !pan.on && abs(mouseY - pan.sy) > 8) pan.on = true;     // 8px 넘게 움직여야 '밀기'로 인정(그냥 탭과 구분)
    if (pan.on) { setPan(pan.p0 + mouseY - pan.sy); panV = panV * 0.5 + (mouseY - pan.ly) * 0.5; pan.ly = mouseY; }
    return false;
  }
  const x = lx(), y = ly();
  if (dragging.t === 'mgrid') { const cl = mCellAt(x, y); if (cl) midi[cl.r][cl.c] = paintV; return false; }
  if (dragging.t === 'grid') { const cl = cellAt(x, y); if (cl) pat[cl.r][cl.c] = paintV; return false; }
  if (dragging.t === 'ed') { edDrag(dragging, x, y); return false; }
  moved = max(moved, dist(x, y, dragX, dragY)); dragCtl(dragging, x, y);
  return false;
}




function mouseReleased() {
  Tone.start();                                             // iOS 오디오 잠금 해제 (await 금지)
  const c = dragging; dragging = null;
  if (pan.on) { pan.on = false; pan.cand = false; if (millis() - lastMoveT > 80) panV = 0; return false; }   // 놓은 뒤 관성으로 조금 더 미끄러짐   // 화면을 밀었으면 버튼 탭으로 치지 않음
  pan.cand = false;
  if (c && (c.t === 'grid' || c.t === 'mgrid' || c.t === 'ed')) return false;
  if (c) {                                                  // 컨트롤: 더블탭이면 기본값으로
    if (moved < 5) {
      const now = millis();
      if (lastC === c && now - lastT < 300) { resetCtl(c); lastC = null; } else { lastC = c; lastT = now; }
    }
    return false;
  }
  const x = lx(), y = ly();
  if (page === 'main') { if (dist(x, y, MAINB.rec.cx, MAINB.rec.cy) < MAINB.rec.d / 2) goRec(); else if (dist(x, y, MAINB.mix.cx, MAINB.mix.cy) < MAINB.mix.d / 2) goMix(); return false; }
  if (dist(x, y, HOME.x, HOME.y) < 20) { goMain(); return false; }
  if (page === 'mix' && panel && inR(PN, x, y)) { panelTap(x, y); return false; }   // 패널 위 탭은 패널이 처리
  if (page === 'rec') {
    if (editOpen) { edTap(x, y); return false; }
    if (dist(x, y, D.x, D.y) < D.r) recToggle();
    else if (inR(BTN_EDIT, x, y) && sr.state !== 'rec' && sr.state !== 'asking') { editOpen = true; }
    return false;
  }
  if (dist(x, y, REC.x, REC.y) < REC.r) recTap();
  else if (inR(BTN_MAIN, x, y)) { if (panel === 'beat') panel = null; else openBeat(); }   // Detergent = 비트메이커
  else if (inR(BTN_SUB, x, y)) { if (panel === 'rec') panel = null; else { panel = 'rec'; if (subMode === 'none') setRecTab('midi'); } }   // Midi = MIDI 롤 + 녹음 패널
  else if (inR(BTN_MIC, x, y)) toggle(3);                                                  // 라이브 마이크 on/off
  else if (WV.some(b => inR(b, x, y))) oscType = WV.find(b => inR(b, x, y)).t;
  else if (TG.some(b => inR(b, x, y))) toggle(TG.find(b => inR(b, x, y)).i);
  else if (dist(x, y, D.x, D.y) < D.r) pickFile('image/*', loadClothes);
  return false;
}




// 드럼 위에 투명한 '진짜' 파일 입력칸을 덮어 둠: 손가락이 직접 눌러서 열면 iOS가 흰 원(가짜 눌림 효과) 없이 사진 선택창을 띄움
let clothesIn = null;
function syncClothesInput() {
  if (!clothesIn) {
    const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*';
    i.style.cssText = 'position:fixed;opacity:0;z-index:5;border-radius:50%;cursor:pointer;margin:0;padding:0;border:0;font-size:200px;-webkit-tap-highlight-color:transparent;';
    i.onchange = () => { const f = i.files && i.files[0]; if (f) { toast('Loading ' + (f.name || 'file') + '…', 1500); loadClothes(f); } i.value = ''; };
    document.body.appendChild(i); clothesIn = i;
  }
  const show = page === 'mix' && !panel && !!D && D.r > 0, st = clothesIn.style;
  if (!show) { if (st.display !== 'none') st.display = 'none'; return; }
  const r = D.r * S, x = Math.round(D.x * S + OX - r), y = Math.round(D.y * S + OY - r), d = Math.round(r * 2);
  st.display = 'block'; st.left = x + 'px'; st.top = y + 'px'; st.width = d + 'px'; st.height = d + 'px';
}
function pickFile(accept, onPick) {                         // 탭 안에서 동기 호출해야 iOS 허용
  const i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.style.cssText = 'position:fixed;left:' + Math.round(mouseX || 0) + 'px;top:' + Math.round(mouseY || 0) + 'px;width:1px;height:1px;opacity:0;pointer-events:none;border:0;padding:0;';   // 화면 밖이 아니라 누른 자리에 1px로 둠 → iOS가 선택 메뉴를 띄울 때 엉뚱한 흰 원(미리보기)을 만들지 않게
  document.body.appendChild(i);                             // 화면(DOM)에 붙여 둬야 iOS가 선택 결과(change)를 안 잃어버림
  const done = () => setTimeout(() => { try { document.body.removeChild(i); } catch (e) {} }, 500);
  i.onchange = () => { const f = i.files && i.files[0]; if (f) { toast('Loading ' + (f.name || 'file') + '…', 1500); onPick(f); } done(); };
  i.addEventListener('cancel', done);
  i.click();
}
// ── 화면 중앙 알림(세탁기 이미지 위에 잠깐 떴다 사라짐)
let toastMsg = '', toastT = 0, toastD = 2200;
function toast(m, ms = 2200) { toastMsg = m; toastT = millis(); toastD = ms; }
function drawToast() {
  if (!toastMsg || millis() - toastT > toastD) return;
  const a = constrain(min((millis() - toastT) / 150, (toastD - (millis() - toastT)) / 400), 0, 1);
  push(); resetMatrix(); translate(OX, OY); scale(S);
  const cx = (SF.l + SF.r) / 2, cy = SF.t + (SF.b - SF.t) * 0.42, maxW = SF.r - SF.l - 56;
  const sub = ts(titleTS) / 2, big = 15;                          // 첫 줄 = 제목 크기, 둘째 줄부터 = 서브타이틀과 같은 크기
  const lines = [], szs = []; toastMsg.split('\n').forEach((par, pi) => {          // 폭에 맞춰 줄바꿈
    const sz = pi === 0 ? big : sub; textStyle(BOLD); textSize(sz);
    let cur = ''; par.split(' ').forEach(wd => { const t = cur ? cur + ' ' + wd : wd; if (textWidth(t) > maxW && cur) { lines.push(cur); szs.push(sz); cur = wd; } else cur = t; }); lines.push(cur); szs.push(sz);
  });
  const wd_ = lines.map((l, k) => { textSize(szs[k]); return textWidth(l); });
  const w = min(SF.r - SF.l - 16, max(...wd_) + 36), h = lines.length * 20 + 22;
  noStroke(); fill(0, 0, 0, 215 * a); rect(cx - w / 2, cy - h / 2, w, h, 14);
  stroke(255, 0, 174, 230 * a); strokeWeight(1.5); noFill(); rect(cx - w / 2, cy - h / 2, w, h, 14);
  noStroke(); fill(255, 255 * a); textAlign(CENTER, CENTER); lines.forEach((l, k) => { textSize(szs[k]); text(l, cx, cy - h / 2 + 21 + k * 20); }); pop();
}
if (typeof p5 !== 'undefined') p5.prototype.registerMethod('post', drawToast);

setAudioMode(false);   // 시작 시 재생 모드 → 무음 스위치가 켜져 있어도 소리가 나게

// ── 터치: p5는 손가락 드래그를 mouseDragged로 바꿔주지 않아서(탭만 브라우저가 마우스로 흉내냄) 노브·페이더·패드가 안 움직임 → 터치 이벤트를 마우스 핸들러로 직접 연결
function touchStarted() { mousePressed(); return false; }    // false = 브라우저 기본 동작(스크롤·확대·가짜 마우스 이벤트) 막기
function touchMoved() { mouseDragged(); return false; }
function touchEnded() { mouseReleased(); return false; }
function noTouchGestures() {                                // 화면이 밀리거나 확대되는 것 방지(iOS)
  try {
    const st = document.createElement('style');            // Safari가 터치할 때 입히는 회색 하이라이트 원 / 길게 누를 때 메뉴 제거
    st.textContent = '*{-webkit-tap-highlight-color:rgba(0,0,0,0)!important;-webkit-touch-callout:none!important;-webkit-user-select:none!important;user-select:none!important;outline:none!important}canvas{-webkit-tap-highlight-color:transparent;outline:none}input[type=file]{pointer-events:none}';
    document.head.appendChild(st);
    document.body.style.touchAction = 'none'; document.body.style.overscrollBehavior = 'none'; document.body.style.webkitUserSelect = 'none'; document.body.style.userSelect = 'none';
    ['gesturestart', 'gesturechange', 'gestureend'].forEach(t => document.addEventListener(t, e => e.preventDefault()));
  } catch (e) {}
}

