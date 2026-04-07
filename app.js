function parseNumber(value) {
  if (typeof value !== "string") return NaN;
  const normalized = value.trim().replace(",", ".");
  if (normalized === "") return NaN;
  return Number(normalized);
}

function roundTo(value, decimals = 6) {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

function formatNumber(value) {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat("es-ES", {
    maximumFractionDigits: 6,
  }).format(roundTo(value));
}

function calculatePercentage({ mode, percentage, baseValue }) {
  if (!Number.isFinite(percentage) || !Number.isFinite(baseValue)) {
    return { error: "entrada_invalida" };
  }

  switch (mode) {
    case "porcentaje_de_x": {
      const result = (percentage / 100) * baseValue;
      return {
        result,
        formula: `${percentage}% de ${baseValue} = (${percentage} / 100) × ${baseValue}`,
      };
    }

    case "a_de_x_en_porcentaje": {
      if (baseValue === 0) {
        return { error: "division_por_cero" };
      }
      const result = (percentage / baseValue) * 100;
      return {
        result,
        formula: `${percentage} de ${baseValue} = (${percentage} / ${baseValue}) × 100`,
      };
    }

    case "x_mas_porcentaje": {
      const result = baseValue * (1 + percentage / 100);
      return {
        result,
        formula: `${baseValue} + ${percentage}% = ${baseValue} × (1 + ${percentage}/100)`,
      };
    }

    case "x_menos_porcentaje": {
      const result = baseValue * (1 - percentage / 100);
      return {
        result,
        formula: `${baseValue} - ${percentage}% = ${baseValue} × (1 - ${percentage}/100)`,
      };
    }

    default:
      return { error: "modo_invalido" };
  }
}

function initCalculator() {
  const form = document.getElementById("percentage-form");
  const modeSelect = document.getElementById("mode");
  const percentageInput = document.getElementById("percentage");
  const baseInput = document.getElementById("base-value");
  const percentLabel = document.getElementById("percent-label");
  const baseLabel = document.getElementById("base-label");
  const resultValue = document.getElementById("result-value");
  const formulaValue = document.getElementById("formula-value");
  const errorEl = document.getElementById("error-message");
  const copyBtn = document.getElementById("copy-btn");
  const clearBtn = document.getElementById("clear-btn");

  if (typeof window.TomSelect === "function") {
    new window.TomSelect(modeSelect, {
      create: false,
      sortField: [{ field: "$order", direction: "asc" }],
      maxOptions: 10,
      dropdownParent: "body",
      controlInput: null,
      render: {
        no_results: () => '<div class="no-results">Sin resultados</div>',
      },
    });
  }

  function updateLabels() {
    if (modeSelect.value === "a_de_x_en_porcentaje") {
      percentLabel.textContent = "Valor A";
      baseLabel.textContent = "Valor X";
    } else {
      percentLabel.textContent = "Porcentaje (A)";
      baseLabel.textContent = "Valor base (X)";
    }
  }

  function resetView() {
    resultValue.textContent = "0";
    formulaValue.textContent = "Aún no hay cálculo.";
  }

  function runCalculation(event) {
    if (event) event.preventDefault();
    const percentage = parseNumber(percentageInput.value);
    const baseValue = parseNumber(baseInput.value);
    const mode = modeSelect.value;

    const calculation = calculatePercentage({ mode, percentage, baseValue });

    if (calculation.error) {
      if (calculation.error === "entrada_invalida") {
        errorEl.textContent = "Ingresa números válidos en ambos campos.";
      } else if (calculation.error === "division_por_cero") {
        errorEl.textContent = "No se puede dividir entre cero (X no puede ser 0).";
      } else {
        errorEl.textContent = "Selecciona un modo válido.";
      }
      resetView();
      return;
    }

    resultValue.textContent = formatNumber(calculation.result);
    formulaValue.textContent = `${calculation.formula} = ${formatNumber(
      calculation.result
    )}`;
    errorEl.textContent = "";
  }

  form.addEventListener("submit", runCalculation);
  modeSelect.addEventListener("change", () => {
    updateLabels();
    runCalculation();
  });

  percentageInput.addEventListener("input", runCalculation);
  baseInput.addEventListener("input", runCalculation);

  copyBtn.addEventListener("click", async () => {
    if (!navigator.clipboard) {
      errorEl.textContent = "Tu navegador no permite copiar automáticamente.";
      return;
    }
    const text = `Resultado: ${resultValue.textContent}\n${formulaValue.textContent}`;
    try {
      await navigator.clipboard.writeText(text);
      errorEl.textContent = "Resultado copiado al portapapeles.";
    } catch (_error) {
      errorEl.textContent = "No se pudo copiar el resultado.";
    }
  });

  clearBtn.addEventListener("click", () => {
    percentageInput.value = "";
    baseInput.value = "";
    errorEl.textContent = "";
    resetView();
    percentageInput.focus();
  });

  updateLabels();
  resetView();
}

if (typeof document !== "undefined") {
  initCalculator();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { parseNumber, calculatePercentage };
}
