// =====================================
// CONFIG
// =====================================
const UNSPLASH_KEY = '_XfKJaR2bkrcDMV1VjvRIlHX9V91NWf5O7HOMgMbeqk';
const UTM = 'utm_source=drawing_inspiration&utm_medium=referral';
const PER_PAGE = 30;
const CACHE_PREFIX = 'di-cache2:';
const CACHE_TTL = 6 * 60 * 60 * 1000;
const SEEN_KEY = 'di-seen-v1';
const SEEN_MAX = 2000;
const SAVED_KEY = 'di-saved-v1';
const DENSITY_KEY = 'di-density';
const PROVIDER_DEFAULT_KEY = 'di-provider-default';
const PROVIDER_DEFAULT_VERSION = 'groq-2';

const WIDE = matchMedia('(min-width: 900px)');
// Phones have no hover and a coarse pointer. Desktops and most tablets with a mouse do not.
const IS_PHONE = matchMedia('(hover: none) and (pointer: coarse)').matches;

const KATEX_CSS = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css';
const KATEX_JS = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js';
const EMOJI_RE = /[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}\u200d\ufe0f\u20e3]/gu;

const TOPICS = [
    'expressive hands', 'dramatic shadow portrait', 'botanical macro',
    'dynamic animal pose', 'black and white street', 'weathered textures'
];

const STARTERS = [
    { label: 'Sketch a leaf step by step', prompt: 'Give me step-by-step instructions for sketching a fallen leaf in pencil, starting with the basic shape.' },
    { label: 'Shade a sphere', prompt: 'Explain how to shade a sphere with pencil so it looks three-dimensional, step by step.' },
    { label: 'Draw hands', prompt: 'Give me a simple method for drawing realistic hands, with the common proportions to watch for.' },
    { label: 'Composition basics', prompt: 'What are the main composition rules for drawing a scene, and how do I apply them to a sketch?' },
    { label: 'One-point perspective', prompt: 'Explain one-point perspective with a simple step-by-step exercise to draw a street or room.' },
    { label: 'Warm-up exercises', prompt: 'Suggest a 15-minute drawing warm-up I can do daily to improve my line control.' },
    { label: 'Light and shadow', prompt: 'How do I identify the light source in a reference photo and map the values from light to shadow?' },
    { label: 'Draw from a photo', prompt: 'What is a good process for turning a reference photo into a finished pencil drawing?' },
    { label: 'Gesture drawing', prompt: 'How do I practise quick gesture drawing of a moving figure or animal?' },
    { label: 'Colour mixing', prompt: 'How do I mix realistic skin tones with watercolour or gouache?' }
];

const PAGE_TITLES = {
    home: 'Drawing Inspiration', changes: 'Changes & Updates', others: 'Other Resources', about: 'About Us'
};

const CHATS_KEY = 'nova-ai-chats-v2';
const SETTINGS_KEY = 'nova-ai-settings-v2';
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODELS_URL = 'https://api.groq.com/openai/v1/models';
const TITLE_TIMEOUT_MS = 12000;
const REASONING_LEVELS = ['low', 'medium', 'high'];

const STYLE_PROMPTS = {
    balanced: '',
    concise: 'Be concise and accurate. Keep answers short. Do not add information that was not asked for. State uncertainty directly.',
    detailed: 'Give thorough, well-structured answers. Use examples where they help.'
};

const DEFAULT_SETTINGS = {
    provider: 'groq', ollamaUrl: 'http://localhost:11434', ollamaModel: 'llama3.1:8b',
    groqKey: '', groqModel: 'openai/gpt-oss-120b', groqReasoning: 'medium',
    systemPrompt: '', style: 'balanced', temperature: 0.7, maxTokens: 0,
    useHistory: true, historyLimit: 10, sendOnEnter: true, speechRate: 1
};

const FIELD_IDS = {
    provider: 's-provider', ollamaUrl: 's-ollama-url', ollamaModel: 's-ollama-model',
    groqKey: 's-groq-key', groqModel: 's-groq-model', groqReasoning: 's-groq-reasoning',
    systemPrompt: 's-system', style: 's-style', temperature: 's-temp', maxTokens: 's-max-tokens',
    useHistory: 's-use-history', historyLimit: 's-history-limit', sendOnEnter: 's-send-enter', speechRate: 's-speech-rate'
};

const ICONS = {
    send: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 22V3M5.5 9.5L12 3L18.5 9.5" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    stop: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="14" height="14" rx="3"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>`,
    regenerate: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.6-6.3"/><path d="M21 4v5h-5"/></svg>`,
    speak: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>`,
    stopSpeak: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="5" width="14" height="14" rx="3"/></svg>`
};

const THINKING_HTML = `<div class="nova-orbit" aria-label="Thinking"><div class="nova-plane"><span></span><span></span><span></span></div></div><div class="reply-body"></div>`;
const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;

// Apply the phone class before anything renders so the layout is right from the first paint
document.documentElement.classList.toggle('is-phone', IS_PHONE);

// =====================================
// STATE
// =====================================
const $ = id => document.getElementById(id);

const dom = {
    form: $('chat-form'), input: $('user-input'), sendBtn: $('send-btn'), micBtn: $('mic-btn'),
    messages: $('messages'), welcome: $('welcome'), welcomeSub: $('welcome-sub'), starters: $('starters'),
    chatArea: $('chat-area'), historyList: $('history-list'), chatSearch: $('chat-search'),
    chatTitle: $('chat-title'), modelName: $('model-name'), exportChat: $('export-chat'),
    deleteChat: $('delete-chat'), editBanner: $('edit-banner'), cancelEdit: $('cancel-edit'),
    modal: $('settings-modal'), groqKey: $('s-groq-key'), toggleKey: $('s-toggle-key'),
    groqModel: $('s-groq-model'), reasoningField: $('reasoning-field'),
    temp: $('s-temp'), tempVal: $('s-temp-val'), rate: $('s-speech-rate'), rateVal: $('s-speech-val'),
    testStatus: $('s-test-status')
};

let settings = loadSettings();

// One-time switch of existing visitors to Groq as the default provider
if (localStorage.getItem(PROVIDER_DEFAULT_KEY) !== PROVIDER_DEFAULT_VERSION) {
    settings.provider = 'groq';
    localStorage.setItem(PROVIDER_DEFAULT_KEY, PROVIDER_DEFAULT_VERSION);
    writeStore(SETTINGS_KEY, settings);
}

let chats = loadChats();
let activeChatId = chats.length ? chats[0].id : null;
let editingIndex = null;
let controller = null;
let recognition = null;
let listening = false;
let baseText = '';
let speakingButton = null;
let voicePick = null;
let searchQuery = '';
let currentStarters = [];
let density = localStorage.getItem(DENSITY_KEY) === 'large' ? 'large' : 'small';
let katexState = 'idle'; // idle | loading | ready | failed

const seen = new Set(readJSON(SEEN_KEY, []));
const feed = { queue: [] };
const gal = { mode: 'feed', term: '', page: 0, photos: [], exhausted: false, busy: false, error: '', ctrl: null, gen: 0 };
let viewerIndex = -1;

// =====================================
// HELPERS AND STORAGE
// =====================================
function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
}

function link(href, text) {
    const a = el('a', null, text);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
}

function clamp(v, min, max, fallback) {
    return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
}

function createId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function readJSON(key, fallback) {
    try {
        const v = JSON.parse(localStorage.getItem(key));
        return v ?? fallback;
    } catch (e) {
        return fallback;
    }
}

function writeStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { console.error(e); }
}

function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

const pick = list => list[Math.floor(Math.random() * list.length)];
const isBusy = () => dom.form.dataset.busy === 'true';
const supportsReasoning = model => String(model).startsWith('openai/gpt-oss');

function loadSettings() {
    return { ...DEFAULT_SETTINGS, ...readJSON(SETTINGS_KEY, {}) };
}

function loadChats() {
    return readJSON(CHATS_KEY, [])
        .filter(c => c && Array.isArray(c.messages) && c.messages.length)
        .map(c => ({
            ...c,
            generatingTitle: false,
            messages: c.messages.filter(m => m && (m.role === 'user' || m.role === 'assistant'))
        }));
}

function saveChats() { writeStore(CHATS_KEY, chats); }

function getActiveChat() {
    return chats.find(c => c.id === activeChatId) || null;
}

function createChat() {
    const chat = { id: createId(), title: 'New chat', messages: [], generatingTitle: false, createdAt: Date.now() };
    chats.unshift(chat);
    activeChatId = chat.id;
    return chat;
}

// =====================================
// PHOTO CACHE, SEEN, AND SAVED
// =====================================
function readCache(key) {
    const c = readJSON(key, null);
    return c && Date.now() - c.t < CACHE_TTL ? c.v : null;
}

function writeCache(key, value) {
    try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), v: value })); } catch (e) { /* storage full */ }
}

function purgeOldCache() {
    Object.keys(localStorage)
        .filter(k => k.startsWith('di-cache'))
        .forEach(k => {
            const c = readJSON(k, null);
            if (!c || Date.now() - c.t >= CACHE_TTL) localStorage.removeItem(k);
        });
}

function markSeen(ids) {
    ids.forEach(id => seen.add(id));
    const arr = [...seen].slice(-SEEN_MAX);
    seen.clear();
    arr.forEach(id => seen.add(id));
    writeStore(SEEN_KEY, arr);
}

const loadSaved = () => readJSON(SAVED_KEY, []);
const isSaved = id => loadSaved().some(p => p.id === id);

function toggleSaved(p) {
    const list = loadSaved();
    const i = list.findIndex(x => x.id === p.id);
    if (i >= 0) list.splice(i, 1);
    else list.unshift(p);
    writeStore(SAVED_KEY, list);

    if (gal.mode === 'saved') gal.photos = loadSaved();
    renderGrid();

    if (!$('viewer').hidden) {
        if (!gal.photos.length) return closeViewer();
        viewerIndex = Math.min(viewerIndex, gal.photos.length - 1);
        showViewerPhoto();
    }
}

// Tries each image source in turn; calls onFail if all of them fail
function loadImage(img, sources, onFail) {
    let i = 0;
    img.onerror = () => {
        i++;
        if (i < sources.length) {
            img.src = sources[i];
        } else {
            img.onerror = null;
            if (onFail) onFail();
        }
    };
    img.src = sources[0];
}

// =====================================
// UNSPLASH SEARCH AND FEED
// =====================================
function buildQuery(term) {
    const t = term.trim();
    if (!t) return 'drawing sketch';
    return /\b(sketch|drawing|draw|line art|illustration|pencil|charcoal|ink)\b/i.test(t) ? t : `${t} drawing sketch`;
}

function slimPhoto(p) {
    return {
        id: p.id,
        alt: p.alt_description || '',
        small: p.urls.small,
        full: p.urls.regular,
        raw: p.urls.full || p.urls.regular,
        name: p.user.name,
        profile: p.user.links.html
    };
}

function unsplashError(status) {
    if (status === 401 || status === 403) return 'Unsplash rejected the access key. Check UNSPLASH_KEY in the code.';
    if (status === 429) return 'Too many requests right now. Wait a while and try again.';
    return `Couldn't load photos (error ${status}). Try again.`;
}

async function getPhotos(term, page, signal) {
    const q = buildQuery(term);
    const key = `${CACHE_PREFIX}${q}|${page}`;
    const hit = readCache(key);
    if (hit) return hit;

    const url = `https://api.unsplash.com/search/photos?client_id=${UNSPLASH_KEY}` +
        `&query=${encodeURIComponent(q)}&page=${page}&per_page=${PER_PAGE}&content_filter=high`;

    const res = await fetch(url, { signal });
    if (!res.ok) throw new Error(unsplashError(res.status));

    const data = await res.json();
    const out = { results: (data.results || []).map(slimPhoto), totalPages: data.total_pages || 0 };
    writeCache(key, out);
    return out;
}

function nextFeedItem() {
    if (!feed.queue.length) {
        feed.queue = shuffle(TOPICS).map(term => ({ term, page: 1 + Math.floor(Math.random() * 5) }));
    }
    return feed.queue.shift();
}

function resetGallery(term) {
    gal.ctrl?.abort();
    gal.gen++;
    Object.assign(gal, { mode: term ? 'search' : 'feed', term, page: 0, photos: [], exhausted: false, busy: false, error: '' });
    feed.queue = [];
    $('search-input').value = term;
    renderGrid();
    loadMore();
}

function showSaved() {
    gal.ctrl?.abort();
    gal.gen++;
    Object.assign(gal, { mode: 'saved', term: '', page: 0, photos: loadSaved(), exhausted: true, busy: false, error: '' });
    $('search-input').value = '';
    renderGrid();
}

async function loadMore() {
    if (gal.busy || gal.exhausted) return;

    gal.busy = true;
    gal.error = '';
    const gen = gal.gen;
    const ctrl = new AbortController();
    gal.ctrl = ctrl;
    renderGrid();

    try {
        let added = 0;
        let attempts = 0;

        while (added === 0 && attempts < 3 && !gal.exhausted) {
            attempts++;

            let item;
            if (gal.mode === 'search') {
                gal.page++;
                item = { term: gal.term, page: gal.page };
            } else {
                item = nextFeedItem();
            }

            const { results, totalPages } = await getPhotos(item.term, item.page, ctrl.signal);
            if (gen !== gal.gen) return;

            if (gal.mode === 'search' && (!results.length || gal.page >= totalPages)) gal.exhausted = true;

            const fresh = results.filter(p =>
                !gal.photos.some(q => q.id === p.id) && (gal.mode === 'search' || !seen.has(p.id))
            );

            gal.photos.push(...fresh);
            markSeen(fresh.map(p => p.id));
            added += fresh.length;
        }
    } catch (err) {
        if (err.name === 'AbortError' || gen !== gal.gen) return;
        gal.error = err instanceof TypeError ? "Couldn't reach Unsplash. Check your connection." : err.message;
    } finally {
        if (gen === gal.gen) {
            gal.busy = false;
            renderGrid();
        }
    }
}

function setStatus(msg, isError) {
    const s = $('status');
    s.textContent = msg;
    s.className = 'page-status' + (isError ? ' error' : '');
}

function updateStatus() {
    const n = gal.photos.length;

    if (gal.mode === 'saved') {
        return setStatus(n ? `${n} saved photo${n > 1 ? 's' : ''}` : 'No saved photos yet. Tap ☆ on a photo to save it.');
    }
    if (gal.error) return setStatus(gal.error, true);
    if (gal.busy) {
        if (!n) return setStatus(gal.mode === 'search' ? `Searching for “${gal.term}”…` : 'Finding references…');
        return setStatus('Loading more…');
    }
    if (!n) {
        return setStatus(gal.mode === 'search'
            ? `No photos found for “${gal.term}”. Try another word.`
            : 'Nothing found right now. Try Load more.');
    }

    const where = gal.mode === 'search' ? ` for “${gal.term}”` : '';
    const end = gal.exhausted ? ' · end of results' : '';
    setStatus(`${n} photos${where}${end}`);
}

function renderChips() {
    const box = $('chips');
    box.innerHTML = '';

    const chip = (label, on, onClick) => {
        const b = el('button', 'chip' + (on ? ' on' : ''), label);
        b.type = 'button';
        b.addEventListener('click', onClick);
        box.append(b);
    };

    chip('Mix', gal.mode === 'feed', () => resetGallery(''));
    chip('✦ Surprise me', false, () => resetGallery(pick(TOPICS)));
    chip(`★ Saved (${loadSaved().length})`, gal.mode === 'saved', showSaved);
    TOPICS.forEach(t => chip(t, gal.mode === 'search' && gal.term === t, () => resetGallery(t)));
}

function creditBar(p) {
    const c = el('figcaption', 'credit');
    c.append('Photo by ', link(`${p.profile}?${UTM}`, p.name), ' on ', link(`https://unsplash.com/?${UTM}`, 'Unsplash'));
    return c;
}

function renderGrid() {
    const grid = $('grid');
    grid.dataset.size = density;
    grid.innerHTML = '';

    if (gal.busy && !gal.photos.length) {
        for (let i = 0; i < 12; i++) grid.append(el('div', 'skel'));
    }

    gal.photos.forEach((p, i) => {
        const tile = el('figure', 'tile');

        const open = el('button', 'tile-open');
        open.type = 'button';
        open.setAttribute('aria-label', `Open photo by ${p.name}`);

        const img = el('img');
        img.alt = p.alt || `Reference photo by ${p.name}`;
        img.loading = 'lazy';
        loadImage(img, [p.small, p.full], () => {
            tile.classList.add('broken');
            open.textContent = 'Photo unavailable';
        });
        open.append(img);
        open.addEventListener('click', () => openViewer(i));

        const star = el('button', 'star', isSaved(p.id) ? '★' : '☆');
        star.type = 'button';
        star.title = 'Save';
        star.setAttribute('aria-label', 'Save photo');
        star.addEventListener('click', e => {
            e.stopPropagation();
            toggleSaved(p);
        });

        tile.append(open, star, creditBar(p));
        grid.append(tile);
    });

    $('more-btn').hidden = gal.exhausted || gal.mode === 'saved';
    $('more-btn').disabled = gal.busy;
    $('density').textContent = density === 'large' ? 'Grid: large' : 'Grid: small';
    renderChips();
    updateStatus();
}

// =====================================
// VIEWER
// =====================================
function openViewer(i) {
    viewerIndex = i;
    $('viewer').hidden = false;
    showViewerPhoto();
    $('viewer-close').focus();
}

function showViewerPhoto() {
    const p = gal.photos[viewerIndex];
    if (!p) return;

    const img = $('viewer-img');
    img.alt = p.alt || `Photo by ${p.name}`;
    loadImage(img, [p.full, p.small, p.raw], () => {
        img.removeAttribute('src');
        img.alt = "This photo couldn't load.";
    });

    const credit = $('viewer-credit');
    credit.textContent = '';
    credit.append('Photo by ', link(`${p.profile}?${UTM}`, p.name), ' on ', link(`https://unsplash.com/?${UTM}`, 'Unsplash'));
    credit.append(' · ', link(p.raw, 'Full size'));

    $('viewer-save').textContent = isSaved(p.id) ? '★ Saved' : '☆ Save';
    $('viewer-prev').disabled = viewerIndex === 0;
    $('viewer-next').disabled = viewerIndex >= gal.photos.length - 1;
}

function closeViewer() {
    $('viewer').hidden = true;
    $('viewer-img').onerror = null;
    $('viewer-img').removeAttribute('src');
}

function stepViewer(delta) {
    const next = viewerIndex + delta;
    if (next >= 0 && next < gal.photos.length) {
        viewerIndex = next;
        showViewerPhoto();
    }
}

// =====================================
// MARKDOWN, MATH AND VIDEO FORMATTER
// =====================================
const IMAGE_LINE = /^!\[([^\]]*)\]\((https?:\/\/[^\s)"]+)\)$/;
const BARE_URL_LINE = /^https:\/\/\S+$/;
const TABLE_SEPARATOR = /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?$/;
// $$display$$ or $inline$; a closing $ followed by a digit is not maths, so prices are safe
const MATH_RE = /\$\$([\s\S]+?)\$\$|\$([^\s$][^$\n]*?)\$(?!\d)/g;
// LaTeX display environments, treated as a single display block
const MATH_ENV_RE = /\\begin\{(equation\*?|align\*?|aligned|gather\*?|multline\*?|displaymath)\}([\s\S]+?)\\end\{\1\}/g;

const YOUTUBE_RE = /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/;
const VIMEO_RE = /vimeo\.com\/(?:video\/)?(\d+)/;
const VIDEO_FILE_RE = /\.(mp4|webm|ogg|mov)(\?\S*)?$/i;

function escapeText(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function attr(s) {
    return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function imageFigure(alt, url) {
    const label = alt.trim() || 'Image';
    return `<figure class="reply-figure"><img class="reply-img" src="${attr(url)}" alt="${attr(label)}" loading="lazy" referrerpolicy="no-referrer"><figcaption>${escapeText(label)} <span class="img-tag">external link</span></figcaption></figure>`;
}

// Returns embedded player HTML for YouTube, Vimeo or a direct video file, otherwise null
function videoEmbed(rawUrl, label = '') {
    const url = rawUrl.trim();
    if (!/^https:\/\//i.test(url)) return null;

    const title = label.trim() || 'Video';
    const caption = label.trim() ? escapeText(label.trim()) : '';

    const frame = (src, openUrl, openLabel = 'Open video') => {
        const open = openUrl
            ? ` <a class="video-open" href="${attr(openUrl)}" target="_blank" rel="noopener noreferrer">${escapeText(openLabel)}</a>`
            : '';
        const cap = caption || open ? `<figcaption>${caption}${open}</figcaption>` : '';
        return `<figure class="video-figure"><div class="video-embed"><iframe src="${attr(src)}" title="${attr(title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>${cap}</figure>`;
    };

    const hasHttpOrigin = /^https?:$/.test(location.protocol) && location.origin && location.origin !== 'null';
    const originParam = hasHttpOrigin ? `&origin=${encodeURIComponent(location.origin)}` : '';

    let m = url.match(YOUTUBE_RE);
    if (m) {
        const id = m[1];
        return frame(
            `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1${originParam}`,
            `https://www.youtube.com/watch?v=${id}`,
            'Watch on YouTube'
        );
    }

    m = url.match(VIMEO_RE);
    if (m) return frame(`https://player.vimeo.com/video/${m[1]}`, url, 'Watch on Vimeo');

    if (VIDEO_FILE_RE.test(url)) {
        const cap = caption ? `<figcaption>${caption}</figcaption>` : '';
        return `<figure class="video-figure"><div class="video-embed"><video controls preload="metadata" playsinline src="${attr(url)}"></video></div>${cap}</figure>`;
    }
    return null;
}

// Loads KaTeX on first use, then re-renders the open chat once so the maths appears
function loadKatex() {
    if (katexState !== 'idle') return;
    katexState = 'loading';

    const css = el('link');
    css.rel = 'stylesheet';
    css.href = KATEX_CSS;
    document.head.append(css);

    const js = el('script');
    js.src = KATEX_JS;
    js.onload = () => {
        katexState = 'ready';
        if (!isBusy() && !$('chat').hidden) renderMessages();
    };
    js.onerror = () => { katexState = 'failed'; };
    document.head.append(js);
}

function renderMath(expr, display) {
    if (window.katex) {
        try {
            return window.katex.renderToString(expr, {
                throwOnError: false,
                displayMode: display,
                strict: 'ignore',
                trust: false
            });
        } catch (e) { /* fall through to plain text */ }
    } else if (katexState === 'idle') {
        loadKatex();
    }
    return escapeText(display ? `$$${expr}$$` : `$${expr}$`);
}

// Converts \( \) and \[ \] to $ and $$, wraps LaTeX environments as display maths,
// and joins multi-line display maths onto one line. Code blocks are left untouched.
function normaliseMath(text) {
    return text.split(/(```[\s\S]*?```)/).map((part, i) => {
        if (i % 2 === 1) return part;
        return part
            .replace(MATH_ENV_RE, (_, env, m) => `$$\\begin{${env}}${m.replace(/\s*\n\s*/g, ' ').trim()}\\end{${env}}$$`)
            .replace(/\\\[([\s\S]+?)\\\]/g, (_, m) => `$$${m.replace(/\s*\n\s*/g, ' ').trim()}$$`)
            .replace(/\\\(([\s\S]+?)\\\)/g, (_, m) => `$${m.replace(/\s*\n\s*/g, ' ').trim()}$`)
            .replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => `$$${m.replace(/\s*\n\s*/g, ' ').trim()}$$`);
    }).join('');
}

function inlineMarkdown(text) {
    const stash = [];
    const hold = html => {
        stash.push(html);
        return `\u0000${stash.length - 1}\u0000`;
    };

    // Code first, so $ signs inside code are never treated as maths
    let out = text.replace(/`([^`]+)`/g, (_, code) => hold(`<code>${escapeText(code)}</code>`));

    // Maths is rendered from the raw text, then protected from further formatting
    out = out.replace(MATH_RE, (_, display, inline) =>
        hold(renderMath((display ?? inline).trim(), display !== undefined))
    );

    out = escapeText(out);
    out = out.replace(/!\[([^\]]*)\]\((https?:\/\/[^\s)"]+)\)/g, (_, alt, url) => hold(imageFigure(alt, url)));
    out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)"]+)\)/g, (_, label, url) =>
        hold(`<a href="${attr(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`));

    out = out
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/__([^_]+)__/g, '<strong>$1</strong>')
        .replace(/~~([^~]+)~~/g, '<del>$1</del>')
        .replace(/(^|[^*\w])\*([^*\s](?:[^*]*[^*\s])?)\*(?!\*)/g, '$1<em>$2</em>')
        .replace(/(^|[^_\w])_([^_\s](?:[^_\s]*[^_\s])?)_(?![_\w])/g, '$1<em>$2</em>');

    return out.replace(/\u0000(\d+)\u0000/g, (_, i) => stash[Number(i)]);
}

function splitRow(line) {
    let row = line.trim();
    if (row.startsWith('|')) row = row.slice(1);
    if (row.endsWith('|')) row = row.slice(0, -1);
    return row.split('|').map(cell => cell.trim());
}

function alignOf(cell) {
    const left = cell.startsWith(':');
    const right = cell.endsWith(':');
    if (left && right) return 'center';
    if (right) return 'right';
    if (left) return 'left';
    return '';
}

function renderTable(headerLine, separatorLine, bodyLines) {
    const aligns = splitRow(separatorLine).map(alignOf);
    const cell = (tag, text, i) => {
        const align = aligns[i] ? ` style="text-align:${aligns[i]}"` : '';
        return `<${tag}${align}>${inlineMarkdown(text)}</${tag}>`;
    };
    const head = `<tr>${splitRow(headerLine).map((c, i) => cell('th', c, i)).join('')}</tr>`;
    const rows = bodyLines.map(line => `<tr>${splitRow(line).map((c, i) => cell('td', c, i)).join('')}</tr>`).join('');
    return `<div class="table-wrap"><table><thead>${head}</thead><tbody>${rows}</tbody></table></div>`;
}

function codeBlock(code, lang) {
    const safeLang = lang.replace(/[^\w+#.-]/g, '');
    const label = safeLang ? `<div class="code-lang">${safeLang}</div>` : '';
    const cls = safeLang ? ` class="language-${safeLang}"` : '';
    return `<div class="code-block">${label}<pre><code${cls}>${escapeText(code)}</code></pre></div>`;
}

function isBlockStart(t) {
    return /^```/.test(t) || /^#{1,6}\s/.test(t) || /^>/.test(t) || /^[-*•+]\s+/.test(t) ||
        /^\d+[.)]\s+/.test(t) || /^([-*_])(\s*\1){2,}$/.test(t) || IMAGE_LINE.test(t) ||
        /^\$\$.+\$\$$/.test(t) || t.includes('|');
}

function formatReply(raw) {
    const lines = normaliseMath(raw.replace(/\r/g, '')).split('\n');
    let html = '';
    let i = 0;

    while (i < lines.length) {
        const line = lines[i].trim();

        // Fenced code block
        const fence = line.match(/^```\s*([\w+#.-]*)/);
        if (fence) {
            const body = [];
            i++;
            while (i < lines.length && !lines[i].trim().startsWith('```')) {
                body.push(lines[i]);
                i++;
            }
            i++;
            html += codeBlock(body.join('\n'), fence[1]);
            continue;
        }

        if (!line) { i++; continue; }

        // Image or video written as ![caption](url)
        const img = line.match(IMAGE_LINE);
        if (img) {
            const video = videoEmbed(img[2], img[1]);
            const figure = video || imageFigure(img[1], img[2]);
            i++;
            const desc = [];
            while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i].trim())) {
                desc.push(lines[i].trim());
                i++;
            }
            const descHtml = desc.map(d => `<p>${inlineMarkdown(d)}</p>`).join('');
            html += video ? figure : `<div class="img-row">${figure}${descHtml ? `<div class="img-desc">${descHtml}</div>` : ''}</div>`;
            continue;
        }

        // A bare video link on its own line plays inline
        if (BARE_URL_LINE.test(line)) {
            const video = videoEmbed(line);
            if (video) {
                html += video;
                i++;
                continue;
            }
        }

        // Table: header row, separator row, then body rows
        if (line.includes('|') && i + 1 < lines.length && lines[i + 1].includes('|') && TABLE_SEPARATOR.test(lines[i + 1].trim())) {
            const separator = lines[i + 1].trim();
            const body = [];
            i += 2;
            while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
                body.push(lines[i].trim());
                i++;
            }
            html += renderTable(line, separator, body);
            continue;
        }

        if (/^([-*_])(\s*\1){2,}$/.test(line)) {
            html += '<hr>';
            i++;
            continue;
        }

        const heading = line.match(/^(#{1,6})\s+(.*)$/);
        if (heading) {
            const level = heading[1].length;
            const tag = level <= 1 ? 'h2' : level === 2 ? 'h3' : 'h4';
            html += `<${tag}>${inlineMarkdown(heading[2])}</${tag}>`;
            i++;
            continue;
        }

        // A display equation on its own line gets its own block
        if (/^\$\$.+\$\$$/.test(line)) {
            html += `<div class="math-block">${inlineMarkdown(line)}</div>`;
            i++;
            continue;
        }

        if (line.startsWith('>')) {
            const quoted = [];
            while (i < lines.length && lines[i].trim().startsWith('>')) {
                quoted.push(lines[i].trim().replace(/^>\s?/, ''));
                i++;
            }
            html += `<blockquote>${quoted.map(q => inlineMarkdown(q)).join('<br>')}</blockquote>`;
            continue;
        }

        const ulStart = line.match(/^[-*•+]\s+(.*)$/);
        const olStart = line.match(/^(\d+)[.)]\s+(.*)$/);
        if (ulStart || olStart) {
            const ordered = Boolean(olStart);
            const tag = ordered ? 'ol' : 'ul';
            const first = ordered ? Number(olStart[1]) : 1;
            const start = ordered && first !== 1 ? ` start="${first}"` : '';
            const items = [];
            while (i < lines.length) {
                const t = lines[i].trim();
                const m = ordered ? t.match(/^\d+[.)]\s+(.*)$/) : t.match(/^[-*•+]\s+(.*)$/);
                if (!m) break;
                items.push(`<li>${inlineMarkdown(m[1])}</li>`);
                i++;
            }
            html += `<${tag}${start}>${items.join('')}</${tag}>`;
            continue;
        }

        html += `<p>${inlineMarkdown(line)}</p>`;
        i++;
    }

    return html;
}

// =====================================
// SIDEBARS AND VIEWS
// =====================================
function setSide(id, open) {
    const side = $(id);
    if (!side) return;

    const shouldOpen = WIDE.matches ? true : Boolean(open);
    side.classList.toggle('collapsed', !shouldOpen);
    side.setAttribute('aria-hidden', String(!shouldOpen));
    if ('inert' in side) side.inert = !WIDE.matches && !shouldOpen;

    const opener = document.querySelector(`[data-open="${id}"]`);
    if (opener) opener.hidden = shouldOpen;
    updateScrim();
}

function updateScrim() {
    const scrim = $('scrim');
    if (!scrim) return;

    const anyOpen = [...document.querySelectorAll('.sidebar')]
        .some(s => !s.classList.contains('collapsed') && !s.closest('[hidden]'));
    scrim.hidden = WIDE.matches || !anyOpen;
}

function applySidebars() {
    setSide('g-side', WIDE.matches);
    setSide('c-side', WIDE.matches);
}

function showView(view) {
    $('gallery').hidden = view !== 'gallery';
    $('chat').hidden = view !== 'chat';
    if (view === 'chat') {
        renderMessages();
        renderHistory();
    }
    applySidebars();
}

function showPage(id) {
    document.querySelectorAll('.page').forEach(p => { p.hidden = p.id !== 'page-' + id; });
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.page === id));
    $('g-title').textContent = PAGE_TITLES[id] || 'Drawing Inspiration';
}

function buildNav() {
    const items = [
        { id: 'home', label: '🏠 Home' },
        { id: 'ai', label: '🤖 AI Assistant' },
        { id: 'changes', label: '🛠 Changes' },
        { id: 'others', label: '🔗 Others' },
        { id: 'about', label: 'ℹ️ About' }
    ];

    items.forEach(item => {
        const b = el('button', 'nav-item', item.label);
        b.type = 'button';
        b.dataset.page = item.id;
        b.addEventListener('click', () => {
            if (item.id === 'ai') return showView('chat');
            showPage(item.id);
            setSide('g-side', WIDE.matches);
        });
        $('nav').append(b);
    });
}

// =====================================
// CHAT RENDERING
// =====================================
function setPageTitle() {
    const chat = getActiveChat();
    dom.chatTitle.textContent = chat ? chat.title : 'New chat';
}

function isNearBottom() {
    return dom.chatArea.scrollHeight - dom.chatArea.scrollTop - dom.chatArea.clientHeight < 120;
}

function scrollToBottom(force = false) {
    if (force || isNearBottom()) dom.chatArea.scrollTop = dom.chatArea.scrollHeight;
}

function autoResize() {
    dom.input.style.height = 'auto';
    dom.input.style.height = dom.input.scrollHeight + 'px';
}

function pickStarters() {
    currentStarters = shuffle(STARTERS).slice(0, 5);
}

function renderStarters() {
    dom.starters.innerHTML = '';
    currentStarters.forEach(s => {
        const b = el('button', 'chip', s.label);
        b.type = 'button';
        b.addEventListener('click', () => handleSubmit(s.prompt));
        dom.starters.append(b);
    });
}

function setBusy(busy) {
    dom.form.dataset.busy = String(busy);
    dom.input.disabled = busy;
    dom.micBtn.disabled = busy || !SpeechRecognitionAPI;
    dom.sendBtn.innerHTML = busy ? ICONS.stop : ICONS.send;
    dom.sendBtn.classList.toggle('stop', busy);
    dom.sendBtn.setAttribute('aria-label', busy ? 'Stop generating' : 'Send message');
    if (busy) stopListening(true);
    else dom.input.focus();
}

function actionButton(label, icon, onClick) {
    const b = el('button', 'message-action-btn');
    b.type = 'button';
    b.title = label;
    b.dataset.label = label;
    b.setAttribute('aria-label', label);
    b.innerHTML = ICONS[icon];
    b.addEventListener('click', () => onClick(b));
    return b;
}

async function copyText(text, btn) {
    try {
        await navigator.clipboard.writeText(text);
        btn.classList.add('success');
        btn.title = 'Copied!';
        setTimeout(() => {
            btn.classList.remove('success');
            btn.title = btn.dataset.label;
        }, 1500);
    } catch (e) {
        btn.title = 'Copy failed';
    }
}

function userTurn(message, index) {
    const turn = el('div', 'user-turn');
    const bar = el('div', 'message-actions user-actions');
    bar.append(actionButton('Copy message', 'copy', b => copyText(message.content, b)));
    bar.append(actionButton('Edit message', 'edit', () => startEdit(index)));
    turn.append(el('div', 'message user', message.content), bar);
    return turn;
}

function assistantTurn(message, index, list) {
    const wrap = el('div', 'message ai');
    wrap.innerHTML = THINKING_HTML;
    const body = wrap.querySelector('.reply-body');

    if (message.error) {
        wrap.classList.add('error');
        body.textContent = message.content;
    } else if (message.content) {
        body.innerHTML = formatReply(message.content);
    } else {
        wrap.classList.add('pending');
    }

    const streaming = isBusy() && index === list.length - 1;
    if (!streaming && (message.content || message.error)) addMessageActions(wrap, message, index);
    return wrap;
}

function addMessageActions(wrap, message, index) {
    const bar = el('div', 'message-actions');
    bar.append(actionButton('Copy response', 'copy', b => copyText(message.content, b)));
    bar.append(actionButton('Try again', 'regenerate', () => regenerate(index)));
    if (!message.error) {
        bar.append(actionButton('Read aloud', 'speak', b => readAloud(message.content, b)));
    }
    wrap.append(bar);

    wrap.querySelectorAll('.reply-body pre').forEach(pre => {
        const code = pre.querySelector('code');
        const cb = actionButton('Copy code', 'copy', b => copyText((code || pre).textContent, b));
        cb.classList.add('code-copy');
        pre.append(cb);
    });
}

function paintReply(wrap, text) {
    const body = wrap.querySelector('.reply-body');
    const stick = isNearBottom();
    body.innerHTML = formatReply(text);
    if (stick) scrollToBottom(true);
}

function updateHeader() {
    const isGroq = settings.provider === 'groq';
    dom.modelName.textContent = isGroq ? `Groq · ${settings.groqModel}` : `Ollama · ${settings.ollamaModel}`;
    dom.welcomeSub.textContent = isGroq && !settings.groqKey
        ? 'Add your Groq API key in Settings to start chatting.'
        : 'Ready when you are!';
    const chat = getActiveChat();
    dom.exportChat.disabled = !chat;
    dom.deleteChat.disabled = !chat;
    setPageTitle();
}

function renderMessages() {
    const chat = getActiveChat();
    const list = chat ? chat.messages : [];
    dom.messages.innerHTML = '';
    dom.welcome.hidden = list.length > 0;
    if (!list.length) renderStarters();
    list.forEach((m, i) => dom.messages.append(m.role === 'user' ? userTurn(m, i) : assistantTurn(m, i, list)));
    updateHeader();
    scrollToBottom(true);
}

function renderHistory() {
    dom.historyList.innerHTML = '';
    const q = searchQuery.trim().toLowerCase();
    const visible = chats.filter(c =>
        !q || c.title.toLowerCase().includes(q) || c.messages.some(m => m.content.toLowerCase().includes(q))
    );

    if (!visible.length) {
        dom.historyList.append(el('p', 'history-empty', q ? 'No matching chats' : 'No chats yet'));
        return;
    }

    visible.forEach(chat => {
        const row = el('div', 'history-item' + (chat.id === activeChatId ? ' active' : ''));

        const title = el('button', 'history-title', chat.title || 'New chat');
        title.type = 'button';
        title.addEventListener('click', () => openChat(chat.id));
        row.append(title);

        if (chat.generatingTitle) {
            const dots = el('span', 'history-thinking');
            dots.innerHTML = '<i></i><i></i><i></i>';
            row.append(dots);
        }

        const del = el('button', 'history-delete', '✕');
        del.type = 'button';
        del.title = 'Delete chat';
        del.setAttribute('aria-label', 'Delete chat');
        del.addEventListener('click', () => deleteChat(chat.id));
        row.append(del);

        dom.historyList.append(row);
    });
}

function showDraft() {
    activeChatId = null;
    editingIndex = null;
    dom.editBanner.hidden = true;
    dom.input.value = '';
    autoResize();
    pickStarters();
    renderMessages();
    renderHistory();
}

function openChat(id) {
    if (isBusy() || !chats.some(c => c.id === id)) return;
    stopAloud();
    activeChatId = id;
    editingIndex = null;
    dom.editBanner.hidden = true;
    dom.input.value = '';
    autoResize();
    renderMessages();
    renderHistory();
}

function startNewChat() {
    if (isBusy()) return;
    stopAloud();
    showDraft();
    dom.input.focus();
}

function deleteChat(id) {
    if (isBusy()) return;
    const chat = chats.find(c => c.id === id);
    if (!chat || !confirm(`Delete "${chat.title}"?`)) return;

    chats = chats.filter(c => c.id !== id);
    saveChats();
    if (activeChatId === id) showDraft();
    else renderHistory();
}

function startEdit(index) {
    const chat = getActiveChat();
    if (isBusy() || !chat || !chat.messages[index]) return;
    editingIndex = index;
    dom.input.value = chat.messages[index].content;
    dom.editBanner.hidden = false;
    autoResize();
    dom.input.focus();
}

function cancelEdit() {
    editingIndex = null;
    dom.editBanner.hidden = true;
    dom.input.value = '';
    autoResize();
}

function regenerate(index) {
    const chat = getActiveChat();
    if (isBusy() || !chat || index < 1) return;
    chat.messages = chat.messages.slice(0, index);
    saveChats();
    generateReply(chat);
}

function handleSubmit(text) {
    if (!text || isBusy()) return;

    stopListening(true);
    stopAloud();

    let chat = getActiveChat();
    if (editingIndex !== null && chat) {
        chat.messages = chat.messages.slice(0, editingIndex);
        editingIndex = null;
        dom.editBanner.hidden = true;
    } else if (!chat) {
        chat = createChat();
    }

    const isFirst = chat.messages.length === 0;
    chat.messages.push({ role: 'user', content: text });

    if (isFirst) {
        chat.generatingTitle = true;
        generateTitle(chat, text);
    }

    dom.input.value = '';
    autoResize();
    saveChats();
    renderHistory();
    generateReply(chat);
}

// =====================================
// AI REQUESTS
// =====================================
const BEHAVIOUR_RULES =
    'Start directly with the answer. Do not open with jokes, puns, playful remarks, compliments, ' +
    'or filler such as "Great question". Keep a calm, plain, neutral tone. Do not use emojis.';

const FORMAT_RULES =
    'Use Markdown only where it clearly helps. Use fenced code blocks labelled with the language for code. ' +
    'Use numbered lists for sequential steps and bullet lists for unordered items. Use headings only for long answers. ' +
    'Use a table only when comparing three or more items across the same several attributes; never use a table ' +
    'for steps, lists, definitions or a single explanation, and prefer prose otherwise. ' +
    'Write all maths in LaTeX: inline as $x^2$ and display on its own line as $$...$$. ' +
    'To show an image, write the Markdown image link on its own line, and write the description ' +
    'on the line directly below it with no blank line between them, so the text sits beside the image. ' +
    'Only include a video link if the user explicitly provided it or a verified tool returned it; ' +
    'never guess or invent YouTube, Vimeo, or .mp4 URLs. Put verified https:// video links on their own line.';

function buildSystemPrompt(s) {
    return [s.systemPrompt.trim(), STYLE_PROMPTS[s.style] || '', BEHAVIOUR_RULES, FORMAT_RULES]
        .filter(Boolean)
        .join('\n\n');
}

function buildApiMessages(list, s) {
    const system = buildSystemPrompt(s);
    const usable = list.filter(m => !m.error && m.content);
    const context = s.useHistory ? usable.slice(-Math.max(1, s.historyLimit)) : usable.slice(-1);
    const messages = context.map(m => ({ role: m.role, content: m.content }));
    return system ? [{ role: 'system', content: system }, ...messages] : messages;
}

async function readError(res) {
    const raw = await res.text().catch(() => '');
    let detail = raw;
    try {
        const data = JSON.parse(raw);
        detail = data.error?.message || data.error || raw;
    } catch (e) {
        detail = raw;
    }
    if (typeof detail !== 'string') detail = JSON.stringify(detail);
    if (res.status === 401) return 'The server rejected the API key (401). Check it in Settings.';
    return `Request failed (${res.status})${detail ? `: ${detail}` : ''}`;
}

async function readLines(res, onLine) {
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let newline;
        while ((newline = buffer.indexOf('\n')) !== -1) {
            onLine(buffer.slice(0, newline));
            buffer = buffer.slice(newline + 1);
        }
    }

    buffer += decoder.decode();
    if (buffer.trim()) onLine(buffer);
}

async function streamOllama(messages, s, signal, onToken) {
    const options = { temperature: s.temperature };
    if (s.maxTokens > 0) options.num_predict = s.maxTokens;

    const res = await fetch(`${s.ollamaUrl.replace(/\/+$/, '')}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: s.ollamaModel, messages, stream: true, options }),
        signal
    });

    if (!res.ok) throw new Error(await readError(res));

    await readLines(res, line => {
        if (!line.trim()) return;
        const data = JSON.parse(line);
        if (data.error) throw new Error(data.error);
        if (data.message?.content) onToken(data.message.content);
    });
}

async function streamGroq(messages, s, signal, onToken) {
    const key = s.groqKey.trim();
    if (!key) throw new Error('Add your Groq API key in Settings first.');

    const body = { model: s.groqModel, messages, stream: true, temperature: s.temperature, top_p: 1 };
    if (s.maxTokens > 0) body.max_completion_tokens = s.maxTokens;
    if (supportsReasoning(s.groqModel)) body.reasoning_effort = s.groqReasoning;

    const res = await fetch(GROQ_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify(body),
        signal
    });

    if (!res.ok) throw new Error(await readError(res));

    await readLines(res, raw => {
        const line = raw.trim();
        if (!line.startsWith('data:')) return;
        const payload = line.slice(5).trim();
        if (!payload || payload === '[DONE]') return;
        const data = JSON.parse(payload);
        if (data.error) throw new Error(data.error.message || 'Groq returned an error.');
        const token = data.choices?.[0]?.delta?.content;
        if (token) onToken(token);
    });
}

function streamCompletion(messages, s, signal, onToken) {
    return s.provider === 'groq'
        ? streamGroq(messages, s, signal, onToken)
        : streamOllama(messages, s, signal, onToken);
}

function friendlyError(err, s) {
    if (err instanceof TypeError) {
        return s.provider === 'groq'
            ? "Couldn't reach Groq. Check your internet connection."
            : `Couldn't reach Ollama at ${s.ollamaUrl}. Make sure it's running and allows this page.`;
    }
    return err.message || 'Something went wrong. Please try again.';
}

async function generateReply(chat) {
    const s = settings;
    const context = buildApiMessages(chat.messages, s);

    const reply = { role: 'assistant', content: '', error: false };
    chat.messages.push(reply);

    setBusy(true);
    controller = new AbortController();
    renderMessages();

    const wrap = dom.messages.lastElementChild;
    let text = '';
    let frame = null;
    const paint = () => {
        frame = null;
        paintReply(wrap, text);
    };

    try {
        await streamCompletion(context, s, controller.signal, token => {
            text += token;
            reply.content = text;
            wrap.classList.remove('pending');
            if (frame === null) frame = requestAnimationFrame(paint);
        });

        if (!text.trim()) throw new Error('The model returned an empty response.');
        reply.content = text;
    } catch (err) {
        if (err.name === 'AbortError') {
            if (text.trim()) reply.content = text;
            else chat.messages = chat.messages.filter(m => m !== reply);
        } else {
            console.error('Generation error:', err);
            reply.error = true;
            reply.content = friendlyError(err, s);
        }
    } finally {
        if (frame !== null) cancelAnimationFrame(frame);
        controller = null;
        setBusy(false);
        saveChats();
        renderMessages();
        renderHistory();
    }
}

async function generateTitle(chat, prompt) {
    const titleController = new AbortController();
    const timer = setTimeout(() => titleController.abort(), TITLE_TIMEOUT_MS);
    let raw = '';

    try {
        await streamCompletion(
            [
                { role: 'system', content: 'Label the topic neutrally in 2 to 5 words. Output only the label with no quotes or trailing punctuation.' },
                { role: 'user', content: prompt.slice(0, 1000) }
            ],
            {
                ...settings,
                temperature: 0.2,
                maxTokens: settings.provider === 'groq' ? 512 : 24,
                groqReasoning: 'low'
            },
            titleController.signal,
            token => { raw += token; }
        );
        chat.title = cleanTitle(raw) || fallbackTitle(prompt);
    } catch (err) {
        console.warn('Could not generate chat title:', err);
        chat.title = fallbackTitle(prompt);
    } finally {
        clearTimeout(timer);
        chat.generatingTitle = false;
        saveChats();
        renderHistory();
        if (activeChatId === chat.id) setPageTitle();
    }
}

function cleanTitle(raw) {
    const line = raw
        .split('\n')[0]
        .replace(/^title\s*:\s*/i, '')
        .replace(/^[\s"'“”‘’*#-]+|[\s"'“”‘’*#.!?:-]+$/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    if (!line || line.length > 50) return '';
    return line.charAt(0).toUpperCase() + line.slice(1);
}

function fallbackTitle(prompt) {
    const words = prompt.trim().split(/\s+/).slice(0, 5).join(' ');
    return words.length > 45 ? words.slice(0, 45) + '…' : words;
}

// =====================================
// EXPORT
// =====================================
function downloadFile(name, content, type) {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const a = el('a');
    a.href = url;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function safeFileName(text) {
    return text.replace(/[^\w\- ]+/g, '').trim().slice(0, 60) || 'chat';
}

function chatToMarkdown(chat) {
    const body = chat.messages
        .filter(m => !m.error)
        .map(m => `## ${m.role === 'user' ? 'You' : 'Nova'}\n\n${m.content}`)
        .join('\n\n');
    return `# ${chat.title}\n\n${body}\n`;
}

function exportCurrentChat() {
    const chat = getActiveChat();
    if (!chat) return;
    downloadFile(`${safeFileName(chat.title)}.md`, chatToMarkdown(chat), 'text/markdown');
}

// =====================================
// READ ALOUD (voice chosen once, started straight from the tap)
// =====================================
const SPOKEN_GREEK = { alpha: 'alpha', beta: 'beta', gamma: 'gamma', theta: 'theta', lambda: 'lambda', mu: 'mu', sigma: 'sigma', pi: 'pi' };

function speakableMath(s) {
    return s.replace(/\$\$?([^$]+)\$\$?/g, (_, e) => ' ' + e
        .replace(/\\begin\{[^}]*\}|\\end\{[^}]*\}/g, ' ')
        .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1 over $2')
        .replace(/\\sqrt\{([^}]*)\}/g, 'square root of $1')
        .replace(/\^2\b/g, ' squared')
        .replace(/\^3\b/g, ' cubed')
        .replace(/\\times|\\cdot/g, ' times ')
        .replace(/\\pm/g, ' plus or minus ')
        .replace(/\\neq/g, ' not equal to ')
        .replace(/\\leq?/g, ' less than or equal to ')
        .replace(/\\geq?/g, ' greater than or equal to ')
        .replace(/\\approx/g, ' approximately ')
        .replace(/\\infty/g, ' infinity ')
        .replace(/\\([a-zA-Z]+)/g, (m, name) => SPOKEN_GREEK[name] ? ` ${SPOKEN_GREEK[name]} ` : ' ')
        .replace(/[\\{}^_&]/g, ' ')
        .replace(/\s+/g, ' ') + ' ');
}

function plainText(md) {
    return speakableMath(normaliseMath(md).replace(/```[\s\S]*?```/g, ' '))
        .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
        .replace(/https?:\/\/\S+/g, ' ')
        .replace(EMOJI_RE, '')
        .replace(/[*_`#>|~]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

// Long text is split into short parts, since phones stop reading long utterances
function speechChunks(text) {
    const sentences = (text.match(/[^.!?;:]+[.!?;:]*\s*/g) || [text])
        .flatMap(s => s.length > 180 ? s.match(/.{1,180}/g) : [s]);

    const out = [];
    let cur = '';
    for (const s of sentences) {
        if (cur && (cur + s).length > 180) {
            out.push(cur.trim());
            cur = '';
        }
        cur += s;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
}

function voiceLang(v) {
    return (v.lang || '').toLowerCase().replace('_', '-');
}

function pickVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = speechSynthesis.getVoices();
    const gb = voices.filter(v => voiceLang(v).startsWith('en-gb'));
    const en = voices.filter(v => voiceLang(v).startsWith('en'));
    const pool = gb.length ? gb : en;
    // Prefer natural-sounding voices; penalise the robotic compact ones
    const rank = v =>
        (/natural|neural|online|premium|enhanced/i.test(v.name) ? 4 : 0) +
        (/google|samantha|daniel|serena|libby|sonia/i.test(v.name) ? 2 : 0) +
        (/compact|espeak|festival/i.test(v.name) ? -3 : 0) +
        (v.localService ? 0 : 1);
    return pool.slice().sort((a, b) => rank(b) - rank(a))[0] || null;
}

function setSpeakButton(button, speaking) {
    button.innerHTML = speaking ? ICONS.stopSpeak : ICONS.speak;
    button.title = speaking ? 'Stop reading' : 'Read aloud';
    button.setAttribute('aria-label', button.title);
    button.classList.toggle('speaking', speaking);
}

function resetSpeakButton() {
    if (!speakingButton) return;
    setSpeakButton(speakingButton, false);
    speakingButton = null;
}

function stopAloud() {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    resetSpeakButton();
}

function readAloud(markdown, button) {
    if (!('speechSynthesis' in window)) return;
    if (speakingButton === button) return stopAloud();

    stopAloud();
    const text = plainText(markdown);
    if (!text) return;

    speakingButton = button;
    setSpeakButton(button, true);

    // Runs synchronously inside the tap, so phones keep the chosen voice
    const voice = voicePick || pickVoice();
    const chunks = speechChunks(text);

    chunks.forEach((chunk, i) => {
        const u = new SpeechSynthesisUtterance(chunk);
        u.rate = settings.speechRate;
        u.pitch = 1;
        if (voice) {
            u.voice = voice;
            u.lang = voice.lang;
        } else {
            u.lang = 'en-GB';
        }
        const finish = () => {
            if (i === chunks.length - 1 && speakingButton === button) resetSpeakButton();
        };
        u.onend = finish;
        u.onerror = finish;
        speechSynthesis.speak(u);
    });
}

function setupMic() {
    if (!SpeechRecognitionAPI) {
        dom.micBtn.disabled = true;
        dom.micBtn.title = "Voice input isn't supported in this browser";
        return;
    }

    recognition = new SpeechRecognitionAPI();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = navigator.language || 'en-US';

    recognition.onstart = () => {
        listening = true;
        dom.micBtn.classList.add('listening');
        dom.micBtn.setAttribute('aria-pressed', 'true');
    };

    recognition.onend = () => {
        listening = false;
        dom.micBtn.classList.remove('listening');
        dom.micBtn.setAttribute('aria-pressed', 'false');
    };

    recognition.onresult = event => {
        const spoken = Array.from(event.results, r => r[0].transcript).join('').trim();
        dom.input.value = [baseText.trim(), spoken].filter(Boolean).join(' ');
        autoResize();
    };

    recognition.onerror = event => {
        console.warn('Speech recognition error:', event.error);
        if (event.error === 'not-allowed') dom.micBtn.title = 'Microphone permission denied';
    };

    dom.micBtn.addEventListener('click', () => {
        if (!recognition || isBusy()) return;
        if (listening) stopListening();
        else startListening();
    });
}

function startListening() {
    if (!recognition) return;
    baseText = dom.input.value;
    try { recognition.start(); } catch (e) { console.warn(e); }
}

function stopListening(discard = false) {
    if (!recognition || !listening) return;
    if (discard) recognition.abort();
    else recognition.stop();
}

// =====================================
// SETTINGS
// =====================================
function syncReasoningField() {
    dom.reasoningField.hidden = !supportsReasoning(dom.groqModel.value);
}

function ensureModelOption(model) {
    const exists = [...dom.groqModel.options].some(o => o.value === model);
    if (!exists && model) {
        const option = el('option', null, model);
        option.value = model;
        dom.groqModel.append(option);
    }
}

function readForm() {
    const next = { ...settings };
    for (const [key, id] of Object.entries(FIELD_IDS)) {
        const field = $(id);
        next[key] = field.type === 'checkbox' ? field.checked : field.value;
    }

    next.provider = next.provider === 'ollama' ? 'ollama' : 'groq';
    next.groqKey = String(next.groqKey).trim();
    next.groqModel = String(next.groqModel).trim() || DEFAULT_SETTINGS.groqModel;
    next.groqReasoning = REASONING_LEVELS.includes(next.groqReasoning) ? next.groqReasoning : DEFAULT_SETTINGS.groqReasoning;
    next.ollamaModel = String(next.ollamaModel).trim() || DEFAULT_SETTINGS.ollamaModel;
    next.ollamaUrl = String(next.ollamaUrl).trim().replace(/\/+$/, '') || DEFAULT_SETTINGS.ollamaUrl;
    next.systemPrompt = String(next.systemPrompt);
    next.style = STYLE_PROMPTS.hasOwnProperty(next.style) ? next.style : 'balanced';
    next.temperature = clamp(parseFloat(next.temperature), 0, 2, DEFAULT_SETTINGS.temperature);
    next.maxTokens = Math.max(0, Math.floor(Number(next.maxTokens)) || 0);
    next.historyLimit = clamp(Math.floor(Number(next.historyLimit)), 1, 50, DEFAULT_SETTINGS.historyLimit);
    next.speechRate = clamp(parseFloat(next.speechRate), 0.5, 2, DEFAULT_SETTINGS.speechRate);
    return next;
}

function syncRangeLabels() {
    dom.tempVal.textContent = Number(dom.temp.value).toFixed(1);
    dom.rateVal.textContent = `${Number(dom.rate.value).toFixed(1)}×`;
}

function writeForm(s) {
    ensureModelOption(s.groqModel);
    for (const [key, id] of Object.entries(FIELD_IDS)) {
        const field = $(id);
        if (field.type === 'checkbox') field.checked = Boolean(s[key]);
        else field.value = s[key];
    }
    dom.groqKey.type = 'password';
    dom.toggleKey.textContent = 'Show';
    syncRangeLabels();
    syncReasoningField();
}

function setTestStatus(msg, ok) {
    dom.testStatus.textContent = msg;
    dom.testStatus.className = 'test-status' + (ok === true ? ' ok' : ok === false ? ' bad' : '');
}

async function testConnection() {
    const s = readForm();
    setTestStatus('Testing…', null);

    try {
        if (s.provider === 'groq') {
            if (!s.groqKey) throw new Error('Enter your Groq API key first.');
            const res = await fetch(GROQ_MODELS_URL, { headers: { Authorization: `Bearer ${s.groqKey}` } });
            if (!res.ok) throw new Error(await readError(res));
            setTestStatus('Connected to Groq.', true);
        } else {
            const res = await fetch(`${s.ollamaUrl}/api/tags`);
            if (!res.ok) throw new Error(await readError(res));
            const data = await res.json();
            const names = (data.models || []).map(m => m.name);
            if (names.includes(s.ollamaModel)) {
                setTestStatus('Ollama is running and the model is installed.', true);
            } else {
                setTestStatus(`Ollama is running, but "${s.ollamaModel}" isn't installed. Run: ollama pull ${s.ollamaModel}`, false);
            }
        }
    } catch (err) {
        setTestStatus(friendlyError(err, s), false);
    }
}

function openSettings() {
    writeForm(settings);
    setTestStatus('', null);
    dom.modal.hidden = false;
    $('s-provider').focus();
}

function closeSettings() {
    dom.modal.hidden = true;
}

function saveSettings() {
    settings = readForm();
    writeStore(SETTINGS_KEY, settings);
    closeSettings();
    updateHeader();
}

function clearAllChats() {
    if (isBusy() || !chats.length) return;
    if (!confirm('Delete all chats? This cannot be undone.')) return;
    chats = [];
    saveChats();
    showDraft();
    closeSettings();
}

// =====================================
// PHONE LAYOUT (visual viewport keeps the header in view when the keyboard opens)
// =====================================
function syncViewport() {
    if (!IS_PHONE || !window.visualViewport) return;
    const vv = window.visualViewport;
    const root = document.documentElement.style;
    root.setProperty('--vvh', `${vv.height}px`);
    root.setProperty('--vvt', `${vv.offsetTop}px`);
}

function setupPhoneLayout() {
    if (!IS_PHONE || !window.visualViewport) return;
    syncViewport();
    window.visualViewport.addEventListener('resize', syncViewport);
    window.visualViewport.addEventListener('scroll', syncViewport);
}

// Stop speech when the page is hidden, for example when switching apps on a phone
function setupLifecycle() {
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopAloud();
    });
}

// =====================================
// EVENTS AND INIT
// =====================================
function bindEvents() {
    // Sidebars
    document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => setSide(b.dataset.close, false)));
    document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => setSide(b.dataset.open, true)));
    $('scrim').addEventListener('click', e => {
        if (e.target !== e.currentTarget) return;
        ['g-side', 'c-side'].forEach(id => setSide(id, false));
    });
    WIDE.addEventListener('change', applySidebars);

    // Gallery
    $('search-form').addEventListener('submit', e => {
        e.preventDefault();
        resetGallery($('search-input').value.trim());
    });
    $('more-btn').addEventListener('click', loadMore);
    $('density').addEventListener('click', () => {
        density = density === 'large' ? 'small' : 'large';
        localStorage.setItem(DENSITY_KEY, density);
        renderGrid();
    });

    const sentinel = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && !$('page-home').hidden) loadMore();
    }, { root: $('home-scroll'), rootMargin: '400px' });
    sentinel.observe($('sentinel'));

    // Viewer
    $('viewer-close').addEventListener('click', closeViewer);
    $('viewer-prev').addEventListener('click', () => stepViewer(-1));
    $('viewer-next').addEventListener('click', () => stepViewer(1));
    $('viewer-save').addEventListener('click', () => {
        const p = gal.photos[viewerIndex];
        if (p) toggleSaved(p);
    });
    $('viewer').addEventListener('click', e => {
        if (e.target === $('viewer') || e.target.classList.contains('viewer-figure')) closeViewer();
    });

    // Chat shell
    $('back').addEventListener('click', () => showView('gallery'));
    $('new-chat').addEventListener('click', startNewChat);
    $('settings-btn').addEventListener('click', openSettings);
    dom.chatSearch.addEventListener('input', () => {
        searchQuery = dom.chatSearch.value;
        renderHistory();
    });
    dom.exportChat.addEventListener('click', exportCurrentChat);
    dom.deleteChat.addEventListener('click', () => { if (activeChatId) deleteChat(activeChatId); });

    dom.form.addEventListener('submit', e => {
        e.preventDefault();
        if (isBusy()) {
            controller?.abort();
            return;
        }
        handleSubmit(dom.input.value.trim());
    });

    dom.input.addEventListener('input', autoResize);
    dom.input.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            if (editingIndex !== null) cancelEdit();
            return;
        }
        if (e.key !== 'Enter' || e.isComposing) return;
        const shouldSend = settings.sendOnEnter ? !e.shiftKey : (e.ctrlKey || e.metaKey);
        if (shouldSend) {
            e.preventDefault();
            dom.form.requestSubmit();
        }
    });
    dom.cancelEdit.addEventListener('click', cancelEdit);

    // Settings modal
    $('settings-close').addEventListener('click', closeSettings);
    $('settings-cancel').addEventListener('click', closeSettings);
    $('settings-save').addEventListener('click', saveSettings);
    $('s-test').addEventListener('click', testConnection);
    dom.groqModel.addEventListener('change', syncReasoningField);
    dom.modal.addEventListener('click', e => { if (e.target === dom.modal) closeSettings(); });
    dom.toggleKey.addEventListener('click', () => {
        const showing = dom.groqKey.type === 'text';
        dom.groqKey.type = showing ? 'password' : 'text';
        dom.toggleKey.textContent = showing ? 'Show' : 'Hide';
    });
    dom.temp.addEventListener('input', syncRangeLabels);
    dom.rate.addEventListener('input', syncRangeLabels);
    $('export-all').addEventListener('click', () => {
        downloadFile('nova-chats.json', JSON.stringify(chats, null, 2), 'application/json');
    });
    $('clear-all').addEventListener('click', clearAllChats);

    // Keyboard
    document.addEventListener('keydown', e => {
        if (!$('viewer').hidden) {
            if (e.key === 'Escape') closeViewer();
            else if (e.key === 'ArrowLeft') stepViewer(-1);
            else if (e.key === 'ArrowRight') stepViewer(1);
            return;
        }
        if (!dom.modal.hidden) {
            if (e.key === 'Escape') closeSettings();
            return;
        }
        if (e.key === 'Escape' && !WIDE.matches) {
            ['g-side', 'c-side'].forEach(id => setSide(id, false));
        }
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            showView('chat');
            startNewChat();
        }
    });
}

function init() {
    buildNav();
    setupMic();
    bindEvents();
    setupPhoneLayout();
    setupLifecycle();
    purgeOldCache();
    pickStarters();

    if ('speechSynthesis' in window) {
        voicePick = pickVoice();
        speechSynthesis.addEventListener('voiceschanged', () => { voicePick = pickVoice(); });
    }

    showPage('home');
    showView('gallery');
    resetGallery('');
}

init();
