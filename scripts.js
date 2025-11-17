// Seleção de elementos
const form = document.querySelector(".form");
const dateInput = document.getElementById("date");
const clientInput = document.getElementById("client");
const hoursList = document.getElementById("hours");

let selectedHour = null;

// Selecionar horário
hoursList.addEventListener("click", (event) => {
  const item = event.target;

  // Só permite clicar em horas disponíveis
  if (item.classList.contains("hour-available")) {
    // Remove seleção anterior
    document.querySelectorAll(".hour").forEach((h) => {
      h.classList.remove("selected");
    });

    // Marca como selecionado
    item.classList.add("selected");
    selectedHour = item.textContent.trim();
  }
});

// Ações ao enviar o formulário
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const date = dateInput.value;
  const client = clientInput.value.trim();

  // Validações
  if (!date) {
    alert("Selecione uma data!");
    return;
  }

  if (!selectedHour) {
    alert("Selecione um horário disponível!");
    return;
  }

  if (client === "") {
    alert("Digite o nome do cliente!");
    return;
  }

  // Verifica duplicidade (cliente não pode marcar horário já ocupado)
  if (isHourAlreadyBooked(date, selectedHour)) {
    alert("Esse horário já está agendado!");
    return;
  }

  // Cria agendamento
  createSchedule(date, selectedHour, client);

  alert("Agendamento realizado com sucesso!");

  form.reset();
  selectedHour = null;

  document.querySelectorAll(".hour").forEach((h) => {
    h.classList.remove("selected");
  });
});

// Armazena agendamentos em um objeto na memória
const schedules = {
  // Estrutura:
  // "2025-01-01": {
  //   "09:00": "João Silva"
  // }
};

// Checar duplicidade
function isHourAlreadyBooked(date, hour) {
  return schedules[date] && schedules[date][hour];
}

// Criar agendamento
function createSchedule(date, hour, client) {
  if (!schedules[date]) {
    schedules[date] = {};
  }

  schedules[date][hour] = client;

  const period = getPeriod(hour);
  const list = document.getElementById(`period-${period}`);

  const li = document.createElement("li");
  li.innerHTML = `
        <strong>${hour}</strong>
        <span>${client}</span>
        <img src="./src/assets/cancel.svg" class="cancel-icon" alt="Cancelar">
  `;

  // Cancelar agendamento
  li.querySelector(".cancel-icon").addEventListener("click", () => {
    delete schedules[date][hour];
    li.remove();
  });

  list.appendChild(li);
}

// Determinar período (manhã, tarde, noite)
function getPeriod(hour) {
  const h = Number(hour.split(":")[0]);

  if (h >= 9 && h <= 12) return "morning";
  if (h >= 13 && h <= 18) return "afternoon";
  return "night";
}
