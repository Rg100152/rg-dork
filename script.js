/* ==========================================================================
   RG DORK — Cyber Intelligence (Complete Client-Side Logic)
   ========================================================================== */

const STORAGE_KEYS = {
  scans:  'rg_scans',
  dorks:  'rg_dorks',
  last:   'rg_last',
  theme:  'rg_theme',
  mode:   'rg_default_mode',
  apiKey: 'rg_api_key'
};

let currentMode = localStorage.getItem(STORAGE_KEYS.mode) || 'topic';
let stats = {
  scans: parseInt(localStorage.getItem(STORAGE_KEYS.scans) || '0', 10),
  dorks: parseInt(localStorage.getItem(STORAGE_KEYS.dorks) || '0', 10),
  last:  localStorage.getItem(STORAGE_KEYS.last) || '—'
};

const body             = document.body;
const navBtns          = document.querySelectorAll('.nav-btn');
const pages            = document.querySelectorAll('.page');
const modeBtns         = document.querySelectorAll('.tab-btn');
const searchInput      = document.getElementById('searchInput');
const scanBtn          = document.getElementById('scanBtn');
const loader           = document.getElementById('loader');
const resultView       = document.getElementById('resultView');
const resultsContainer = document.getElementById('resultsContainer');
const resultTitle      = document.getElementById('resultTitle');
const backBtn          = document.getElementById('backBtn');
const helperText       = document.getElementById('helperText');
const topicList        = document.getElementById('topicList');
const settingMode      = document.getElementById('settingMode');
const apiKeyInput      = document.getElementById('apiKeyInput');
const resetStatsBtn    = document.getElementById('resetStats');

/* ================= NAVIGATION ================= */
navBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const page = btn.dataset.page;
    navBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    pages.forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + page).classList.add('active');
  });
});

/* ================= MODE ================= */
function applyMode(mode, updateButtons = true) {
  currentMode = mode;
  if (updateButtons) {
    modeBtns.forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
  }
  if (searchInput) {
    searchInput.placeholder = mode === 'topic'
      ? 'e.g. admin login, config file'
      : 'e.g. example.com';
  }
}

modeBtns.forEach(btn => {
  btn.addEventListener('click', () => applyMode(btn.dataset.mode));
});

/* ================= INPUT ================= */
function processInput(raw, mode) {
  const v = raw.trim().toLowerCase();
  if (mode === 'domain') {
    return { mode, value: v.replace(/^https?:\/\//, '').split('/')[0] };
  }
  return { mode, value: v };
}

/* ================= TEMPLATE MATCH ================= */
function matchTemplates(input) {
  const all = DORK_LIBRARY.flatMap(cat =>
    cat.templates.map(t => ({ ...t, category: cat.category }))
  );

  if (input.mode === 'domain') {
    return all.map(t => ({ ...t, query: `site:${input.value} ${t.query}` }));
  }

  const kws = input.value.split(/\s+/).filter(Boolean);
  const matched = all.filter(t => {
    const hay = (t.desc + ' ' + t.query + ' ' + t.category).toLowerCase();
    return kws.some(k => hay.includes(k));
  });

  if (matched.length === 0) {
    const topic = input.value;
    return [
      { category:"Custom", desc:`Exposed files for "${topic}"`, query:`intitle:"${topic}" filetype:pdf OR filetype:doc` },
      { category:"Custom", desc:`Login pages for "${topic}"`, query:`inurl:"${topic}" intitle:login OR intitle:admin` },
      { category:"Custom", desc:`Index of "${topic}"`, query:`intitle:"index of" "${topic}"` },
      { category:"Custom", desc:`Secrets mentioning "${topic}"`, query:`"${topic}" intext:password OR intext:"api_key"` },
      { category:"Custom", desc:`Public mentions of "${topic}"`, query:`"${topic}" site:github.com OR site:pastebin.com` }
    ];
  }
  return matched;
}

/* ================= AI (OPTIONAL) ================= */
async function generateAIDorks(topic) {
  const apiKey = localStorage.getItem(STORAGE_KEYS.apiKey);
  if (!apiKey) return null;

  const prompt = `
You are an expert Cybersecurity & OSINT Google Dork Generator.
Generate 6 advanced Google Dork queries for the topic: "${topic}".
Use operators: site:, filetype:, inurl:, intitle:, intext:, OR.
Return ONLY valid JSON array: [{"category":"...","desc":"...","query":"..."}].
No markdown, no extra text.
`;

  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'llama3-8b-8192',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.4,
        max_tokens: 800
      })
    });
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content || '';
    const cleaned = text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(cleaned);
    return Array.isArray(parsed) ? parsed : null;
  } catch (e) {
    console.warn('AI API failed, using local templates.', e);
    return null;
  }
}

/* ================= RENDER ================= */
function buildSearchUrl(q) {
  return `https://www.google.com/search?q=${encodeURIComponent(q)}`;
}

function renderResults(results) {
  if (!results.length) {
    resultsContainer.innerHTML = `<div class="rg-card" style="padding:16px;color:#fff;">No dorks found.</div>`;
    return;
  }

  resultsContainer.innerHTML = results.map((item, i) => {
    const safeQ = item.query.replace(/"/g, '&quot;');
    return `
      <div class="dork-card" style="animation-delay:${i * 40}ms">
        <span class="card-tag">${item.category}</span>
        <div class="card-title">${item.desc}</div>
        <div class="card-query">${item.query}</div>
        <div class="card-actions">
          <a href="${buildSearchUrl(item.query)}" target="_blank" rel="noopener">🌐 Search</a>
          <button type="button" onclick="copyQuery(this)" data-q="${safeQ}">📋 Copy</button>
        </div>
      </div>
    `;
  }).join('');
}

function copyQuery(btn) {
  const q = btn.getAttribute('data-q');
  navigator.clipboard.writeText(q).then(() => {
    const old = btn.textContent;
    btn.textContent = '✓ Copied';
    setTimeout(() => btn.textContent = old, 1500);
  });
}

/* ================= SCAN ================= */
scanBtn.addEventListener('click', async () => {
  const raw = searchInput.value;
  if (!raw.trim()) {
    helperText.textContent = 'Please enter a topic or domain first.';
    searchInput.focus();
    return;
  }

  helperText.classList.add('hidden');
  resultView.classList.add('hidden');
  loader.classList.remove('hidden');

  const start = Date.now();
  let results = null;

  // AI first (if API key saved)
  const aiResults = await generateAIDorks(raw);
  if (aiResults && aiResults.length) {
    results = aiResults;
  } else {
    const input = processInput(raw, currentMode);
    results = matchTemplates(input);
  }

  const elapsed = Date.now() - start;
  const wait = Math.max(0, 600 - elapsed);
  setTimeout(() => {
    loader.classList.add('hidden');
    resultTitle.textContent = `Results for "${raw}" (${results.length})`;
    renderResults(results);
    resultView.classList.remove('hidden');

    // stats
    stats.scans++;
    stats.dorks += results.length;
    stats.last = raw;
    localStorage.setItem(STORAGE_KEYS.scans, stats.scans);
    localStorage.setItem(STORAGE_KEYS.dorks, stats.dorks);
    localStorage.setItem(STORAGE_KEYS.last, stats.last);
    updateStats();
  }, wait);
});

searchInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') scanBtn.click();
});

backBtn.addEventListener('click', () => {
  resultView.classList.add('hidden');
  helperText.classList.remove('hidden');
  helperText.innerHTML = 'Enter a topic or domain above and hit <b>Scan</b> to generate Google Dorks.';
});

/* ================= TOPICS PAGE ================= */
function renderTopicList() {
  if (!topicList) return;
  topicList.innerHTML = DORK_LIBRARY.map(cat => `
    <div class="topic-item" data-topic="${cat.category}">
      <h4>${cat.category}</h4>
      <p>${cat.templates.length} dork templates</p>
    </div>
  `).join('');

  topicList.querySelectorAll('.topic-item').forEach(item => {
    item.addEventListener('click', () => {
      // switch to dashboard
      navBtns.forEach(b => b.classList.remove('active'));
      document.querySelector('.nav-btn[data-page="dashboard"]').classList.add('active');
      pages.forEach(p => p.classList.remove('active'));
      document.getElementById('page-dashboard').classList.add('active');

      searchInput.value = item.dataset.topic;
      scanBtn.click();
    });
  });
}

/* ================= ANALYTICS ================= */
function updateStats() {
  const s = document.getElementById('statScans');
  const d = document.getElementById('statDorks');
  const c = document.getElementById('statCats');
  const l = document.getElementById('statLast');
  if (s) s.textContent = stats.scans;
  if (d) d.textContent = stats.dorks;
  if (c) c.textContent = DORK_LIBRARY.length;
  if (l) l.textContent = stats.last;
}

/* ================= SETTINGS ================= */
settingMode.addEventListener('change', e => {
  applyMode(e.target.value);
  localStorage.setItem(STORAGE_KEYS.mode, e.target.value);
});

apiKeyInput.addEventListener('change', () => {
  const val = apiKeyInput.value.trim();
  if (val) localStorage.setItem(STORAGE_KEYS.apiKey, val);
  else localStorage.removeItem(STORAGE_KEYS.apiKey);
});

document.querySelectorAll('.swatch').forEach(sw => {
  sw.addEventListener('click', () => {
    const theme = sw.dataset.theme;
    body.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  });
});

resetStatsBtn.addEventListener('click', () => {
  if (!confirm('Reset all analytics counters?')) return;
  stats = { scans: 0, dorks: 0, last: '—' };
  localStorage.removeItem(STORAGE_KEYS.scans);
  localStorage.removeItem(STORAGE_KEYS.dorks);
  localStorage.removeItem(STORAGE_KEYS.last);
  updateStats();
});

/* ================= INIT ================= */
(function init() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || 'cyan';
  body.setAttribute('data-theme', savedTheme);

  settingMode.value = currentMode;
  applyMode(currentMode, true);

  apiKeyInput.value = localStorage.getItem(STORAGE_KEYS.apiKey) || '';

  renderTopicList();
  updateStats();
})();