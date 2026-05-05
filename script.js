const API_BASE = "https://api.quran.com/api/v4";

const fallbackChapters = [
  { id: 1, name_simple: "Al-Fatiha", name_arabic: "الفاتحة", translated_name: { name: "The Opener" }, verses_count: 7 },
  { id: 36, name_simple: "Ya-Sin", name_arabic: "يس", translated_name: { name: "Ya Sin" }, verses_count: 83 },
  { id: 55, name_simple: "Ar-Rahman", name_arabic: "الرحمن", translated_name: { name: "The Most Merciful" }, verses_count: 78 },
  { id: 67, name_simple: "Al-Mulk", name_arabic: "الملك", translated_name: { name: "The Sovereignty" }, verses_count: 30 },
  { id: 112, name_simple: "Al-Ikhlas", name_arabic: "الإخلاص", translated_name: { name: "The Sincerity" }, verses_count: 4 },
  { id: 113, name_simple: "Al-Falaq", name_arabic: "الفلق", translated_name: { name: "The Daybreak" }, verses_count: 5 },
  { id: 114, name_simple: "An-Nas", name_arabic: "الناس", translated_name: { name: "Mankind" }, verses_count: 6 }
];

const fallbackVerses = {
  1: [
    ["بِسْمِ <span class=\"tajweed ham_wasl\">ٱ</span>للَّهِ <span class=\"tajweed laam_shamsiyah\">ٱلرَّ</span>حْمَٰنِ <span class=\"tajweed laam_shamsiyah\">ٱلرَّ</span>حِيمِ", "In the name of Allah, the Entirely Merciful, the Especially Merciful."],
    ["<span class=\"tajweed ham_wasl\">ٱ</span>لْحَمْدُ لِلَّهِ رَبِّ <span class=\"tajweed laam_qamariyah\">ٱلْعَ</span>الَمِينَ", "All praise is due to Allah, Lord of the worlds."],
    ["<span class=\"tajweed laam_shamsiyah\">ٱلرَّ</span>حْمَٰنِ <span class=\"tajweed laam_shamsiyah\">ٱلرَّ</span>حِيمِ", "The Entirely Merciful, the Especially Merciful."],
    ["مَٰلِكِ يَوْمِ <span class=\"tajweed laam_shamsiyah\">ٱلدِّ</span>ينِ", "Sovereign of the Day of Recompense."],
    ["إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", "It is You we worship and You we ask for help."],
    ["<span class=\"tajweed ham_wasl\">ٱ</span>هْدِنَا <span class=\"tajweed laam_shamsiyah\">ٱلصِّ</span>رَٰطَ <span class=\"tajweed laam_qamariyah\">ٱلْمُ</span>سْتَقِيمَ", "Guide us to the straight path."],
    ["صِرَٰطَ <span class=\"tajweed laam_shamsiyah\">ٱلَّذِ</span>ينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ <span class=\"tajweed laam_qamariyah\">ٱلْمَ</span>غْضُوبِ عَلَيْهِمْ وَلَا <span class=\"tajweed laam_shamsiyah\">ٱلضَّ</span>آلِّينَ", "The path of those upon whom You have bestowed favor, not of those who have evoked anger or of those who are astray."]
  ],
  112: [
    ["قُلْ هُوَ <span class=\"tajweed ham_wasl\">ٱ</span>للَّهُ أَحَدٌ", "Say, He is Allah, One."],
    ["<span class=\"tajweed ham_wasl\">ٱ</span>للَّهُ <span class=\"tajweed laam_shamsiyah\">ٱلصَّ</span>مَدُ", "Allah, the Eternal Refuge."],
    ["لَمْ يَلِدْ وَلَمْ يُولَدْ", "He neither begets nor is born."],
    ["وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", "Nor is there to Him any equivalent."]
  ],
  113: [
    ["قُلْ أَعُوذُ بِرَبِّ <span class=\"tajweed laam_qamariyah\">ٱلْفَ</span>لَقِ", "Say, I seek refuge in the Lord of daybreak."],
    ["مِن شَرِّ مَا خَلَقَ", "From the evil of that which He created."],
    ["وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ", "And from the evil of darkness when it settles."],
    ["وَمِن شَرِّ <span class=\"tajweed laam_shamsiyah\">ٱلنَّ</span>فَّٰثَٰتِ فِي <span class=\"tajweed laam_qamariyah\">ٱلْعُ</span>قَدِ", "And from the evil of the blowers in knots."],
    ["وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ", "And from the evil of an envier when he envies."]
  ],
  114: [
    ["قُلْ أَعُوذُ بِرَبِّ <span class=\"tajweed laam_shamsiyah\">ٱلنَّ</span>اسِ", "Say, I seek refuge in the Lord of mankind."],
    ["مَلِكِ <span class=\"tajweed laam_shamsiyah\">ٱلنَّ</span>اسِ", "The Sovereign of mankind."],
    ["إِلَٰهِ <span class=\"tajweed laam_shamsiyah\">ٱلنَّ</span>اسِ", "The God of mankind."],
    ["مِن شَرِّ <span class=\"tajweed laam_qamariyah\">ٱلْوَ</span>سْوَاسِ <span class=\"tajweed laam_qamariyah\">ٱلْخَ</span>نَّاسِ", "From the evil of the retreating whisperer."],
    ["<span class=\"tajweed ham_wasl\">ٱ</span>لَّذِي يُوَسْوِسُ فِي صُدُورِ <span class=\"tajweed laam_shamsiyah\">ٱلنَّ</span>اسِ", "Who whispers into the breasts of mankind."],
    ["مِنَ <span class=\"tajweed laam_qamariyah\">ٱلْجِ</span>نَّةِ وَ<span class=\"tajweed laam_shamsiyah\">ٱلنَّ</span>اسِ", "From among jinn and mankind."]
  ]
};

const state = {
  chapters: fallbackChapters,
  activeChapter: 1,
  loadedFromApi: false
};

const els = {
  chapterList: document.querySelector("#chapterList"),
  surahSearch: document.querySelector("#surahSearch"),
  surahMeta: document.querySelector("#surahMeta"),
  surahName: document.querySelector("#surahName"),
  sourceStatus: document.querySelector("#sourceStatus"),
  bismillah: document.querySelector("#bismillah"),
  ayahs: document.querySelector("#ayahs"),
  fontSelect: document.querySelector("#fontSelect"),
  sizeRange: document.querySelector("#sizeRange"),
  lineRange: document.querySelector("#lineRange"),
  tajweedToggle: document.querySelector("#tajweedToggle"),
  translationToggle: document.querySelector("#translationToggle"),
  nightToggle: document.querySelector("#nightToggle"),
  menuButton: document.querySelector("#menuButton"),
  scrim: document.querySelector("#scrim")
};

function stripTags(value) {
  const node = document.createElement("span");
  node.innerHTML = value;
  return node.textContent || "";
}

function normalizeApiTajweed(html) {
  return html
    .replace(/<tajweed([^>]*)>/g, "<tajweed$1>")
    .replace(/class=\"([^\"]+)\"/g, (_, className) => `class="${className.replace(/ /g, "_")}"`);
}

function getChapterLabel(chapter) {
  const meaning = chapter.translated_name?.name || "";
  return meaning ? `${chapter.name_simple} - ${meaning}` : chapter.name_simple;
}

function renderChapters(filter = "") {
  const cleanFilter = filter.trim().toLowerCase();
  const matches = state.chapters.filter((chapter) => {
    return [
      chapter.id,
      chapter.name_simple,
      chapter.name_arabic,
      chapter.translated_name?.name
    ].some((value) => String(value || "").toLowerCase().includes(cleanFilter));
  });

  els.chapterList.innerHTML = matches.map((chapter) => `
    <button class="chapter-button ${chapter.id === state.activeChapter ? "active" : ""}" type="button" data-chapter="${chapter.id}">
      <span class="chapter-number">${chapter.id}</span>
      <span class="chapter-name">
        <strong>${chapter.name_simple}</strong>
        <span>${chapter.translated_name?.name || ""}</span>
      </span>
      <span class="chapter-count">${chapter.verses_count}</span>
    </button>
  `).join("") || `<div class="empty-state">No surah found</div>`;
}

function verseTemplate(verse, index) {
  return `
    <article class="ayah">
      <div class="arabic">${verse.arabic}<span class="ayah-number">${index + 1}</span></div>
      <div class="translation">${verse.translation || ""}</div>
    </article>
  `;
}

function setSourceStatus(message) {
  els.sourceStatus.textContent = message;
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}

async function loadChapters() {
  try {
    const data = await fetchJson(`${API_BASE}/chapters?language=en`);
    state.chapters = data.chapters;
    state.loadedFromApi = true;
    setSourceStatus("Full Quran online");
  } catch (error) {
    state.chapters = fallbackChapters;
    state.loadedFromApi = false;
    setSourceStatus("Offline starter text");
  }
  renderChapters(els.surahSearch.value);
}

async function loadVerses(chapterId) {
  const chapter = state.chapters.find((item) => item.id === chapterId) || fallbackChapters[0];
  state.activeChapter = chapterId;
  els.surahMeta.textContent = `Surah ${chapter.id} - ${chapter.verses_count} ayahs`;
  els.surahName.textContent = `${chapter.name_simple}  ${chapter.name_arabic}`;
  els.bismillah.hidden = chapter.id === 1 || chapter.id === 9;
  els.ayahs.innerHTML = `<div class="empty-state">Loading ${chapter.name_simple}...</div>`;
  renderChapters(els.surahSearch.value);

  try {
    const [tajweedData, translationData] = await Promise.all([
      fetchJson(`${API_BASE}/quran/verses/uthmani_tajweed?chapter_number=${chapterId}`),
      fetchJson(`${API_BASE}/quran/translations/131?chapter_number=${chapterId}`)
    ]);
    const translations = translationData.translations || [];
    const verses = (tajweedData.verses || []).map((verse, index) => ({
      arabic: normalizeApiTajweed(verse.text_uthmani_tajweed || verse.text_uthmani || ""),
      translation: stripTags(translations[index]?.text || "")
    }));
    els.ayahs.innerHTML = verses.map(verseTemplate).join("");
    setSourceStatus("Full Quran online");
  } catch (error) {
    const fallback = fallbackVerses[chapterId] || fallbackVerses[1];
    const verses = fallback.map(([arabic, translation]) => ({ arabic, translation }));
    els.ayahs.innerHTML = verses.map(verseTemplate).join("");
    setSourceStatus(fallbackVerses[chapterId] ? "Offline starter text" : "Offline sample shown");
  }
}

function applyReaderSettings() {
  document.documentElement.style.setProperty("--arabic-font", `"${els.fontSelect.value}", "Noto Naskh Arabic", serif`);
  document.documentElement.style.setProperty("--arabic-size", `${els.sizeRange.value}px`);
  document.documentElement.style.setProperty("--arabic-line", els.lineRange.value);
  document.body.classList.toggle("hide-tajweed", !els.tajweedToggle.checked);
  document.body.classList.toggle("hide-translation", !els.translationToggle.checked);
  document.body.classList.toggle("night", els.nightToggle.checked);
  localStorage.setItem("quranReaderSettings", JSON.stringify({
    font: els.fontSelect.value,
    size: els.sizeRange.value,
    line: els.lineRange.value,
    tajweed: els.tajweedToggle.checked,
    translation: els.translationToggle.checked,
    night: els.nightToggle.checked
  }));
}

function restoreSettings() {
  try {
    const settings = JSON.parse(localStorage.getItem("quranReaderSettings") || "{}");
    if (settings.font) els.fontSelect.value = settings.font;
    if (settings.size) els.sizeRange.value = settings.size;
    if (settings.line) els.lineRange.value = settings.line;
    if (typeof settings.tajweed === "boolean") els.tajweedToggle.checked = settings.tajweed;
    if (typeof settings.translation === "boolean") els.translationToggle.checked = settings.translation;
    if (typeof settings.night === "boolean") els.nightToggle.checked = settings.night;
  } catch (error) {
    localStorage.removeItem("quranReaderSettings");
  }
  applyReaderSettings();
}

els.chapterList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-chapter]");
  if (!button) return;
  loadVerses(Number(button.dataset.chapter));
  document.body.classList.remove("sidebar-open");
});

els.surahSearch.addEventListener("input", () => renderChapters(els.surahSearch.value));
els.fontSelect.addEventListener("change", applyReaderSettings);
els.sizeRange.addEventListener("input", applyReaderSettings);
els.lineRange.addEventListener("input", applyReaderSettings);
els.tajweedToggle.addEventListener("change", applyReaderSettings);
els.translationToggle.addEventListener("change", applyReaderSettings);
els.nightToggle.addEventListener("change", applyReaderSettings);
els.menuButton.addEventListener("click", () => document.body.classList.add("sidebar-open"));
els.scrim.addEventListener("click", () => document.body.classList.remove("sidebar-open"));

restoreSettings();
loadChapters().then(() => loadVerses(state.activeChapter));
