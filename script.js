const STORAGE_KEY = 'priorizaai_tarefas_v1';

let tarefas = carregarTarefas();
let proximoId = tarefas.reduce((max, t) => Math.max(max, t.id + 1), 0);

lucide.createIcons();

function carregarTarefas() {
  try {
    const salvo = localStorage.getItem(STORAGE_KEY);
    const lista = salvo ? JSON.parse(salvo) : [];
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}

function salvarTarefas() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tarefas));
  } catch {
    // ignora falha caso o navegador bloqueie localStorage
  }
}

function adicionarTarefa() {
  const inputTexto = document.getElementById('inputTarefa');
  const inputData = document.getElementById('inputData');
  const texto = inputTexto.value.trim();
  const data = inputData.value;

  if (!texto || !data) {
    alert('Preencha todos os campos!');
    return;
  }

  tarefas.push({
    id: proximoId++,
    texto,
    data,
    concluida: false
  });

  salvarTarefas();
  inputTexto.value = '';
  inputData.value = '';
  mostrarTarefas();
}

document.getElementById('inputTarefa').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    adicionarTarefa();
  }
});

function mostrarTarefas() {
  const lista = document.getElementById('listaTarefas');
  const semTarefas = document.getElementById('semTarefas');
  const contador = document.getElementById('contador');

  lista.replaceChildren();

  const total = tarefas.length;
  const concluidas = tarefas.filter((t) => t.concluida).length;

  if (total === 0) {
    semTarefas.style.display = 'block';
    contador.textContent = '0 tarefas';
    return;
  }

  semTarefas.style.display = 'none';
  contador.textContent = `${concluidas} de ${total} concluída(s)`;

  const ordenadas = [...tarefas].sort((a, b) => {
    if (a.concluida !== b.concluida) return a.concluida ? 1 : -1;
    return String(a.data).localeCompare(String(b.data));
  });

  for (const tarefa of ordenadas) {
    const partesData = String(tarefa.data).split('-');
    const dataFormatada = partesData.length === 3
      ? `${partesData[2]}/${partesData[1]}/${partesData[0]}`
      : tarefa.data;

    const div = document.createElement('div');
    div.className = 'tarefa';

    const btnCheck = document.createElement('button');
    btnCheck.className = 'btnCheck';
    if (tarefa.concluida) {
      btnCheck.style.background = '#3b82f6';
      btnCheck.style.borderColor = '#3b82f6';
      const iconCheck = document.createElement('i');
      iconCheck.setAttribute('data-lucide', 'check');
      iconCheck.style.cssText = 'width:14px;height:14px;color:#fff;';
      btnCheck.appendChild(iconCheck);
    }
    btnCheck.addEventListener('click', () => {
      const alvo = tarefas.find((t) => t.id === tarefa.id);
      if (alvo) alvo.concluida = !alvo.concluida;
      salvarTarefas();
      mostrarTarefas();
    });

    const spanTexto = document.createElement('span');
    spanTexto.className = tarefa.concluida ? 'textoTarefa concluida' : 'textoTarefa';
    spanTexto.textContent = tarefa.texto;

    const spanData = document.createElement('span');
    spanData.className = 'dataTarefa';
    if (tarefa.concluida) spanData.style.opacity = '0.5';
    spanData.textContent = dataFormatada;

    const btnDeletar = document.createElement('button');
    btnDeletar.className = 'btnDeletar';
    const iconDel = document.createElement('i');
    iconDel.setAttribute('data-lucide', 'x');
    iconDel.style.cssText = 'width:16px;height:16px;color:#e11d48;';
    btnDeletar.appendChild(iconDel);
    btnDeletar.addEventListener('click', () => {
      tarefas = tarefas.filter((t) => t.id !== tarefa.id);
      salvarTarefas();
      mostrarTarefas();
    });

    div.append(btnCheck, spanTexto, spanData, btnDeletar);
    lista.appendChild(div);
  }

  lucide.createIcons();
}

mostrarTarefas();
