document.getElementById("year").textContent = new Date().getFullYear();
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{}|;:,.<>?";

// LISTA LOCAL --> FALLBACK
const FALLBACK_PASSWORDS = new Set([
  "password","123456","12345678","1234567890","qwerty","abc123","password1",
  "iloveyou","admin","welcome","monkey","dragon","master","sunshine","princess",
  "letmein","football","shadow","superman","michael","baseball","hockey",
  "123456789","password123","1234567","12345","123123","111111","000000",
  "qwerty123","1q2w3e4r","trustno1","batman","solo","matrix","pass","pass123",
  "test","test123","hello","hello123","login","login123","root","toor",
  "changeme","secret","default","admin123","administrator","pass1234","google",
  "apple","samsung","windows","linux","ubuntu","hunter2",
  "correcthorsebatterystaple","passw0rd","p@ssword","p@ssw0rd","qwertyuiop",
  "asdfghjkl","zxcvbnm","1111111","7777777","8675309","welcome1","summer",
  "winter","spring","autumn","chocolate","strawberry","computer","internet",
  "freedom","america","liverpool","arsenal","chelsea",
]);

let commonPasswords = FALLBACK_PASSWORDS;

async function loadCommonPasswords() {
  const url =
    "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Passwords/Common-Credentials/10k-most-common.txt";
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(res.status);
    const text = await res.text();
    const list = text
      .split("\n")
      .map((p) => p.trim().toLowerCase())
      .filter(Boolean);
    if (list.length > 0) {
      commonPasswords = new Set(list);
      console.log(
        `[PasswordGen] Lista remota cargada: ${commonPasswords.size} contraseñas`
      );
    }
  } catch (err) {
    console.warn(
      "[PasswordGen] No se pudo cargar la lista remota, usando fallback local.",
      err
    );
  }
}

loadCommonPasswords();

let currentPassword = "";

function getCharset() {
  let charset = "";
  if (document.getElementById("chk-upper").checked) charset += UPPER;
  if (document.getElementById("chk-lower").checked) charset += LOWER;
  if (document.getElementById("chk-numbers").checked) charset += NUMBERS;
  if (document.getElementById("chk-symbols").checked) charset += SYMBOLS;
  return charset;
}

function secureRandom(max) {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % max;
}

function calcEntropy(length, charsetSize) {
  if (!charsetSize || !length) return 0;
  return Math.round(length * Math.log2(charsetSize));
}

function entropyAnalysis(entropy) {
  if (entropy < 28) return { label: "Muy débil", color: "#f87171", pct: 8 };
  if (entropy < 36) return { label: "Débil", color: "#f87171", pct: 20 };
  if (entropy < 60) return { label: "Razonable", color: "#fbbf24", pct: 45 };
  if (entropy < 80) return { label: "Fuerte", color: "#4ade80", pct: 70 };
  if (entropy < 100) return { label: "Muy fuerte", color: "#4ade80", pct: 88 };
  return { label: "🔒 Extrema", color: "#4ade80", pct: 100 };
}

function detectCharsetSize(pwd) {
  let size = 0;
  if (/[A-Z]/.test(pwd)) size += 26;
  if (/[a-z]/.test(pwd)) size += 26;
  if (/[0-9]/.test(pwd)) size += 10;
  if (/[^A-Za-z0-9]/.test(pwd)) size += 32;
  return size;
}

function updateEntropyUI(entropy) {
  const { label, color, pct } = entropyAnalysis(entropy);
  document.getElementById("entropy-value").textContent = entropy + " bits";
  const bar = document.getElementById("entropy-bar");
  bar.style.width = pct + "%";
  bar.style.background = color;
  const lbl = document.getElementById("strength-label");
  lbl.textContent = label;
  lbl.style.color = color;
}

function isCommon(pwd) {
  return commonPasswords.has(pwd.toLowerCase());
}

function generate() {
  const charset = getCharset();
  if (!charset) {
    alert("Activa al menos un tipo de carácter.");
    return;
  }
  const length = parseInt(document.getElementById("length-slider").value);
  let pwd = "";
  const pools = [];
  if (document.getElementById("chk-upper").checked) pools.push(UPPER);
  if (document.getElementById("chk-lower").checked) pools.push(LOWER);
  if (document.getElementById("chk-numbers").checked) pools.push(NUMBERS);
  if (document.getElementById("chk-symbols").checked) pools.push(SYMBOLS);
  for (const pool of pools) pwd += pool[secureRandom(pool.length)];
  while (pwd.length < length) pwd += charset[secureRandom(charset.length)];
  const arr = pwd.split("");
  for (let i = arr.length - 1; i > 0; i--) {
    const j = secureRandom(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  currentPassword = arr.join("");
  const display = document.getElementById("password-display");
  display.textContent = currentPassword;
  display.classList.remove("empty");
  const entropy = calcEntropy(length, charset.length);
  updateEntropyUI(entropy);
  const warn = document.getElementById("common-warning");
  warn.style.display = isCommon(currentPassword) ? "block" : "none";
}

function copyPassword() {
  if (!currentPassword) return;
  navigator.clipboard.writeText(currentPassword).then(() => {
    const btn = document.getElementById("copy-btn");
    btn.textContent = "[ copiado ✓ ]";
    btn.classList.add("copied");
    setTimeout(() => {
      btn.textContent = "[ copiar ]";
      btn.classList.remove("copied");
    }, 1800);
  });
}

function onLengthChange(val) {
  document.getElementById("length-val").textContent = val;
}

["upper", "lower", "numbers", "symbols"].forEach((id) => {
  const chk = document.getElementById("chk-" + id);
  const lbl = document.getElementById("lbl-" + id);
  lbl.addEventListener("click", () => {
    setTimeout(() => {
      lbl.classList.toggle("active", chk.checked);
    }, 0);
  });
});

function onCheckInput() {
  document.getElementById("check-result").style.display = "none";
}

function analyzeExisting() {
  const pwd = document.getElementById("check-input").value;
  if (!pwd) return;
  const charsetSize = detectCharsetSize(pwd);
  const entropy = calcEntropy(pwd.length, charsetSize);
  const { label, color } = entropyAnalysis(entropy);
  document.getElementById("r-entropy").textContent = entropy + " bits";
  document.getElementById("r-entropy").className =
    "check-item-val " + (entropy >= 60 ? "ok" : entropy >= 36 ? "warn" : "bad");
  document.getElementById("r-strength").textContent = label;
  document.getElementById("r-strength").className =
    "check-item-val " + (entropy >= 60 ? "ok" : entropy >= 36 ? "warn" : "bad");
  const lenOk = pwd.length >= 12;
  document.getElementById("r-length").textContent = pwd.length + " caracteres";
  document.getElementById("r-length").className =
    "check-item-val " +
    (pwd.length >= 16 ? "ok" : pwd.length >= 12 ? "warn" : "bad");
  const common = isCommon(pwd);
  document.getElementById("r-common").textContent = common
    ? "SÍ — comprometida"
    : "No encontrada";
  document.getElementById("r-common").className =
    "check-item-val " + (common ? "bad" : "ok");
  const parts = [];
  if (/[A-Z]/.test(pwd)) parts.push('<span class="ok">mayúsculas ✓</span>');
  else parts.push('<span class="warn">sin mayúsculas</span>');
  if (/[a-z]/.test(pwd)) parts.push('<span class="ok">minúsculas ✓</span>');
  else parts.push('<span class="warn">sin minúsculas</span>');
  if (/[0-9]/.test(pwd)) parts.push('<span class="ok">números ✓</span>');
  else parts.push('<span class="warn">sin números</span>');
  if (/[^A-Za-z0-9]/.test(pwd))
    parts.push('<span class="ok">símbolos ✓</span>');
  else parts.push('<span class="warn">sin símbolos</span>');
  document.getElementById("r-composition").innerHTML = parts.join(" · ");
  document.getElementById("check-result").style.display = "block";
}

generate();
