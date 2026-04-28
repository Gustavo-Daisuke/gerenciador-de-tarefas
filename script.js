let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
let filtroAtual = "todas";

const input = document.getElementById("inputTarefa");

input.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    adicionarTarefa();
  }
});

function salvar() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function renderizar() {
  const lista = document.getElementById("listaTarefas");
  const contador = document.getElementById("contador");

  lista.innerHTML = "";

  let tarefasFiltradas = tarefas.filter(t => {
    if (filtroAtual === "pendentes") return !t.concluida;
    if (filtroAtual === "concluidas") return t.concluida;
    return true;
  });

  tarefasFiltradas.forEach((tarefa, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span onclick="toggle(${index})" class="${tarefa.concluida ? 'concluida' : ''}">
        ${tarefa.texto}
      </span>
      <button onclick="remover(${index})">❌</button>
    `;

    lista.appendChild(li);
  });

  const pendentes = tarefas.filter(t => !t.concluida).length;
  contador.innerText = `Tarefas pendentes: ${pendentes}`;
}

function adicionarTarefa() {
  if (input.value === "") return;

  tarefas.push({
    texto: input.value,
    concluida: false
  });

  input.value = "";
  salvar();
  renderizar();
}

function toggle(index) {
  tarefas[index].concluida = !tarefas[index].concluida;
  salvar();
  renderizar();
}

function remover(index) {
  tarefas.splice(index, 1);
  salvar();
  renderizar();
}

function filtrar(tipo) {
  filtroAtual = tipo;
  renderizar();
}

function limparConcluidas() {
  tarefas = tarefas.filter(t => !t.concluida);
  salvar();
  renderizar();
}

renderizar();