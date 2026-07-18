const form = document.getElementById("registro-form");
const stepIndicator = document.getElementById("step-indicator");
const step1 = document.getElementById("step-1");
const step2 = document.getElementById("step-2");
const nextButton = document.getElementById("next-step");
const prevButton = document.getElementById("prev-step");

const fields = {
  email: {
    input: document.getElementById("email"),
    error: document.getElementById("email-error"),
    events: ["blur", "input"],
  },
  contrasena: {
    input: document.getElementById("contrasena"),
    error: document.getElementById("contrasena-error"),
    events: ["blur", "input"],
  },
  pais: {
    input: document.getElementById("pais"),
    error: document.getElementById("pais-error"),
    events: ["blur", "change"],
  },
  telefono: {
    input: document.getElementById("telefono"),
    error: document.getElementById("telefono-error"),
    events: ["blur", "input"],
  },
};

function clearState(input) {
  input.classList.remove(
    "border-rose-400",
    "focus:border-rose-400",
    "focus:ring-rose-400/40",
    "border-emerald-400",
    "focus:border-emerald-400",
    "focus:ring-emerald-400/40"
  );
}

function setFieldState(input, errorElement, isValid) {
  clearState(input);

  if (isValid) {
    input.classList.add(
      "border-emerald-400",
      "focus:border-emerald-400",
      "focus:ring-emerald-400/40"
    );
    errorElement.classList.add("hidden");
    return;
  }

  input.classList.add(
    "border-rose-400",
    "focus:border-rose-400",
    "focus:ring-rose-400/40"
  );
  errorElement.classList.remove("hidden");
}

function validateField(fieldKey) {
  const field = fields[fieldKey];
  const isValid = field.input.checkValidity();
  setFieldState(field.input, field.error, isValid);
  return isValid;
}

function validateGroup(fieldKeys) {
  return fieldKeys.every((key) => validateField(key));
}

function goToStep(stepNumber) {
  const showStep1 = stepNumber === 1;
  step1.classList.toggle("hidden", !showStep1);
  step2.classList.toggle("hidden", showStep1);
  stepIndicator.textContent = showStep1 ? "Paso 1 de 2" : "Paso 2 de 2";
}

Object.keys(fields).forEach((key) => {
  const { input, error, events } = fields[key];

  events.forEach((eventName) => {
    input.addEventListener(eventName, () => {
      if (eventName === "blur" || !error.classList.contains("hidden")) {
        validateField(key);
      }
    });
  });
});

nextButton.addEventListener("click", () => {
  const step1Valid = validateGroup(["email", "contrasena"]);
  if (!step1Valid) {
    return;
  }

  goToStep(2);
  fields.pais.input.focus();
});

prevButton.addEventListener("click", () => {
  goToStep(1);
  fields.email.input.focus();
});

form.addEventListener("submit", (event) => {
  const step2Valid = validateGroup(["pais", "telefono"]);
  if (!step2Valid) {
    event.preventDefault();
    return;
  }

  const step1Valid = validateGroup(["email", "contrasena"]);
  if (!step1Valid) {
    event.preventDefault();
    goToStep(1);
  }
});
