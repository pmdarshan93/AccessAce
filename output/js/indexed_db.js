const DB_NAME = 'image-cache-db'; //NO I18N
const STORE_NAME = 'images'; //NO I18N
const DB_VERSION = 1;
function openDB() {
return new Promise((resolve, reject) => {
const request = indexedDB.open(DB_NAME, DB_VERSION);
request.onupgradeneeded = (event) => {
const db = event.target.result;
if (!db.objectStoreNames.contains(STORE_NAME)) {
db.createObjectStore(STORE_NAME);
}
};
request.onsuccess = () => resolve(request.result);
request.onerror = () => reject('Failed to open DB'); //NO I18N
});
}
async function getImageBlob(url) {
const db = await openDB();
const tx = db.transaction(STORE_NAME, 'readonly'); //NO I18N
const store = tx.objectStore(STORE_NAME);
const blob = await new Promise((resolve) => {
const req = store.get(url);
req.onsuccess = () => resolve(req.result);
req.onerror = () => resolve(null);
});
db.close();
return blob;
}
async function storeImage(url, blob) {
const db = await openDB();
const tx = db.transaction(STORE_NAME, 'readwrite'); //NO I18N
const store = tx.objectStore(STORE_NAME);
store.put(blob, url);
await tx.complete;
db.close();
}
function resolveImageURL(url) {
// already absolute or special scheme
if (
url.startsWith("http://") ||
url.startsWith("https://") ||
url.startsWith("data:") ||
url.startsWith("blob:") ||
url.startsWith("/")
) {
return url;
}
// project image
return `/assets/images/${url}`;
}
async function getImageSrcFromURL(el, url) {
if (!(el instanceof HTMLImageElement)) throw new Error('Element must be an <img>.');
const resolvedURL = resolveImageURL(url);
if (el.src === resolvedURL) return;
// Remove loaded class for fade-in again
el.classList.remove('loaded');
let blob = await getImageBlob(resolvedURL);
if (!blob) {
try {
const response = await fetch(resolvedURL);
if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
blob = await response.blob();
await storeImage(resolvedURL, blob); // save to IndexedDB
} catch (error) {
console.error(`Failed to fetch image from ${resolvedURL}:`, error);
if (el.src !== 'fallback.svg') el.src = 'fallback.svg';
el.classList.add('loaded'); // fallback loaded
return null;
}
}
const objectURL = URL.createObjectURL(blob);
// Assign src and mark as loaded when the element renders
const showLoaded = () => {
el.classList.add('loaded');
el.onload = null;   // remove handlers
el.onerror = null;
};
el.onload = showLoaded;
el.onerror = () => {
if (el.src !== 'fallback.svg') el.src = 'fallback.svg'; // only fallback once
showLoaded();
};
el.src = objectURL;
// If already cached in memory
if (el.complete && el.naturalWidth !== 0) {
el.classList.add('loaded');
}}
const FONT_DB = "font-cache-db";
const FONT_STORE = "fonts";
const FONT_VERSION = 1;
function openFontDB() {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open(FONT_DB, FONT_VERSION);
        req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(FONT_STORE)) {
                db.createObjectStore(FONT_STORE);
            }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject("Failed to open font DB");
    });
}
async function getFontBlob(key) {
    const db = await openFontDB();
    const tx = db.transaction(FONT_STORE, "readonly");
    const store = tx.objectStore(FONT_STORE);

    const result = await new Promise(res => {
        const req = store.get(key);
        req.onsuccess = () => res(req.result);
        req.onerror = () => res(null);
    });
    db.close();
    return result;
}
async function storeFont(key, arrayBuffer) {
    const db = await openFontDB();
    const tx = db.transaction(FONT_STORE, "readwrite");
    tx.objectStore(FONT_STORE).put(arrayBuffer, key);
    await tx.complete;
    db.close();
}
function resolveFontURL(url) {
    if (
        url.startsWith("http://") ||
        url.startsWith("https://") ||
        url.startsWith("data:") ||
        url.startsWith("blob:") ||
        url.startsWith("/")
    ) {
        return url;
    }
    return `/assets/fonts/${url}`;
}
async function loadFont(fontName, url) {
    if (appContext.loadedFonts.has(fontName)) return;
    const resolvedURL = resolveFontURL(url);
    let buffer;
    try {
        // 1. Try IndexedDB
        buffer = await getFontBlob(fontName);
        // 2. Fetch if missing or corrupted
        if (!(buffer instanceof ArrayBuffer) || buffer.byteLength === 0) {
            const res = await fetch(resolvedURL);
            if (!res.ok) {
                throw new Error(`Fetch failed: ${resolvedURL}`);
            }
            buffer = await res.arrayBuffer();
            await storeFont(fontName, buffer);
        }
        // 3. Let browser infer MIME type
        const blob = new Blob([buffer]);
        const blobURL = URL.createObjectURL(blob);
        try {
            const face = new FontFace(
                fontName,
                `url("${blobURL}")`
            );
            await face.load();
            document.fonts.add(face);
            appContext.loadedFonts.add(fontName);
        } finally {
            // 4. Prevent memory leaks
            URL.revokeObjectURL(blobURL);
        }
    } catch (err) {
        console.error(`Font load failed: ${fontName}`, err);
    }
}