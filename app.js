/*
  Laboratorio HTML/CSS por códigos.
  Aplicación estática: HTML + CSS + JavaScript, sin dependencias externas.
*/

const STORAGE_KEY = "html-css-edit-lab-v2-basico";
const exercises = window.HTML_CSS_EXERCISES || [];
const exerciseMap = Object.fromEntries(exercises.map((exercise) => [exercise.code, exercise]));

const elements = {
  loginScreen: document.querySelector("#login-screen"),
  workspaceScreen: document.querySelector("#workspace-screen"),
  teacherScreen: document.querySelector("#teacher-screen"),
  codeForm: document.querySelector("#code-form"),
  activityCode: document.querySelector("#activity-code"),
  loginMessage: document.querySelector("#login-message"),
  changeCode: document.querySelector("#change-code"),
  openHelp: document.querySelector("#open-help"),
  helpDialog: document.querySelector("#help-dialog"),
  exerciseCodeLabel: document.querySelector("#exercise-code-label"),
  exerciseTitle: document.querySelector("#exercise-title"),
  exerciseGoal: document.querySelector("#exercise-goal"),
  requirementsList: document.querySelector("#requirements-list"),
  tipsList: document.querySelector("#tips-list"),
  resultBox: document.querySelector("#result-box"),
  progressText: document.querySelector("#progress-text"),
  progressPercent: document.querySelector("#progress-percent"),
  progressFill: document.querySelector("#progress-fill"),
  htmlTab: document.querySelector("#html-tab"),
  cssTab: document.querySelector("#css-tab"),
  htmlEditorWrap: document.querySelector("#html-editor-wrap"),
  cssEditorWrap: document.querySelector("#css-editor-wrap"),
  htmlEditor: document.querySelector("#html-editor"),
  cssEditor: document.querySelector("#css-editor"),
  saveDraft: document.querySelector("#save-draft"),
  resetCode: document.querySelector("#reset-code"),
  updatePreview: document.querySelector("#update-preview"),
  runChecks: document.querySelector("#run-checks"),
  previewFrame: document.querySelector("#preview-frame"),
  savedStatus: document.querySelector("#saved-status"),
  checksList: document.querySelector("#checks-list"),
  copySummary: document.querySelector("#copy-summary"),
  completionPanel: document.querySelector("#completion-panel"),
  finalCodeLabel: document.querySelector("#final-code-label"),
  finalChecks: document.querySelector("#final-checks"),
  finalTime: document.querySelector("#final-time"),
  finalDeliveryCode: document.querySelector("#final-delivery-code"),
  exportJson: document.querySelector("#export-json"),
  teacherExit: document.querySelector("#teacher-exit"),
  copyTeacherKey: document.querySelector("#copy-teacher-key"),
  clearStorage: document.querySelector("#clear-storage"),
  teacherContent: document.querySelector("#teacher-content")
};

let state = loadState();
let activeExercise = null;
let lastResults = [];
let dirty = false;
let previewTimer = null;

document.addEventListener("DOMContentLoaded", init);

function init() {
  elements.codeForm.addEventListener("submit", handleCodeSubmit);
  elements.changeCode.addEventListener("click", leaveWorkspace);
  elements.openHelp.addEventListener("click", openHelpDialog);
  elements.htmlTab.addEventListener("click", () => setEditorTab("html"));
  elements.cssTab.addEventListener("click", () => setEditorTab("css"));
  elements.htmlEditor.addEventListener("input", handleEditorInput);
  elements.cssEditor.addEventListener("input", handleEditorInput);
  elements.saveDraft.addEventListener("click", saveCurrentDraft);
  elements.resetCode.addEventListener("click", resetCurrentExercise);
  elements.updatePreview.addEventListener("click", updatePreview);
  elements.runChecks.addEventListener("click", runChecks);
  elements.copySummary.addEventListener("click", copyCurrentSummary);
  elements.exportJson.addEventListener("click", exportCurrentJson);
  elements.teacherExit.addEventListener("click", showLoginScreen);
  elements.copyTeacherKey.addEventListener("click", copyTeacherKey);
  elements.clearStorage.addEventListener("click", clearStorage);

  if (state.activeCode && exerciseMap[state.activeCode]) {
    openExercise(state.activeCode);
  } else {
    showLoginScreen();
  }
}

function handleCodeSubmit(event) {
  event.preventDefault();
  const code = normalizeCode(elements.activityCode.value);

  if (code === "PROFESOR") {
    elements.activityCode.value = "";
    showTeacherScreen();
    return;
  }

  if (!exerciseMap[code]) {
    setLoginMessage("Código no reconocido. Revisa el código y vuelve a intentarlo.", "error");
    return;
  }

  elements.activityCode.value = "";
  setLoginMessage("", "");
  openExercise(code);
}

function openExercise(code) {
  activeExercise = exerciseMap[code];
  state.activeCode = code;
  ensureProgress(code);
  saveState();
  lastResults = state.progress[code].lastResults || [];
  dirty = false;
  renderExercise();
  setEditorTab("html");
  setVisible("workspace");
  updatePreview();
  renderChecks(lastResults);
  renderCompletion();
}

function leaveWorkspace() {
  if (dirty) {
    saveCurrentDraft(false);
  }
  activeExercise = null;
  state.activeCode = "";
  saveState();
  showLoginScreen();
}

function showLoginScreen() {
  setVisible("login");
  elements.activityCode.focus();
}

function showTeacherScreen() {
  activeExercise = null;
  state.activeCode = "";
  saveState();
  renderTeacherMode();
  setVisible("teacher");
}

function setVisible(screen) {
  elements.loginScreen.classList.toggle("hidden", screen !== "login");
  elements.workspaceScreen.classList.toggle("hidden", screen !== "workspace");
  elements.teacherScreen.classList.toggle("hidden", screen !== "teacher");
}

function renderExercise() {
  const progress = getCurrentProgress();
  elements.exerciseCodeLabel.textContent = activeExercise.code;
  elements.exerciseTitle.textContent = activeExercise.title;
  elements.exerciseGoal.textContent = activeExercise.goal;

  elements.requirementsList.innerHTML = "";
  activeExercise.requirements.forEach((requirement) => {
    const item = document.createElement("li");
    item.textContent = requirement;
    elements.requirementsList.appendChild(item);
  });

  elements.tipsList.innerHTML = "";
  activeExercise.tips.forEach((tip) => {
    const item = document.createElement("li");
    item.textContent = tip;
    elements.tipsList.appendChild(item);
  });

  elements.htmlEditor.value = progress.html;
  elements.cssEditor.value = progress.css;
  elements.resultBox.textContent = progress.completed ? "Actividad superada." : "Pendiente de comprobar.";
  elements.resultBox.className = `result-box ${progress.completed ? "ok" : ""}`.trim();
  setSavedStatus(progress.savedAt ? `Guardado: ${formatDate(progress.savedAt)}` : "Sin guardar");
  updateProgressVisual(lastResults);
}

function setEditorTab(tab) {
  const htmlActive = tab === "html";
  elements.htmlTab.classList.toggle("active", htmlActive);
  elements.cssTab.classList.toggle("active", !htmlActive);
  elements.htmlTab.setAttribute("aria-selected", String(htmlActive));
  elements.cssTab.setAttribute("aria-selected", String(!htmlActive));
  elements.htmlEditorWrap.classList.toggle("hidden", !htmlActive);
  elements.cssEditorWrap.classList.toggle("hidden", htmlActive);
  if (htmlActive) {
    elements.htmlEditor.focus();
  } else {
    elements.cssEditor.focus();
  }
}

function handleEditorInput() {
  dirty = true;
  setSavedStatus("Cambios sin guardar");
  window.clearTimeout(previewTimer);
  previewTimer = window.setTimeout(updatePreview, 450);
}

function updatePreview() {
  if (!activeExercise) {
    return;
  }
  const html = elements.htmlEditor.value;
  const css = elements.cssEditor.value;
  elements.previewFrame.srcdoc = buildPreviewDocument(html, css);
}

function buildPreviewDocument(html, css) {
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    ${css}
  </style>
</head>
<body>
  ${html}
</body>
</html>`;
}

function saveCurrentDraft(showMessage = true) {
  if (!activeExercise) {
    return;
  }
  const progress = getCurrentProgress();
  progress.html = elements.htmlEditor.value;
  progress.css = elements.cssEditor.value;
  progress.savedAt = new Date().toISOString();
  dirty = false;
  saveState();
  setSavedStatus(`Guardado: ${formatDate(progress.savedAt)}`);
  if (showMessage) {
    setResult("Borrador guardado en este navegador.", "ok");
  }
}

function resetCurrentExercise() {
  if (!activeExercise) {
    return;
  }
  const confirmed = window.confirm("¿Quieres restaurar el código inicial de esta actividad");
  if (!confirmed) {
    return;
  }
  const progress = getCurrentProgress();
  progress.html = activeExercise.initialHtml;
  progress.css = activeExercise.initialCss;
  progress.completed = false;
  progress.completedAt = null;
  progress.deliveryCode = "";
  progress.lastResults = [];
  progress.savedAt = new Date().toISOString();
  lastResults = [];
  dirty = false;
  saveState();
  renderExercise();
  updatePreview();
  renderChecks([]);
  renderCompletion();
  setResult("Código reiniciado.", "");
}

async function runChecks() {
  if (!activeExercise) {
    return;
  }
  saveCurrentDraft(false);
  updatePreview();
  await waitForFrame();

  const context = {
    doc: elements.previewFrame.contentDocument,
    win: elements.previewFrame.contentWindow,
    html: elements.htmlEditor.value,
    css: elements.cssEditor.value
  };

  lastResults = activeExercise.tests.map((test) => evaluateTest(test, context));
  const passed = lastResults.filter((result) => result.pass).length;
  const total = lastResults.length;
  const progress = getCurrentProgress();
  progress.lastResults = lastResults;
  progress.lastCheckedAt = new Date().toISOString();

  if (passed === total) {
    progress.completed = true;
    progress.completedAt = progress.completedAt || new Date().toISOString();
    progress.deliveryCode = buildDeliveryCode(activeExercise.code, total, progress.html, progress.css);
    setResult("Todo correcto. Actividad superada.", "ok");
  } else {
    progress.completed = false;
    progress.completedAt = null;
    progress.deliveryCode = "";
    setResult(`${passed}/${total} comprobaciones superadas. Corrige lo marcado.`, "error");
  }

  saveState();
  renderChecks(lastResults);
  updateProgressVisual(lastResults);
  renderCompletion();
}

function waitForFrame() {
  return new Promise((resolve) => {
    const frame = elements.previewFrame;
    let resolved = false;
    const finish = () => {
      if (resolved) {
        return;
      }
      resolved = true;
      frame.removeEventListener("load", finish);
      window.setTimeout(resolve, 40);
    };
    frame.addEventListener("load", finish);
    window.setTimeout(finish, 160);
  });
}

function evaluateTest(test, context) {
  try {
    const pass = runTest(test, context);
    return {
      label: test.label,
      pass,
      detail: pass ? "Correcto." : failureText(test)
    };
  } catch (error) {
    return {
      label: test.label,
      pass: false,
      detail: `No se pudo comprobar: ${error.message}`
    };
  }
}

function runTest(test, context) {
  const { doc, win, html, css } = context;

  if (!doc || !win) {
    return false;
  }

  if (test.type === "elementExists") {
    return Boolean(doc.querySelector(test.selector));
  }

  if (test.type === "selectorCount") {
    return doc.querySelectorAll(test.selector).length === test.count;
  }

  if (test.type === "selectorCountAtLeast") {
    return doc.querySelectorAll(test.selector).length >= test.min;
  }

  if (test.type === "textIncludes") {
    const element = doc.querySelector(test.selector);
    return Boolean(element && normalizeText(element.textContent).includes(normalizeText(test.text)));
  }

  if (test.type === "attrPresent") {
    const element = doc.querySelector(test.selector);
    return Boolean(element && element.hasAttribute(test.attr));
  }

  if (test.type === "attrEquals") {
    const element = doc.querySelector(test.selector);
    return Boolean(element && element.getAttribute(test.attr) === test.value);
  }

  if (test.type === "attrMinLength") {
    const element = doc.querySelector(test.selector);
    return Boolean(element && (element.getAttribute(test.attr) || "").trim().length >= test.min);
  }

  if (test.type === "labelForExists") {
    const element = doc.querySelector(test.selector);
    if (!element || !element.id) {
      return false;
    }
    const label = doc.querySelector(`label[for="${cssEscape(element.id)}"]`);
    return Boolean(label && normalizeText(label.textContent).length > 0);
  }

  if (test.type === "cssAny") {
    const element = doc.querySelector(test.selector);
    if (!element) {
      return false;
    }
    const computed = win.getComputedStyle(element).getPropertyValue(test.property).trim();
    const authored = normalizeCss(css);
    if (test.property === "background-color") {
      return hasVisibleColor(computed);
    }
    if (test.property === "color") {
      return hasChosenTextColor(computed);
    }
    return test.values.includes(computed) || test.values.some((value) => authored.includes(normalizeCss(value)));
  }

  if (test.type === "cssNot") {
    const element = doc.querySelector(test.selector);
    if (!element) {
      return false;
    }
    const computed = win.getComputedStyle(element).getPropertyValue(test.property).trim();
    return computed !== test.value;
  }

  if (test.type === "cssContains") {
    return normalizeCss(css).includes(normalizeCss(test.text));
  }

  if (test.type === "cssContainsAny") {
    const normalized = normalizeCss(css);
    return test.values.some((value) => normalized.includes(normalizeCss(value)));
  }

  if (test.type === "cssNotContains") {
    return !normalizeCss(css).includes(normalizeCss(test.text));
  }

  if (test.type === "htmlNotContains") {
    return !normalizeMarkup(html).includes(normalizeMarkup(test.text));
  }

  return false;
}

function failureText(test) {
  const messages = {
    elementExists: `No se encuentra ${test.selector}.`,
    selectorCount: `El número de elementos ${test.selector} no coincide con ${test.count}.`,
    selectorCountAtLeast: `Faltan elementos ${test.selector}.`,
    textIncludes: `El texto de ${test.selector} no contiene lo pedido.`,
    attrPresent: `Falta el atributo ${test.attr} en ${test.selector}.`,
    attrEquals: `El atributo ${test.attr} de ${test.selector} no tiene el valor esperado.`,
    attrMinLength: `El atributo ${test.attr} de ${test.selector} está vacío o es demasiado corto.`,
    labelForExists: "El campo no tiene una etiqueta label asociada mediante for e id.",
    cssAny: `El estilo ${test.property} de ${test.selector} no coincide con lo pedido.`,
    cssNot: `El estilo ${test.property} de ${test.selector} sigue con el valor no válido.`,
    cssContains: "Falta una regla o fragmento concreto en el CSS.",
    cssContainsAny: "Falta uno de los fragmentos CSS esperados.",
    cssNotContains: "Queda un fragmento que debía corregirse en el CSS.",
    htmlNotContains: "Queda un fragmento incorrecto en el HTML."
  };
  return messages[test.type] || "La comprobación no se ha superado.";
}

function renderChecks(results) {
  elements.checksList.innerHTML = "";

  const source = results.length
    ? results
    : activeExercise.tests.map((test) => ({ label: test.label, pass: false, detail: "Pendiente de comprobar." }));

  source.forEach((result) => {
    const item = document.createElement("li");
    item.className = `check-item ${results.length ? (result.pass ? "pass" : "fail") : ""}`.trim();

    const icon = document.createElement("span");
    icon.className = "check-icon";
    icon.textContent = results.length ? (result.pass ? "OK" : "X") : "-";

    const body = document.createElement("span");
    const title = document.createElement("strong");
    title.className = "check-title";
    title.textContent = result.label;
    const detail = document.createElement("span");
    detail.className = "check-detail";
    detail.textContent = result.detail;
    body.append(title, detail);
    item.append(icon, body);
    elements.checksList.appendChild(item);
  });
}

function updateProgressVisual(results) {
  const total = activeExercise ? activeExercise.tests.length : 0;
  const passed = results.filter((result) => result.pass).length;
  const percent = total ? Math.round((passed / total) * 100) : 0;
  elements.progressText.textContent = `${passed} de ${total} comprobaciones superadas`;
  elements.progressPercent.textContent = `${percent}%`;
  elements.progressFill.style.width = `${percent}%`;
}

function renderCompletion() {
  if (!activeExercise) {
    elements.completionPanel.classList.add("hidden");
    return;
  }
  const progress = getCurrentProgress();
  if (!progress.completed) {
    elements.completionPanel.classList.add("hidden");
    return;
  }
  elements.completionPanel.classList.remove("hidden");
  elements.finalCodeLabel.textContent = activeExercise.code;
  elements.finalChecks.textContent = `${activeExercise.tests.length}/${activeExercise.tests.length}`;
  elements.finalTime.textContent = formatDate(progress.completedAt);
  elements.finalDeliveryCode.textContent = progress.deliveryCode;
}

function copyCurrentSummary() {
  if (!activeExercise) {
    return;
  }
  copyText(buildSummary(), "Resumen copiado.");
}

function buildSummary() {
  const progress = getCurrentProgress();
  const passed = (progress.lastResults || []).filter((result) => result.pass).length;
  return [
    "Laboratorio HTML/CSS",
    `Código: ${activeExercise.code}`,
    `Actividad: ${activeExercise.title}`,
    `Comprobaciones: ${passed}/${activeExercise.tests.length}`,
    `Completada: ${progress.completed ? "si" : "no"}`,
    `Fecha: ${progress.completedAt ? formatDate(progress.completedAt) : "pendiente"}`,
    `Código de entrega: ${progress.deliveryCode || "pendiente"}`
  ].join("\n");
}

function exportCurrentJson() {
  if (!activeExercise) {
    return;
  }
  const progress = getCurrentProgress();
  const payload = {
    exportedAt: new Date().toISOString(),
    code: activeExercise.code,
    title: activeExercise.title,
    completed: progress.completed,
    completedAt: progress.completedAt,
    deliveryCode: progress.deliveryCode,
    lastResults: progress.lastResults,
    html: progress.html,
    css: progress.css
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `resultado-${activeExercise.code}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function renderTeacherMode() {
  elements.teacherContent.innerHTML = "";
  exercises.forEach((exercise) => {
    const card = document.createElement("article");
    card.className = "teacher-card";
    const requirements = exercise.requirements.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    const tests = exercise.tests.map((test) => `<li>${escapeHtml(test.label)}</li>`).join("");
    card.innerHTML = `
      <h3><code>${escapeHtml(exercise.code)}</code> · ${escapeHtml(exercise.title)}</h3>
      <dl>
        <div><dt>Objetivo</dt><dd>${escapeHtml(exercise.goal)}</dd></div>
        <div><dt>Requisitos</dt><dd><ol>${requirements}</ol></dd></div>
        <div><dt>Comprobaciones</dt><dd><ol>${tests}</ol></dd></div>
        <div><dt>Solución HTML</dt><dd><pre>${escapeHtml(exercise.solutionHtml)}</pre></dd></div>
        <div><dt>Solución CSS</dt><dd><pre>${escapeHtml(exercise.solutionCss)}</pre></dd></div>
      </dl>
    `;
    elements.teacherContent.appendChild(card);
  });
}

function copyTeacherKey() {
  const lines = [];
  exercises.forEach((exercise) => {
    lines.push(`${exercise.code} · ${exercise.title}`);
    lines.push(`Objetivo: ${exercise.goal}`);
    lines.push("Requisitos:");
    exercise.requirements.forEach((requirement) => lines.push(`- ${requirement}`));
    lines.push("Comprobaciones:");
    exercise.tests.forEach((test) => lines.push(`- ${test.label}`));
    lines.push("Solución HTML:");
    lines.push(exercise.solutionHtml);
    lines.push("Solución CSS:");
    lines.push(exercise.solutionCss);
    lines.push("");
  });
  copyText(lines.join("\n"), "Clave copiada.");
}

function clearStorage() {
  const confirmed = window.confirm("¿Seguro que quieres borrar todo el progreso guardado en este navegador");
  if (!confirmed) {
    return;
  }
  localStorage.removeItem(STORAGE_KEY);
  state = createEmptyState();
  lastResults = [];
  dirty = false;
  alert("Progreso local borrado.");
  showLoginScreen();
}

function openHelpDialog() {
  if (typeof elements.helpDialog.showModal === "function") {
    elements.helpDialog.showModal();
  } else {
    alert("Edita el HTML y el CSS, actualiza la vista previa y pulsa comprobar.");
  }
}

function ensureProgress(code) {
  if (!state.progress[code]) {
    const exercise = exerciseMap[code];
    state.progress[code] = {
      html: exercise.initialHtml,
      css: exercise.initialCss,
      savedAt: null,
      lastCheckedAt: null,
      completed: false,
      completedAt: null,
      deliveryCode: "",
      lastResults: []
    };
  }
}

function getCurrentProgress() {
  ensureProgress(activeExercise.code);
  return state.progress[activeExercise.code];
}

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!stored || typeof stored !== "object") {
      return createEmptyState();
    }
    return {
      activeCode: stored.activeCode || "",
      progress: stored.progress && typeof stored.progress === "object" ? stored.progress : {}
    };
  } catch (error) {
    return createEmptyState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function createEmptyState() {
  return {
    activeCode: "",
    progress: {}
  };
}

function normalizeCode(value) {
  return String(value || "").trim().toUpperCase().replace(/\s+/g, "");
}

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeCss(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/\s*([:;{},()])\s*/g, "$1")
    .trim();
}

function normalizeMarkup(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/\s+/g, "")
    .trim();
}

function cssEscape(value) {
  if (window.CSS && typeof window.CSS.escape === "function") {
    return window.CSS.escape(value);
  }
  return String(value).replace(/"/g, "\\\"");
}

function hasVisibleColor(value) {
  const normalized = String(value || "").replace(/\s+/g, "").toLowerCase();
  return Boolean(
    normalized &&
      normalized !== "transparent" &&
      normalized !== "rgba(0,0,0,0)" &&
      normalized !== "rgba(0,0,0,0.0)"
  );
}

function hasChosenTextColor(value) {
  const normalized = String(value || "").replace(/\s+/g, "").toLowerCase();
  return Boolean(
    normalized &&
      normalized !== "rgb(0,0,0)" &&
      normalized !== "rgb(34,34,34)" &&
      normalized !== "rgba(0,0,0,0)"
  );
}

function buildDeliveryCode(code, total, html, css) {
  const hash = simpleHash(`${code}|${total}|${html}|${css}`);
  return `OK-${code}-${total}-${hash}`;
}

function simpleHash(text) {
  let hash = 0;
  for (let index = 0; index < text.length; index += 1) {
    hash = (hash * 31 + text.charCodeAt(index)) >>> 0;
  }
  return hash.toString(36).toUpperCase().slice(0, 6).padStart(6, "0");
}

function formatDate(iso) {
  if (!iso) {
    return "";
  }
  return new Intl.DateTimeFormat("es-ES", {
    dateStyle: "short",
    timeStyle: "medium"
  }).format(new Date(iso));
}

function setLoginMessage(text, type) {
  elements.loginMessage.textContent = text;
  elements.loginMessage.className = `message ${type || ""}`.trim();
}

function setResult(text, type) {
  elements.resultBox.textContent = text;
  elements.resultBox.className = `result-box ${type || ""}`.trim();
}

function setSavedStatus(text) {
  elements.savedStatus.textContent = text;
}

async function copyText(text, successMessage) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      fallbackCopy(text);
    }
    alert(successMessage);
  } catch (error) {
    fallbackCopy(text);
    alert(successMessage);
  }
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-1000px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
