// Navegación entre las tres pantallas de segmentos
const navButtons = document.querySelectorAll(".nav-btn");
const screens = document.querySelectorAll(".screen");

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.screen;

    navButtons.forEach((b) => {
      const isCurrent = b === btn;
      b.classList.toggle("active", isCurrent);
      b.setAttribute("aria-pressed", String(isCurrent));
    });

    screens.forEach((sec) => {
      sec.classList.toggle("active", sec.id === targetId);
    });
  });
});

// Diseño inclusivo: alternar alto contraste / modo oscuro
const toggleContrastBtn = document.getElementById("toggle-contrast");
toggleContrastBtn.addEventListener("click", () => {
  const enabled = document.body.classList.toggle("high-contrast");
  toggleContrastBtn.setAttribute("aria-pressed", String(enabled));
});

// =========================================================================
// PANTALLA 1: UNIVERSITARIOS Y RECIÉN EGRESADOS
// =========================================================================
const btnSendCv = document.getElementById("btn-send-cv");
const btnResetCv = document.getElementById("btn-reset-cv");
const cvStatusBox = document.getElementById("cv-status-box");

btnSendCv.addEventListener("click", () => {
  const name = document.getElementById("cv-candidate-name").value.trim() || "Postulante";
  const role = document.getElementById("cv-role-select").value;
  const time = new Date().toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" });

  cvStatusBox.innerHTML = `
    <strong>Confirmado (${time}):</strong> Tu CV fue registrado correctamente para
    <em>${role}</em> a nombre de <strong>${name}</strong>. No necesitas enviarlo de nuevo.
  `;
});

btnResetCv.addEventListener("click", () => {
  cvStatusBox.textContent = "Estado actual: Aún no has enviado tu CV en esta sesión.";
});

// Glosario interactivo de tecnicismos
const glossaryDefinitions = {
  "entry-level": "<strong>Entry-level:</strong> Puesto inicial o de entrada, pensado para estudiantes o personas con poca experiencia previa.",
  "kpi": "<strong>KPIs:</strong> Indicadores clave para medir si una tarea o meta se está cumpliendo.",
  "hibrida": "<strong>Modalidad híbrida:</strong> Combina días de trabajo presencial con días de trabajo remoto/desde casa."
};

const glossaryPanel = document.getElementById("glossary-panel");
document.querySelectorAll(".glossary-term").forEach((termBtn) => {
  termBtn.addEventListener("click", () => {
    const key = termBtn.dataset.term;
    glossaryPanel.innerHTML = glossaryDefinitions[key] || "Definición no disponible.";
  });
});

document.getElementById("btn-save-s1-offer").addEventListener("click", () => {
  document.getElementById("s1-feedback").textContent =
    "Convocatoria guardada en tu perfil con fecha límite visible (20/12/2026).";
});

// Asistente IA Segmento 1 con control del usuario
const recommendationsByArea = {
  datos: [
    { skill: "Hojas de cálculo y tablas dinámicas", reason: "Base común en vacantes junior de análisis y soporte." },
    { skill: "SQL básico y limpieza de datos", reason: "Te acerca a roles de analista en formación." }
  ],
  producto: [
    { skill: "Wireframes y pruebas con usuarios", reason: "Clave para roles trainee de UX y diseño digital." },
    { skill: "Redacción de casos de uso", reason: "Ayuda a traducir necesidades en requisitos claros." }
  ],
  gestion: [
    { skill: "Seguimiento de tareas y cronogramas", reason: "Útil para coordinación de proyectos iniciales." },
    { skill: "Comunicación y documentación clara", reason: "Facilita el trabajo entre áreas." }
  ]
};

let aiS1Paused = false;
const s1RecList = document.getElementById("s1-recommendations-list");
const s1InterestSelect = document.getElementById("s1-interest-select");

function renderS1Recommendations() {
  if (aiS1Paused) {
    s1RecList.innerHTML = `
      <div class="rec-item">
        <strong>Asistente IA pausado por el usuario.</strong>
        <p class="muted-sm">Puedes reactivarlo o elegir tus cursos y áreas manualmente.</p>
      </div>
    `;
    return;
  }

  const area = s1InterestSelect.value;
  const items = recommendationsByArea[area] || [];
  s1RecList.innerHTML = items
    .map(
      (item) => `
      <div class="rec-item">
        <span class="ai-badge">Sugerencia IA</span>
        <h4>${item.skill}</h4>
        <p class="muted-sm">${item.reason}</p>
      </div>
    `
    )
    .join("");
}

document.getElementById("btn-update-s1-rec").addEventListener("click", () => {
  aiS1Paused = false;
  document.getElementById("btn-pause-ai-s1").setAttribute("aria-pressed", "false");
  document.getElementById("btn-pause-ai-s1").textContent = "Pausar sugerencia automática IA";
  renderS1Recommendations();
});

document.getElementById("btn-pause-ai-s1").addEventListener("click", (e) => {
  aiS1Paused = !aiS1Paused;
  e.currentTarget.setAttribute("aria-pressed", String(aiS1Paused));
  e.currentTarget.textContent = aiS1Paused
    ? "Reactivar sugerencia automática IA"
    : "Pausar sugerencia automática IA";
  renderS1Recommendations();
});

document.getElementById("toggle-ai-s1").addEventListener("click", (e) => {
  const panel = document.getElementById("ai-s1-panel");
  const isHidden = panel.classList.toggle("hidden");
  e.currentTarget.setAttribute("aria-expanded", String(!isHidden));
});

renderS1Recommendations();

// =========================================================================
// PANTALLA 2: PROFESIONALES CON EXPERIENCIA
// =========================================================================
const offersData = [
  {
    title: "Analista Senior de Producto Digital",
    modality: "Híbrido",
    salary: 7200,
    aiSuggested: true,
    note: "Coincide con tu experiencia y rango salarial."
  },
  {
    title: "Especialista en Operaciones",
    modality: "Remoto",
    salary: 5800,
    aiSuggested: false,
    note: "Modalidad remota y beneficios de capacitación."
  },
  {
    title: "Consultor de Mejora Continua",
    modality: "Presencial",
    salary: 6600,
    aiSuggested: false,
    note: "Enfoque en optimización de procesos y métricas."
  }
];

const filterModality = document.getElementById("filter-modality");
const filterSalary = document.getElementById("filter-salary");
const aiHighlightS2 = document.getElementById("ai-highlight-s2");
const s2OffersList = document.getElementById("s2-offers-list");
const s2Progress = document.getElementById("s2-progress");

function renderS2Offers() {
  const mod = filterModality.value;
  const minSal = Number(filterSalary.value);
  const showAiHighlight = aiHighlightS2.checked;

  s2Progress.textContent = "Mostrando resultados filtrados según tus criterios actuales...";

  const filtered = offersData.filter((offer) => {
    const okMod = mod === "todas" || offer.modality === mod;
    const okSal = offer.salary >= minSal;
    return okMod && okSal;
  });

  if (filtered.length === 0) {
    s2OffersList.innerHTML = `<div class="offer-card">No hay vacantes con ese filtro. Ajusta la modalidad o el salario.</div>`;
    return;
  }

  s2OffersList.innerHTML = filtered
    .map((offer) => {
      const highlightClass = offer.aiSuggested && showAiHighlight ? "highlighted-ai" : "";
      const badge =
        offer.aiSuggested && showAiHighlight
          ? `<span class="ai-badge">Sugerida por IA (sin auto-selección)</span>`
          : "";
      return `
        <div class="offer-card ${highlightClass}">
          ${badge}
          <strong>${offer.title}</strong>
          <p class="muted-sm">${offer.modality} · S/ ${offer.salary.toLocaleString("es-PE")} — ${offer.note}</p>
        </div>
      `;
    })
    .join("");
}

filterModality.addEventListener("change", renderS2Offers);
filterSalary.addEventListener("change", renderS2Offers);
aiHighlightS2.addEventListener("change", renderS2Offers);
renderS2Offers();

// Detalles expandibles del checklist + validación previa
document.querySelectorAll(".toggle-detail").forEach((btn) => {
  btn.addEventListener("click", () => {
    const detail = btn.nextElementSibling;
    detail.classList.toggle("hidden");
  });
});

const reqChecks = document.querySelectorAll(".req-check");
const checklistWarning = document.getElementById("checklist-warning");

function updateChecklistStatus() {
  const total = reqChecks.length;
  const checkedCount = Array.from(reqChecks).filter((c) => c.checked).length;
  const missing = total - checkedCount;

  if (missing === 0) {
    checklistWarning.textContent = "Todos los requisitos indispensables están marcados. Puedes iniciar tu postulación.";
  } else {
    checklistWarning.textContent = `Falta marcar ${missing} requisito(s) indispensable(s). Puedes revisarlo antes o continuar bajo tu control.`;
  }
}

reqChecks.forEach((c) => c.addEventListener("change", updateChecklistStatus));
updateChecklistStatus();

document.getElementById("btn-start-apply").addEventListener("click", () => {
  const checkedCount = Array.from(reqChecks).filter((c) => c.checked).length;
  document.getElementById("s2-apply-feedback").textContent =
    `Postulación iniciada con ${checkedCount}/${reqChecks.length} requisitos validados por ti.`;
});

// =========================================================================
// PANTALLA 3: CAMBIO DE SECTOR LABORAL
// =========================================================================
document.getElementById("btn-autofill-s3").addEventListener("click", () => {
  document.getElementById("s3-name").value = "Diego Mendoza";
  document.getElementById("s3-current-role").value = "Coordinación de atención y operaciones (5 años)";
  document.getElementById("s3-target-sector").value = "Tecnología y Producto Digital";
  document.getElementById("s3-autofill-msg").textContent =
    "Datos autocompletados desde tu perfil previo. Puedes editar cualquier campo antes de guardar.";
});

document.getElementById("btn-save-s3-profile").addEventListener("click", () => {
  const sector = document.getElementById("s3-target-sector").value.trim() || "Sin definir";
  document.getElementById("s3-autofill-msg").textContent =
    `Avance guardado. Sector objetivo actual: ${sector}.`;
});

const s3SectorResults = document.getElementById("s3-sector-results");

document.getElementById("btn-suggest-sectors").addEventListener("click", () => {
  const skillsText = document.getElementById("s3-skills-input").value.trim();
  s3SectorResults.innerHTML = `
    <div class="sector-card highlighted-ai">
      <span class="ai-badge">Sugerencia IA (basada en tus habilidades)</span>
      <h4>Operaciones Digitales y CX</h4>
      <p class="muted-sm">Criterio usado: "${skillsText}". Tú decides si postular o explorar otros rubros.</p>
      <button type="button" class="btn-secondary mt-8 choose-sector-btn" data-sector="Operaciones Digitales y CX">
        Elegir este sector
      </button>
    </div>
    <div class="sector-card">
      <h4>Analítica de Negocio / Soporte</h4>
      <p class="muted-sm">Aprovecha tu trato con usuarios y análisis de datos operativos.</p>
      <button type="button" class="btn-secondary mt-8 choose-sector-btn" data-sector="Analítica de Negocio / Soporte">
        Elegir este sector
      </button>
    </div>
  `;

  document.querySelectorAll(".choose-sector-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("s3-target-sector").value = btn.dataset.sector;
      document.getElementById("s3-autofill-msg").textContent =
        `Seleccionaste "${btn.dataset.sector}" como sector objetivo.`;
    });
  });
});

document.getElementById("btn-clear-ai-s3").addEventListener("click", () => {
  s3SectorResults.innerHTML = `
    <div class="sector-card">
      <strong>Sugerencias IA ocultas.</strong>
      <p class="muted-sm">Escribe o edita directamente tu "Sector objetivo" a la izquierda sin seguir sugerencias automáticas.</p>
    </div>
  `;
});

document.getElementById("btn-save-privacy").addEventListener("click", () => {
  const rec = document.getElementById("privacy-recruiters").checked ? "Activo" : "Desactivado";
  const men = document.getElementById("privacy-mentors").checked ? "Activo" : "Desactivado";
  document.getElementById("privacy-feedback").textContent =
    `Preferencias guardadas → Reclutadores en postulaciones: ${rec} | Mentores: ${men}.`;
});