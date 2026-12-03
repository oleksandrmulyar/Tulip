const MAX_LESIONS = 20;
const CENTER = 150;
const OUTER_R = 120;
const INNER_R = 40;
const NIPPLE_R = 15;
const OTHER_VALUE = "__other__";
const SIDES = ["right", "left"];
const SIDE_LABEL = { right: "Праворуч", left: "Ліворуч" };
const KIND_LABEL = {mass:"Об’ємне утворення", focus:"Фокус підсилення", "non-mass enhancement":"Необ’ємне підсилення (NME)"};
const DEFAULT_BREAST_DIMS = { tr: 120, ap: 60, cc: 120 };

const BREAST_PRESETS = { S: {tr: 100, ap: 40, cc: 100}, M: DEFAULT_BREAST_DIMS, L: {tr: 150, ap: 90, cc: 150} };

const FIELD_KEYS = ["tissue-structure", "bpe", "bpe-symmetry", "ducts", "skin", "node-rads", "muscles"];

const BIRADS_OPTIONS = [
  { score: "", label: "Не визначено" },
  { score: 1, label: "BI-RADS 1" },
  { score: 2, label: "BI-RADS 2" },
  { score: 3, label: "BI-RADS 3" },
  { score: 4, label: "BI-RADS 4" },
  { score: 5, label: "BI-RADS 5" },
  { score: 6, label: "BI-RADS 6" },
];



const LESION_TEMPLATES = {
  mass: [
    { name: "Проста кіста", t2: "гіперінтенсивний", kind: "mass", birads: "2", massShape: "округла", massMargin: "чіткі", massInternal: "відсутнє", initial: "відсутнє", delayed: "відсутня", dwi: "без обмеження" },
    { name: "Кістозне утворення з неоднорідним вмістом", kind: "mass", birads: "", massShape: "округла", massMargin: "чіткі", massInternal: "відсутнє", initial: "відсутнє", delayed: "відсутня", dwi: "не оцінено" },
    { name: "Утворення з ознаками фіброаденоми", kind: "mass", birads: "3", massShape: "овальна", massMargin: "чіткі", massInternal: "однорідне", initial: "повільне", delayed: "прогресивне підсилення (I тип)", dwi: "без обмеження" },
    { name: "Овальне утворення з нечіткими контурами", kind: "mass", birads: "4", massShape: "овальна", massMargin: "частково нечіткі", massInternal: "неоднорідне", initial: "середнє", delayed: "плато (II тип)", dwi: "помірне обмеження" },
    { name: "Утворення з ознаками гамартоми", kind: "mass", birads: "2", massShape: "овальна", massMargin: "чіткі", massInternal: "неоднорідне", initial: "відсутнє", delayed: "відсутня", dwi: "без обмеження" },
    { name: "Внутрішньомамарний лімфатичний вузол", kind: "mass", birads: "2", massShape: "овальна", massMargin: "чіткі", massInternal: "однорідне", initial: "повільне", delayed: "прогресивне підсилення (I тип)", dwi: "без обмеження" },
    { name: "Утворення з ознаками жирового некрозу", kind: "mass", birads: "4", massShape: "неправильна", massMargin: "частково нечіткі", massInternal: "периферичне", initial: "повільне", delayed: "плато (II тип)", dwi: "слабке обмеження" },
    { name: "Спікульоване утворення з повільним підсиленням", kind: "mass", birads: "4", massShape: "неправильна", massMargin: "спікульовані", massInternal: "неоднорідне", initial: "повільне", delayed: "плато (II тип)", dwi: "варіабельно" },
    { name: "Спікульоване утворення з вимиванням контрасту", kind: "mass", birads: "5", massShape: "неправильна", massMargin: "спікульовані", massInternal: "неоднорідне", initial: "швидке", delayed: "вимивання (III тип)", dwi: "обмеження" },
  ],
  focus: [
    { name: "Поодинокий фокус підсилення", kind: "focus", birads: "3", initial: "повільне", delayed: "прогресивне підсилення (I тип)", dwi: "без обмеження" },
    { name: "Множинні фокуси підсилення", kind: "focus", birads: "2", initial: "повільне", delayed: "прогресивне підсилення (I тип)", dwi: "без обмеження" },
  ],
  nme: [
    { name: "Фокальне необ’ємне підсилення", kind: "non-mass enhancement", birads: "3", nmeDistribution: "фокальний", nmeInternal: "однорідний", initial: "повільне", delayed: "прогресивне підсилення (I тип)", dwi: "без обмеження" },
    { name: "Лінійне необ’ємне підсилення", kind: "non-mass enhancement", birads: "4", nmeDistribution: "лінійний", nmeInternal: "неоднорідний", initial: "середнє", delayed: "плато (II тип)", dwi: "варіабельно" },
    { name: "Сегментарне груповане підсилення", kind: "non-mass enhancement", birads: "5", nmeDistribution: "сегментарний", nmeInternal: "груповане", initial: "швидке", delayed: "вимивання (III тип)", dwi: "варіабельно" },
    { name: "Регіонарне необ’ємне підсилення", kind: "non-mass enhancement", birads: "4", nmeDistribution: "регіонарний", nmeInternal: "неоднорідний", initial: "повільне", delayed: "плато (II тип)", dwi: "варіабельно" },
    { name: "Дифузне необ’ємне підсилення", kind: "non-mass enhancement", birads: "2", nmeDistribution: "дифузний", nmeInternal: "однорідний", initial: "повільне", delayed: "прогресивне підсилення (I тип)", dwi: "без обмеження" },
  ],
};

const TEMPLATE_GROUP_LABEL = { mass: "Об’ємні утворення", focus: "Фокуси підсилення", nme: "Необ’ємне підсилення (NME)" };

const OPTIONS = {
  "tissue-structure": [
    "переважно жирова",
    "розсіяні ділянки фіброгландулярної тканини",
    "гетерогенна",
    "виражено фіброгландулярна",
  ],
  bpe: ["мінімальне", "слабке", "помірне", "виражене"],
  "bpe-symmetry": ["симетрично", "асиметрично"],
  ducts: [
    "не розширені",
    "незначно розширені у ретроареолярних ділянках",
    "розширені, з однорідним вмістом",
    "розширені, з неоднорідним вмістом",
    "внутрішньопротокове контрастне підсилення",
  ],
  skin: [
    "не потовщені, без ознак інфільтрації",
    "незначне потовщення шкіри",
    "потовщення та підсилення шкіри",
    "ознаки інфільтрації підшкірної клітковини",
  ],
  "node-rads": ["1", "2", "3", "4", "5"],
  muscles: ["без особливостей", "без ознак інфільтрації", "з ознаками інвазії"],
  lesionKind: ["focus", "mass", "non-mass enhancement"],
  massShape: ["округла", "овальна", "неправильна"],
  massMargin: ["чіткі", "частково нечіткі", "нерівні", "спікульовані"],
  massInternal: ["відсутнє", "однорідне", "неоднорідне", "периферичне", "кільцеподібне (периферичне) контрастування", "темні внутрішні перегородки"],
  nmeDistribution: ["фокальний", "лінійний", "сегментарний", "регіонарний", "множинний регіонарний", "дифузний"],
  nmeInternal: ["однорідний", "неоднорідний", "груповане", "згруповане кільцеподібне"],
  lesionInitial: ["відсутнє", "повільне", "середнє", "швидке"],
  lesionDelayed: ["відсутня", "прогресивне підсилення (I тип)", "плато (II тип)", "вимивання (III тип)"],
  lesionDwi: ["без обмеження", "слабке обмеження", "помірне обмеження", "обмеження", "варіабельно", "не оцінено"],
};

const sideState = {
  right: { lesions: [], seq: 1 },
  left: { lesions: [], seq: 1 },
};

let activeCard = null;
let pendingLocation = null;
initMaps();
initTemplateSelects();
initLesionControls();
initDrawerControls();
initReportControls();
initCompactUI();
renderAll();

function initMaps() {
  drawCoronalMap(document.getElementById("map-right"));
  drawCoronalMap(document.getElementById("map-left"));
}

function initTemplateSelects() {
  for (const side of SIDES) {
    for (const key of FIELD_KEYS) {
      const select = document.getElementById(`${side}-${key}`);
      if (!select) continue;
      fillSelect(select, OPTIONS[key], true);
      const customInput = createCustomInput(`${side}-${key}-custom`);
      select.insertAdjacentElement("afterend", customInput);
      syncSelectOther(select, customInput, OPTIONS[key], select.value);

      select.addEventListener("change", () => {
        syncSelectOther(select, customInput, OPTIONS[key], select.value);
        renderReport();
      });
      customInput.addEventListener("input", renderReport);
    }

    document.getElementById(`${side}-nodes-size`).addEventListener("input", renderReport);
    document.getElementById(`${side}-nodes-count`).addEventListener("input", renderReport);
    const customDims = document.getElementById(`${side}-custom-dims`);
    const presetButtons = customDims.parentElement.querySelectorAll('[data-size]');
    presetButtons.forEach(button => button.addEventListener('click', () => {
      const size = button.dataset.size;
      presetButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      customDims.hidden = size !== 'custom';
      if (BREAST_PRESETS[size]) {
        for (const axis of ['tr', 'ap', 'cc']) {
          document.getElementById(`${side}-size-${axis}`).value = BREAST_PRESETS[size][axis];
        }
      }
      renderAll();
    }));
    document.getElementById(`${side}-size-tr`).addEventListener("input", renderAll);
    document.getElementById(`${side}-size-ap`).addEventListener("input", renderAll);
    document.getElementById(`${side}-size-cc`).addEventListener("input", renderAll);
  }
}

function fillSelect(select, list, includeOther = false) {
  select.innerHTML = "";
  for (const value of list) {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = KIND_LABEL[value] || value;
    select.appendChild(opt);
  }
  if (includeOther) {
    const other = document.createElement("option");
    other.value = OTHER_VALUE;
    other.textContent = "Інше (власноруч)";
    select.appendChild(other);
  }
}

function createCustomInput(id) {
  const input = document.createElement("input");
  input.id = id;
  input.type = "text";
  input.placeholder = "Вкажіть власний варіант";
  input.className = "custom-input";
  return input;
}

function syncSelectOther(select, customInput, list, value) {
  const inList = list.includes(value);
  if (inList) {
    select.value = value;
    customInput.value = "";
    customInput.style.display = "none";
    return;
  }
  if (value === OTHER_VALUE) {
    select.value = OTHER_VALUE;
    customInput.style.display = "block";
    return;
  }
  select.value = OTHER_VALUE;
  customInput.value = value;
  customInput.style.display = "block";
}

function getFieldValue(side, key) {
  const select = document.getElementById(`${side}-${key}`);
  const custom = document.getElementById(`${side}-${key}-custom`);
  if (select.value === OTHER_VALUE) return custom.value.trim() || "інше";
  return select.value;
}

function initLesionControls() {
  document.getElementById("add-right").addEventListener("click", () => openTemplateDrawer("right"));
  document.getElementById("add-left").addEventListener("click", () => openTemplateDrawer("left"));
}

function initDrawerControls() {
  document.getElementById("drawer-close").addEventListener("click", closeTemplateDrawer);
  document.getElementById("drawer-backdrop").addEventListener("click", closeTemplateDrawer);
  document.getElementById("drawer-add-custom").addEventListener("click", addCustomTemplateLesion);
}

function openTemplateDrawer(side) {
  const drawer = document.getElementById("template-drawer");
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  drawer.dataset.side = side;
  document.getElementById("drawer-side-label").textContent = SIDE_LABEL[side];

  const groupsWrap = document.getElementById("drawer-groups");
  groupsWrap.innerHTML = "";

  for (const [groupKey, templates] of Object.entries(LESION_TEMPLATES)) {
    const group = document.createElement("section");
    group.className = "drawer-group";
    const title = document.createElement("h4");
    title.textContent = TEMPLATE_GROUP_LABEL[groupKey] || groupKey;
    group.appendChild(title);

    const list = document.createElement("div");
    list.className = "drawer-template-list";

    for (const template of templates) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "template-btn";
      btn.textContent = template.name;
      const hint = document.createElement("small"); hint.textContent = template.kind === "mass" ? `${template.massShape} форма · ${template.massMargin} контури` : template.kind === "non-mass enhancement" ? `${template.nmeDistribution} розподіл · ${template.nmeInternal} характер` : "Фокус контрастного підсилення"; btn.append(hint);
      btn.addEventListener("click", () => {
        addLesion(side, template);
        closeTemplateDrawer();
      });
      list.appendChild(btn);
    }

    group.appendChild(list);
    groupsWrap.appendChild(group);
  }
}

function addCustomTemplateLesion() {
  const drawer = document.getElementById("template-drawer");
  const side = drawer.dataset.side;
  if (!SIDES.includes(side)) return;

  addLesion(side, {
    name: "+",
    kind: "mass",
    birads: "3",
    massShape: OPTIONS.massShape[0],
    massMargin: OPTIONS.massMargin[0],
    massInternal: OPTIONS.massInternal[0],
    initial: OPTIONS.lesionInitial[1],
    delayed: OPTIONS.lesionDelayed[1],
    dwi: OPTIONS.lesionDwi[0],
  });
  closeTemplateDrawer();
}

function closeTemplateDrawer() {
  pendingLocation = null;
  const drawer = document.getElementById("template-drawer");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

function initReportControls() {
  const reportEl = document.getElementById("report-output");
  document.getElementById("copy-report").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(reportEl.textContent || "");
      alert("Текст скопійовано");
    } catch {
      alert("Не вдалося скопіювати автоматично. Скопіюйте вручну.");
    }
  });

  const saveJpegBtn = document.getElementById("save-jpeg");
  if (saveJpegBtn) {
    saveJpegBtn.addEventListener("click", async () => {
      try {
        await saveReportImage("jpg");
      } catch (error) {
        console.error(error);
        alert("Не вдалося зберегти зображення. Спробуйте ще раз.");
      }
    });
  }
}


function todayDDMMYYYY() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  return `${dd}${mm}${yyyy}`;
}

function filenameFromPIB() {
  return "birads-report";
}

async function saveReportImage(fmt = "jpg") {
  if (typeof html2canvas !== "function") {
    throw new Error("html2canvas is not loaded");
  }

  const breastSnapshot = buildBreastSnapshotNode();
  if (!breastSnapshot) {
    throw new Error("Breast snapshot container not found");
  }

  document.body.appendChild(breastSnapshot);
  let canvas;
  try {
    canvas = await html2canvas(breastSnapshot, {
      backgroundColor: "#ffffff",
      useCORS: true,
      allowTaint: true,
      scale: 4,
      logging: false,
    });
  } finally {
    breastSnapshot.remove();
  }

  const dataUrl = fmt === "jpg" ? canvas.toDataURL("image/jpeg", 0.95) : canvas.toDataURL("image/png");

  const filename = `${filenameFromPIB()}_${todayDDMMYYYY()}${fmt === "jpg" ? ".jpg" : ".png"}`;
  const a = document.createElement("a");
  a.download = filename;
  a.href = dataUrl;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function buildBreastSnapshotNode() {
  const cards = Array.from(document.querySelectorAll(".maps-grid .breast-card"));
  if (!cards.length) return null;

  const wrapper = document.createElement("div");
  wrapper.style.position = "fixed";
  wrapper.style.left = "-10000px";
  wrapper.style.top = "0";
  wrapper.style.background = "#ffffff";
  wrapper.style.padding = "16px";
  wrapper.style.display = "grid";
  wrapper.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
  wrapper.style.gap = "16px";
  wrapper.style.width = "1480px";
  wrapper.style.boxSizing = "border-box";

  for (const card of cards.slice(0, 2)) {
    const cardWrap = document.createElement("div");
    cardWrap.style.border = "1px solid #d2d9e1";
    cardWrap.style.borderRadius = "8px";
    cardWrap.style.background = "#f7f8fa";
    cardWrap.style.padding = "16px";
    cardWrap.style.boxSizing = "border-box";

    const title = card.querySelector("h2")?.cloneNode(true);
    if (title) {
      title.style.margin = "0 0 12px";
      title.style.textAlign = "center";
      cardWrap.appendChild(title);
    }

    const mapsPair = card.querySelector(".maps-pair")?.cloneNode(true);
    if (mapsPair) {
      mapsPair.style.margin = "0";
      cardWrap.appendChild(mapsPair);
    }

    wrapper.appendChild(cardWrap);
  }

  return wrapper;
}

function addLesion(side, preset = {}) {
  const state = sideState[side];
  if (state.lesions.length >= MAX_LESIONS) {
    alert(`Досягнуто ліміту ${MAX_LESIONS} утворень для ${SIDE_LABEL[side]}`);
    return;
  }

  document.getElementById("reviewed").checked = false;
  activeCard = `${side}-${state.seq}`;
  state.lesions.push({
    id: state.seq++,
    kind: "mass",
    massShape: OPTIONS.massShape[0],
    massMargin: OPTIONS.massMargin[0],
    massInternal: OPTIONS.massInternal[0],
    nmeDistribution: OPTIONS.nmeDistribution[0],
    nmeInternal: OPTIONS.nmeInternal[0],
    sizeX: 0,
    sizeY: 0,
    sizeZ: 0, t2: "", adc: "", measured: false,
    clock: 12,
    nippleDist: 0,
    depth: 0,
    mapOffsetX: 0,
    mapOffsetY: 0,
    sagOffsetX: 0,
    sagOffsetY: 0,
    initial: OPTIONS.lesionInitial[1],
    delayed: OPTIONS.lesionDelayed[1],
    dwi: OPTIONS.lesionDwi[0],
    birads: "3",
    ...preset,
    birads: "",
    ...(pendingLocation || {}),
  });
  pendingLocation = null;
  renderAll();
}

function removeLesion(side, id) {
  document.getElementById("reviewed").checked = false;
  sideState[side].lesions = sideState[side].lesions.filter((x) => x.id !== id);
  renderAll();
}

function updateLesion(side, id, field, value) {
  const lesion = sideState[side].lesions.find((x) => x.id === id);
  if (!lesion) return;
  lesion[field] = value;
  document.getElementById("reviewed").checked = false;
  if (field === "kind") renderLesionList(side);
  renderSummaries(); renderReport(); renderMarkers(side);
  const head = document.querySelector(`[data-card="${side}-${id}"] .lesion-title`);
  if (head) head.textContent = compactTitle(lesion);
}

function renderAll() {
  renderLesionList("right");
  renderLesionList("left");
  renderSummaries();
  renderReport();
  renderMarkers("right");
  renderMarkers("left");
}

function optionsHtml(list, valueMode = false, includeOther = false) {
  const values = valueMode ? list.map((x) => `<option value="${x.score}">${x.label}</option>`) : list.map((x) => `<option value="${x}">${KIND_LABEL[x] || x}</option>`);
  if (includeOther) values.push(`<option value="${OTHER_VALUE}">Інше (власноруч)</option>`);
  return values.join("");
}

function renderLesionList(side) {
  const wrap = document.getElementById(`lesions-${side}`);
  const count = document.getElementById(`count-${side}`);
  const lesions = sideState[side].lesions;
  count.textContent = `${lesions.length} / ${MAX_LESIONS}`;

  wrap.innerHTML = "";
  if (!lesions.length) {
    wrap.innerHTML = '<p class="empty">Утворення не додані.</p>';
    return;
  }

  for (const lesion of lesions) {
    const nippleDistMax = getNippleDistanceLimit(side);
    const depthMax = getBreastDims(side).ap;
    const card = document.createElement("div");
    card.className = "lesion-card";
    card.dataset.card = `${side}-${lesion.id}`;
    card.classList.toggle("collapsed", activeCard !== card.dataset.card);
    card.innerHTML = `
      <div class="lesion-head">
        <button type="button" class="lesion-toggle"><span class="lesion-title"></span> ▾</button>
        <button type="button" class="danger" data-remove="${lesion.id}">Видалити</button>
      </div>
      <div class="lesion-grid">
        <label>Тип утвору
          <select data-field="kind">${optionsHtml(OPTIONS.lesionKind, false, true)}</select>
          <input class="custom-input" data-custom-for="kind" placeholder="Вкажіть власний варіант" />
        </label>
        <label>BI-RADS утвору
          <select data-field="birads">${optionsHtml(BIRADS_OPTIONS, true)}</select>
        </label>

        <div class="size-field">
          <span>Розміри (мм)</span>
          <div class="size-inputs">
            <input data-field="sizeX" type="number" min="0" max="120" value="${lesion.sizeX}" aria-label="Розмір X у мм" />
            <span class="sep">×</span>
            <input data-field="sizeY" type="number" min="0" max="120" value="${lesion.sizeY}" aria-label="Розмір Y у мм" />
            <span class="sep">×</span><input data-field="sizeZ" type="number" min="0" aria-label="Третій розмір у мм" />
          </div>
        </div>

        <label data-role="mass">Форма
          <select data-field="massShape">${optionsHtml(OPTIONS.massShape, false, true)}</select>
          <input class="custom-input" data-custom-for="massShape" placeholder="Вкажіть власний варіант" />
        </label>
        <label data-role="mass">Контури
          <select data-field="massMargin">${optionsHtml(OPTIONS.massMargin, false, true)}</select>
          <input class="custom-input" data-custom-for="massMargin" placeholder="Вкажіть власний варіант" />
        </label>
        <label data-role="mass">Внутрішнє контрастне підсилення
          <select data-field="massInternal">${optionsHtml(OPTIONS.massInternal, false, true)}</select>
          <input class="custom-input" data-custom-for="massInternal" placeholder="Вкажіть власний варіант" />
        </label>

        <label data-role="nme">Розподіл (NME)
          <select data-field="nmeDistribution">${optionsHtml(OPTIONS.nmeDistribution, false, true)}</select>
          <input class="custom-input" data-custom-for="nmeDistribution" placeholder="Вкажіть власний варіант" />
        </label>
        <label data-role="nme">Характер підсилення (NME)
          <select data-field="nmeInternal">${optionsHtml(OPTIONS.nmeInternal, false, true)}</select>
          <input class="custom-input" data-custom-for="nmeInternal" placeholder="Вкажіть власний варіант" />
        </label>

        <label>Година (1-12)
          <input data-field="clock" type="number" min="1" max="12" value="${lesion.clock}" />
        </label>
        <label>Відстань від соска (мм)
          <input data-field="nippleDist" type="number" min="0" max="${Math.round(nippleDistMax)}" value="${lesion.nippleDist}" />
        </label>
        <label>Глибина в товщі (мм)
          <input data-field="depth" type="number" min="0" max="${Math.round(depthMax)}" value="${lesion.depth}" />
        </label>
        <label>Початкова фаза накопичення
          <select data-field="initial">${optionsHtml(OPTIONS.lesionInitial, false, true)}</select>
          <input class="custom-input" data-custom-for="initial" placeholder="Вкажіть власний варіант" />
        </label>
        <label>Відстрочена фаза (крива)
          <select data-field="delayed">${optionsHtml(OPTIONS.lesionDelayed, false, true)}</select>
          <input class="custom-input" data-custom-for="delayed" placeholder="Вкажіть власний варіант" />
        </label>
        <label>Сигнал T2<input data-field="t2" type="text" /></label><label>ADC (×10⁻³ мм²/с)<input data-field="adc" type="number" min="0" step="0.01" /></label><label><input data-field="measured" type="checkbox" /> Локалізацію виміряно на МРТ</label><label>DWI утвору
          <select data-field="dwi">${optionsHtml(OPTIONS.lesionDwi, false, true)}</select>
          <input class="custom-input" data-custom-for="dwi" placeholder="Вкажіть власний варіант" />
        </label>
      </div>
    `;

    for (const control of card.querySelectorAll("select,input[data-field]")) {
      const field = control.dataset.field;
      if (control.type === "checkbox") control.checked = !!lesion[field]; else control.value = lesion[field];
      const syncLesionField = () => updateLesion(side, lesion.id, field, control.type === "checkbox" ? control.checked : parseValue(field, control.value));
      if(control.tagName !== "SELECT") control.addEventListener("input", syncLesionField);
      else if(field === "birads") control.addEventListener("change", syncLesionField);
    }

    const customSelectFields = ["kind", "massShape", "massMargin", "massInternal", "nmeDistribution", "nmeInternal", "initial", "delayed", "dwi"];
    for (const field of customSelectFields) {
      const select = card.querySelector(`select[data-field="${field}"]`);
      const customInput = card.querySelector(`[data-custom-for="${field}"]`);
      const optionKey =
        field === "kind"
          ? "lesionKind"
          : field === "initial"
            ? "lesionInitial"
            : field === "delayed"
              ? "lesionDelayed"
              : field === "dwi"
                ? "lesionDwi"
                : field;

      syncSelectOther(select, customInput, OPTIONS[optionKey], lesion[field]);

      select.addEventListener("change", () => {
        if (select.value === OTHER_VALUE) {
          customInput.style.display = "block";
          updateLesion(side, lesion.id, field, customInput.value || "інше");
          return;
        }
        customInput.value = "";
        customInput.style.display = "none";
        updateLesion(side, lesion.id, field, select.value);
      });

      customInput.addEventListener("input", () => updateLesion(side, lesion.id, field, customInput.value || "інше"));
    }

    const isMass = lesion.kind === "mass";
    const isNme = lesion.kind === "non-mass enhancement";
    card.querySelectorAll('[data-role="mass"]').forEach((el) => (el.style.display = isMass ? "flex" : "none"));
    card.querySelectorAll('[data-role="nme"]').forEach((el) => (el.style.display = isNme ? "flex" : "none"));

    card.querySelector("[data-remove]").addEventListener("click", () => removeLesion(side, lesion.id));
    card.querySelector(".lesion-title").textContent = compactTitle(lesion);
    card.querySelector(".lesion-toggle").onclick = () => { activeCard = activeCard === card.dataset.card ? null : card.dataset.card; renderLesionList("right"); renderLesionList("left"); };
    card.querySelectorAll("select").forEach(makeChips);
    wrap.appendChild(card);
  }
}

function parseValue(field, value) {
  if (["clock", "nippleDist", "depth", "sizeX", "sizeY", "sizeZ", "mapOffsetX", "mapOffsetY", "sagOffsetX", "sagOffsetY"].includes(field)) return Number(value) || 0;
  return value;
}

function lesionColor(id) {
  const hue = (id * 53) % 360;
  return `hsl(${hue} 75% 45%)`;
}

function lesionRadii(side, lesion) {
  const dims = getBreastDims(side);
  const sizeX = Number(lesion.sizeX) || 0;
  const sizeY = Number(lesion.sizeY) || 0;
  const coronalDrawableRadius = OUTER_R - 6;
  // Coronal circle diameter represents the full breast size (TR/CC), not radius.
  const coronalDrawableDiameter = coronalDrawableRadius * 2;
  const mmPerPxX = Math.max(1, dims.tr) / coronalDrawableDiameter;
  const mmPerPxY = Math.max(1, dims.cc) / coronalDrawableDiameter;

  const radiusFromMm = (sizeMm, mmPerPx) => {
    if (sizeMm <= 0) return 3;
    const anatomicallyScaled = (sizeMm / mmPerPx) * 0.5;
    return clamp(anatomicallyScaled, 3, coronalDrawableRadius - 1);
  };

  return {
    rx: radiusFromMm(sizeX, mmPerPxX),
    ry: radiusFromMm(sizeY, mmPerPxY),
  };
}

function renderMarkers(side) {
  const coronal = document.getElementById(`map-${side}`);
  const sag = document.getElementById(`sag-markers-${side}`);
  coronal.querySelectorAll(".lesion-marker, .lesion-label").forEach((el) => el.remove());
  sag.innerHTML = "";

  for (const lesion of sideState[side].lesions) {
    const color = lesionColor(lesion.id);
    const { rx, ry } = lesionRadii(side, lesion);
    const baseCoronal = coronalPoint(side, lesion.clock, lesion.nippleDist);
    const c = clampCoronalPoint(baseCoronal.x + (Number(lesion.mapOffsetX) || 0), baseCoronal.y + (Number(lesion.mapOffsetY) || 0));
    addMarker(coronal, c.x, c.y, lesion.id, rx, ry, color, side, "coronal");
    const baseSagittal = sagittalPoint(side, lesion.clock, lesion.nippleDist, lesion.depth);
    const s = clampSagittalPoint(baseSagittal.x + (Number(lesion.sagOffsetX) || 0), baseSagittal.y + (Number(lesion.sagOffsetY) || 0));
    addMarker(sag, s.x, s.y, lesion.id, rx, ry, color, side, "sagittal");
  }
}

function coronalPoint(side, clock, distMm) {
  const maxCoronalDist = getNippleDistanceLimit(side);
  const dist = (clamp(distMm, 0, maxCoronalDist) / maxCoronalDist) * (OUTER_R - 6);
  const angle = clockToAngle(clock, side);
  return polarToCartesian(CENTER, CENTER, dist, angle);
}

function sagittalPoint(side, clock, nippleDist, depth) {
  const dims = getBreastDims(side);
  const xMin = 44;
  const xNipple = 146;
  const yMin = 36;
  const yMax = 228;

  const tAp = clamp(depth, 0, dims.ap) / Math.max(1, dims.ap);
  const x = xNipple - tAp * (xNipple - xMin);

  const coronal = coronalPoint(side, clock, nippleDist);
  const coronalRadius = OUTER_R - 6;
  const coronalYMin = CENTER - coronalRadius;
  const coronalYMax = CENTER + coronalRadius;
  const tY = clamp((coronal.y - coronalYMin) / Math.max(1, coronalYMax - coronalYMin), 0, 1);
  const y = yMin + tY * (yMax - yMin);

  return { x, y };
}

function clampCoronalPoint(x, y) {
  const maxRadius = OUTER_R - 6;
  const rawDx = x - CENTER;
  const rawDy = y - CENTER;
  const rawDist = Math.hypot(rawDx, rawDy);
  const scale = rawDist > maxRadius ? maxRadius / rawDist : 1;
  return {
    x: CENTER + rawDx * scale,
    y: CENTER + rawDy * scale,
  };
}

function clampSagittalPoint(x, y) {
  const xMin = 44;
  const xMax = 146;
  const yMin = 36;
  const yMax = 228;
  return {
    x: clamp(x, xMin, xMax),
    y: clamp(y, yMin, yMax),
  };
}

function getBreastDims(side) {
  return {
    tr: positiveNumberFromInput(`${side}-size-tr`, DEFAULT_BREAST_DIMS.tr),
    ap: positiveNumberFromInput(`${side}-size-ap`, DEFAULT_BREAST_DIMS.ap),
    cc: positiveNumberFromInput(`${side}-size-cc`, DEFAULT_BREAST_DIMS.cc),
  };
}

function getNippleDistanceLimit(side) {
  const dims = getBreastDims(side);
  return Math.max(1, dims.cc / 2);
}

function positiveNumberFromInput(id, fallback) {
  const value = Number(document.getElementById(id)?.value);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function addMarker(svgOrGroup, x, y, id, rx, ry, color, side, plane) {
  const ns = "http://www.w3.org/2000/svg";
  const markerEl = document.createElementNS(ns, "ellipse");
  markerEl.setAttribute("cx", x);
  markerEl.setAttribute("cy", y);
  markerEl.setAttribute("rx", rx);
  markerEl.setAttribute("ry", ry);
  markerEl.setAttribute("class", "lesion-marker");
  markerEl.dataset.lesionId = String(id);
  markerEl.dataset.side = side;
  markerEl.dataset.plane = plane;
  markerEl.style.fill = color;

  const t = document.createElementNS(ns, "text");
  t.setAttribute("x", x);
  t.setAttribute("y", y);
  t.setAttribute("class", "lesion-label");
  t.setAttribute("text-anchor", "middle");
  t.setAttribute("dominant-baseline", "middle");
  if (side === "left" && plane === "sagittal") {
    t.setAttribute("transform", `translate(${x} ${y}) scale(-1 1) translate(${-x} ${-y})`);
  }
  t.textContent = String(id);

  if (plane === "coronal") {
    enableCoronalMarkerEditing(markerEl, t);
  }
  if (plane === "sagittal") {
    enableSagittalMarkerEditing(markerEl, t);
  }
  enableMarkerResize(markerEl);

  svgOrGroup.appendChild(markerEl);
  svgOrGroup.appendChild(t);
}

function enableCoronalMarkerEditing(markerEl, labelEl) {
  markerEl.style.cursor = "grab";
  markerEl.style.touchAction = "none";
  markerEl.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    const side = markerEl.dataset.side;
    const lesionId = Number(markerEl.dataset.lesionId);
    const svg = markerEl.ownerSVGElement;
    if (!svg || !side || !Number.isFinite(lesionId)) return;

    markerEl.setPointerCapture?.(event.pointerId);
    markerEl.style.cursor = "grabbing";
    const move = (moveEvent) => {
      if (!moveEvent.isPrimary) return;
      const pt = clientToSvgPoint(svg, moveEvent.clientX, moveEvent.clientY);
      const clamped = clampCoronalPoint(pt.x, pt.y);
      const x = clamped.x;
      const y = clamped.y;
      const lesion = sideState[side].lesions.find((x) => x.id === lesionId);
      if (!lesion) return;
      const baseCoronal = coronalPoint(side, lesion.clock, lesion.nippleDist);
      lesion.mapOffsetX = x - baseCoronal.x;
      lesion.mapOffsetY = y - baseCoronal.y;

      markerEl.setAttribute("cx", x);
      markerEl.setAttribute("cy", y);
      labelEl.setAttribute("x", x);
      labelEl.setAttribute("y", y);
      if (side === "left" && markerEl.dataset.plane === "sagittal") {
        labelEl.setAttribute("transform", `translate(${x} ${y}) scale(-1 1) translate(${-x} ${-y})`);
      }
    };

    const end = (endEvent) => {
      if (endEvent && !endEvent.isPrimary) return;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      markerEl.releasePointerCapture?.(event.pointerId);
      markerEl.style.cursor = "grab";
      renderAll();
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end, { once: true });
    window.addEventListener("pointercancel", end, { once: true });
  });
}

function enableMarkerResize(markerEl) {
  markerEl.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      const side = markerEl.dataset.side;
      const lesionId = Number(markerEl.dataset.lesionId);
      if (!side || !Number.isFinite(lesionId)) return;
      const lesion = sideState[side].lesions.find((x) => x.id === lesionId);
      if (!lesion) return;

      const delta = event.deltaY < 0 ? 1 : -1;
      lesion.sizeX = clamp((Number(lesion.sizeX) || 0) + delta, 0, 120);
      lesion.sizeY = clamp((Number(lesion.sizeY) || 0) + delta, 0, 120);
      renderAll();
    },
    { passive: false },
  );
}

function enableSagittalMarkerEditing(markerEl, labelEl) {
  markerEl.style.cursor = "grab";
  markerEl.style.touchAction = "none";
  markerEl.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    const side = markerEl.dataset.side;
    const lesionId = Number(markerEl.dataset.lesionId);
    const svg = markerEl.ownerSVGElement;
    if (!svg || !side || !Number.isFinite(lesionId)) return;

    markerEl.setPointerCapture?.(event.pointerId);
    markerEl.style.cursor = "grabbing";
    const move = (moveEvent) => {
      if (!moveEvent.isPrimary) return;
      const pt = clientToSvgPoint(svg, moveEvent.clientX, moveEvent.clientY);
      const clamped = clampSagittalPoint(pt.x, pt.y);
      const x = clamped.x;
      const y = clamped.y;
      const lesion = sideState[side].lesions.find((item) => item.id === lesionId);
      if (!lesion) return;
      const baseSagittal = sagittalPoint(side, lesion.clock, lesion.nippleDist, lesion.depth);
      lesion.sagOffsetX = x - baseSagittal.x;
      lesion.sagOffsetY = y - baseSagittal.y;

      markerEl.setAttribute("cx", x);
      markerEl.setAttribute("cy", y);
      labelEl.setAttribute("x", x);
      labelEl.setAttribute("y", y);
      if (side === "left") {
        labelEl.setAttribute("transform", `translate(${x} ${y}) scale(-1 1) translate(${-x} ${-y})`);
      }
    };

    const end = (endEvent) => {
      if (endEvent && !endEvent.isPrimary) return;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      markerEl.releasePointerCapture?.(event.pointerId);
      markerEl.style.cursor = "grab";
      renderAll();
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end, { once: true });
    window.addEventListener("pointercancel", end, { once: true });
  });
}

function clientToSvgPoint(svg, clientX, clientY) {
  const point = svg.createSVGPoint();
  point.x = clientX;
  point.y = clientY;
  const matrix = svg.getScreenCTM();
  if (!matrix) return { x: CENTER, y: CENTER };
  return point.matrixTransform(matrix.inverse());
}

function angleToClock(side, angle) {
  const normalized = ((angle % 360) + 360) % 360;
  const rightRaw = ((normalized + 90) % 360) / 30;
  const leftRaw = (((-normalized - 90) % 360) + 360) % 360 / 30;
  const raw = side === "left" ? leftRaw : rightRaw;
  const rounded = Math.round(raw) % 12;
  return rounded === 0 ? 12 : rounded;
}

function biradsLabel(score) {
  if (score === "") return "BI-RADS не визначено";
  return BIRADS_OPTIONS.find((x) => x.score === Number(score))?.label || "BI-RADS ?";
}

function getSideSummary(side) {
  const lesions = sideState[side].lesions;
  if (!lesions.length) return { score: 1, label: "BI-RADS 1 — без утворів", lesionId: null };

  if (lesions.some(l => l.birads === "")) return {score: 0, label: "BI-RADS потребує оцінки", lesionId: null};
  let max = lesions[0];
  for (const lesion of lesions) {
    if (Number(lesion.birads) > Number(max.birads)) max = lesion;
  }
  return { score: Number(max.birads), label: biradsLabel(max.birads), lesionId: max.id };
}

function renderSummaries() {
  for (const side of SIDES) {
    const s = getSideSummary(side);
    document.getElementById(`${side}-summary`).textContent = s.label;
  }
}

function renderReport() {
  const lines = [...sideBlock("right"), "", ...sideBlock("left"), "", "Висновок: " + (document.getElementById("reviewed").checked && SIDES.every(side => getSideSummary(side).score > 0) ? `Праворуч — ${getSideSummary("right").label}; ліворуч — ${getSideSummary("left").label}.` : "Категорії потребують підтвердження лікарем."), document.getElementById("recommendations").value];
  document.getElementById("report-output").textContent = lines.join("\n");
}

function lesionText(l) {
  let morph = "";
  if (l.kind === "mass") {
    morph = `об’ємне утворення: форма ${l.massShape}, контури ${l.massMargin}, внутрішнє підсилення ${l.massInternal}`;
  } else if (l.kind === "non-mass enhancement") {
    morph = `необ’ємне підсилення: розподіл ${l.nmeDistribution}, характер підсилення ${l.nmeInternal}`;
  } else {
    morph = KIND_LABEL[l.kind] || l.kind;
  }

  const lesionName = "утвір";
  return (`№${l.id} ${lesionName}: ${morph}; розміри ${l.sizeX}×${l.sizeY}${l.sizeZ ? "×"+l.sizeZ : ""} мм; ${biradsLabel(l.birads)}; локалізація ${l.clock} год${l.measured ? `, відстань від соска ${l.nippleDist} мм, глибина ${l.depth} мм` : ""}; динаміка: початкова фаза — ${l.initial}, відстрочена — ${l.delayed}; DWI: ${l.dwi}${l.t2 ? "; T2: "+l.t2 : ""}${l.adc ? "; ADC: "+l.adc+" ×10⁻³ мм²/с" : ""}.`);
}

function sideBlock(side) {
  const get = (key) => getFieldValue(side, key);
  const lesions = sideState[side].lesions;
  const lesionLines = lesions.length ? lesions.map(lesionText) : [escHtml("- патологічних солідних вогнищ не виявлено.")];
  const summary = getSideSummary(side);
  const nodeSizeRaw = getInputTrimmedValue(`${side}-nodes-size`);
  const nodeSize = normalizeNodeSize(nodeSizeRaw);
  const nodeCount = Math.max(0, Number(getInputTrimmedValue(`${side}-nodes-count`)) || 0);
  const nodeSizeNormalized = /^до\s+/i.test(nodeSize) ? nodeSize : `до ${nodeSize}`;
  const nodeCountText = nodeCount > 0 ? `; кількість - ${nodeCount}` : "";
  const parenchymaText = buildParenchymaText(lesions);

  return [
    `${side === "right" ? "Права" : "Ліва"} грудна залоза:`,
    `Паренхіма грудних залоз: ${get("tissue-structure")}.`,
    `Фонове контрастування (BPE): ${get("bpe")}, ${get("bpe-symmetry")}.`,
    `Паренхіма: ${parenchymaText}${lesions.length ? ":" : "."}`,
    ...lesionLines,
    `Протоки: ${get("ducts")}.`,
    `Шкіра і підшкірна клітковина: ${get("skin")}.`,
    `Пахвові лімфатичні вузли: ${nodeSizeRaw && Number(nodeSizeRaw)!==0 ? "розміром "+nodeSizeNormalized+"; " : ""}NODE-RADS ${get("node-rads")}${nodeCountText}.`,
    `Грудні м'язи: ${get("muscles")}.`,
    `Сумарний висновок для залози: ${summary.label}.`,
  ];
}

function normalizeNodeSize(value) {
  const raw = String(value || "").trim();
  if (!raw) return "0 мм";
  if (/\bмм\b/i.test(raw)) return raw;
  if (/^\d+([.,]\d+)?$/.test(raw)) return `${raw} мм`;
  return raw;
}

function getInputTrimmedValue(id) {
  return String(document.getElementById(id)?.value ?? "").trim();
}

function escHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function buildParenchymaText(lesions) {
  if (!lesions.length) return "однорідна";

  return "неоднорідна за рахунок утворень";
}

function drawCoronalMap(svg) {
  const ns = "http://www.w3.org/2000/svg";
  const sectors = [
    { start: -90, end: 0 },
    { start: 0, end: 90 },
    { start: 90, end: 180 },
    { start: 180, end: 270 },
  ];

  for (const s of sectors) {
    const path = document.createElementNS(ns, "path");
    path.setAttribute("class", "sector");
    path.setAttribute("d", donutSectorPath(CENTER, CENTER, INNER_R, OUTER_R, s.start, s.end));
    svg.appendChild(path);
  }

  svg.appendChild(line(ns, CENTER, CENTER - OUTER_R, CENTER, CENTER + OUTER_R, "axis"));
  svg.appendChild(line(ns, CENTER - OUTER_R, CENTER, CENTER + OUTER_R, CENTER, "axis"));
  svg.appendChild(circle(ns, CENTER, CENTER, OUTER_R, "ring-outer"));
  svg.appendChild(circle(ns, CENTER, CENTER, INNER_R, "ring-inner"));
  svg.appendChild(circle(ns, CENTER, CENTER, NIPPLE_R, "ring-nipple"));
}

function clockToAngle(clock, side) {
  const c = clamp(Number(clock) || 12, 1, 12);
  const angle = ((c % 12) * 30) - 90;
  return side === "left" ? -angle - 180 : angle;
}

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function donutSectorPath(cx, cy, innerR, outerR, startDeg, endDeg) {
  const outerStart = polarToCartesian(cx, cy, outerR, endDeg);
  const outerEnd = polarToCartesian(cx, cy, outerR, startDeg);
  const innerStart = polarToCartesian(cx, cy, innerR, startDeg);
  const innerEnd = polarToCartesian(cx, cy, innerR, endDeg);
  const largeArc = endDeg - startDeg <= 180 ? "0" : "1";
  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 0 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerStart.x} ${innerStart.y}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 1 ${innerEnd.x} ${innerEnd.y}`,
    "Z",
  ].join(" ");
}

function circle(ns, cx, cy, r, className) {
  const el = document.createElementNS(ns, "circle");
  el.setAttribute("cx", cx);
  el.setAttribute("cy", cy);
  el.setAttribute("r", r);
  el.setAttribute("class", className);
  return el;
}

function line(ns, x1, y1, x2, y2, className) {
  const el = document.createElementNS(ns, "line");
  el.setAttribute("x1", x1);
  el.setAttribute("y1", y1);
  el.setAttribute("x2", x2);
  el.setAttribute("y2", y2);
  el.setAttribute("class", className);
  return el;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}


async function downloadMapsAsJpeg(previewWindow = null) {
  const { canvas, timestamp } = await renderMapsCanvas();
  const filename = `birads-maps-${timestamp}.jpeg`;
  const blob = await canvasToBlob(canvas, "image/jpeg", 0.95);

  if (typeof window.showSaveFilePicker === "function") {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: filename,
        types: [{ description: "Зображення JPEG", accept: { "image/jpeg": [".jpg", ".jpeg"] } }],
      });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      if (previewWindow && !previewWindow.closed) previewWindow.close();
      return;
    } catch (error) {
      if (error?.name === "AbortError") {
        if (previewWindow && !previewWindow.closed) previewWindow.close();
        return;
      }
      console.warn("showSaveFilePicker failed, fallback to download link", error);
    }
  }

  const downloadStarted = downloadBlob(blob, filename);
  if (downloadStarted) {
    // Some browsers (especially mobile Safari) may silently ignore programmatic
    // downloads even when `link.click()` succeeds. Keep a visible fallback tab
    // so users can always save the JPEG manually.
    await openMapsPreviewInNewTab(previewWindow, canvas, filename);
    return;
  }

  await openMapsPreviewInNewTab(previewWindow, canvas, filename);
}

async function openMapsPreviewInNewTab(previewWindow = null, readyCanvas = null, filename = "birads-maps.jpeg") {
  const canvas = readyCanvas || (await renderMapsCanvas()).canvas;
  const dataUrl = canvas.toDataURL("image/jpeg", 0.95);
  const preview = previewWindow && !previewWindow.closed ? previewWindow : window.open("", "_blank");

  if (!preview) {
    showInlinePreview(dataUrl, filename);
    return;
  }

  preview.document.title = "BI-RADS maps preview";
  preview.document.body.style.margin = "16px";
  preview.document.body.innerHTML = `
    <p style="margin:0 0 10px;font:500 13px Arial,sans-serif;color:#355f7f;">Якщо файл не завантажився автоматично, натисніть кнопку нижче і збережіть зображення вручну.</p>
    <a href="${dataUrl}" download="${filename}" style="display:inline-block;margin-bottom:12px;font:600 14px Arial,sans-serif;color:#17517b;">⬇️ Завантажити JPEG</a>
    <img src="${dataUrl}" alt="BI-RADS maps Перегляд JPEG" style="display:block;max-width:100%;height:auto;border:1px solid #d8e1e8;border-radius:8px;" />
  `;
}

function showInlinePreview(dataUrl, filename) {
  let overlay = document.getElementById("jpeg-preview-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "jpeg-preview-overlay";
    overlay.className = "jpeg-preview-overlay";
    overlay.innerHTML = `
      <div class="jpeg-preview-panel" role="dialog" aria-modal="true" aria-label="Перегляд JPEG">
        <button type="button" class="jpeg-preview-close" aria-label="Закрити перегляд">✕</button>
        <p>Автозавантаження було заблоковано браузером. Натисніть кнопку нижче, щоб зберегти JPEG вручну.</p>
        <a id="jpeg-preview-download" class="jpeg-preview-download" target="_blank" rel="noopener">⬇️ Завантажити JPEG</a>
        <img id="jpeg-preview-image" alt="BI-RADS maps Перегляд JPEG" />
      </div>
    `;
    document.body.appendChild(overlay);

    const close = () => overlay.classList.remove("open");
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) close();
    });
    overlay.querySelector(".jpeg-preview-close").addEventListener("click", close);
  }

  const downloadLink = overlay.querySelector("#jpeg-preview-download");
  const image = overlay.querySelector("#jpeg-preview-image");
  downloadLink.href = dataUrl;
  downloadLink.download = filename;
  image.src = dataUrl;
  overlay.classList.add("open");
}

async function renderMapsCanvas() {
  if (typeof html2canvas !== "function") {
    throw new Error("html2canvas is not loaded");
  }

  const mapsGrid = document.querySelector(".maps-grid");
  if (!mapsGrid) {
    throw new Error("Maps grid not found");
  }

  const exportWrapper = document.createElement("div");
  exportWrapper.style.position = "fixed";
  exportWrapper.style.left = "-100000px";
  exportWrapper.style.top = "0";
  exportWrapper.style.pointerEvents = "none";
  exportWrapper.style.background = "#f6f7f9";
  exportWrapper.style.padding = "0";

  const exportNode = mapsGrid.cloneNode(true);
  exportNode.querySelectorAll(".actions, .lesions-list, .side-template").forEach((el) => el.remove());
  exportNode.style.width = `${Math.round(mapsGrid.getBoundingClientRect().width)}px`;
  exportWrapper.appendChild(exportNode);
  document.body.appendChild(exportWrapper);

  const canvas = await html2canvas(exportNode, {
    backgroundColor: "#f6f7f9",
    scale: 2,
    useCORS: true,
    logging: false,
  });

  exportWrapper.remove();

  const timestamp = new Date().toISOString().slice(0, 19).replaceAll(":", "-");
  return { canvas, timestamp };
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("Unable to generate JPEG blob"));
      }
    }, type, quality);
  });
}

function downloadBlob(blob, filename) {
  try {
    const link = document.createElement("a");
    if (typeof link.download !== "string") return false;

    const url = URL.createObjectURL(blob);
    link.download = filename;
    link.href = url;
    link.rel = "noopener";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch (error) {
    console.warn("downloadBlob failed", error);
    return false;
  }
}

function compactTitle(l) { return `№${l.id} · ${KIND_LABEL[l.kind] || l.kind} · ${l.sizeX}×${l.sizeY}${l.sizeZ ? "×"+l.sizeZ : ""} мм · ${l.clock} год · ${biradsLabel(l.birads)}`; }
function makeChips(select) {
 const box=document.createElement('div'); box.className='choice-chips';
 for(const opt of select.options){ const b=document.createElement('button'); b.type='button'; b.textContent=opt.text; b.dataset.value=opt.value; b.onclick=()=>{select.value=opt.value; select.dispatchEvent(new Event('change',{bubbles:true}));}; box.append(b); }
 const sync=()=>box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.value===select.value))); select.addEventListener('change',sync); sync(); select.hidden=true; select.after(box);
}
function initCompactUI(){
 const separate=document.getElementById('separate-fgt');
 const sync=()=>{document.getElementById('left-general').hidden=!separate.checked; if(!separate.checked) for(const k of ['tissue-structure','bpe','bpe-symmetry']){const r=document.getElementById('right-'+k),l=document.getElementById('left-'+k); l.value=r.value; document.getElementById('left-'+k+'-custom').value=document.getElementById('right-'+k+'-custom').value;} renderReport();};
 separate.addEventListener('change',sync); document.getElementById('right-general').addEventListener('change',sync); document.getElementById('right-general').addEventListener('input',sync); sync();
 for(const side of SIDES){ const svg=document.getElementById('map-'+side); svg.addEventListener('click',e=>{if(e.target.closest('.markers') || e.target.closest('[data-lesion-id]'))return; const p=clientToSvgPoint(svg,e.clientX,e.clientY); const dx=p.x-CENTER,dy=p.y-CENTER,r=Math.hypot(dx,dy); if(r>OUTER_R)return; pendingLocation={clock:angleToClock(side,Math.atan2(dy,dx)*180/Math.PI),nippleDist:Math.round(r/(OUTER_R-6)*getNippleDistanceLimit(side))}; openTemplateDrawer(side);}); }
 document.getElementById('recommendations').addEventListener('input',renderReport); document.getElementById('reviewed').addEventListener('change',renderReport); document.getElementById('reset-exam').onclick=()=>{if(confirm('Очистити поточне обстеження?'))location.reload();};
}
