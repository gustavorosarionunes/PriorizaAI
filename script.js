var tarefas = [];
var proximoId = 0;

lucide.createIcons();

function adicionarTarefa() {
  var texto = document.getElementById('inputTarefa').value.trim();
  var data = document.getElementById('inputData').value;

  if (texto == '' || data == '') {
    alert('Preencha todos os campos!');
    return;
  }

  var novaTarefa = {
    id: proximoId,
    texto: texto,
    data: data,
    concluida: false
  };

  proximoId++;
  tarefas.push(novaTarefa);

  document.getElementById('inputTarefa').value = '';
  document.getElementById('inputData').value = '';

  console.log('tarefa adicionada:', novaTarefa);

  mostrarTarefas();
}

// deixa apertar enter no input de texto tambem
document.getElementById('inputTarefa').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    adicionarTarefa();
  }
});

function mostrarTarefas() {
  var lista = document.getElementById('listaTarefas');
  var semTarefas = document.getElementById('semTarefas');
  var contador = document.getElementById('contador');

  lista.innerHTML = '';

  var total = tarefas.length;
  var concluidas = 0;

  for (var i = 0; i < tarefas.length; i++) {
    if (tarefas[i].concluida == true) {
      concluidas++;
    }
  }

  if (total == 0) {
    semTarefas.style.display = 'block';
    contador.textContent = '0 tarefas';
    return;
  }

  semTarefas.style.display = 'none';
  contador.textContent = concluidas + ' de ' + total + ' concluída(s)';

  // ordena: pendentes primeiro, depois por data
  var ordenadas = tarefas.slice();
  ordenadas.sort(function(a, b) {
    if (a.concluida != b.concluida) {
      if (a.concluida) return 1;
      return -1;
    }
    return new Date(a.data) - new Date(b.data);
  });

  for (var j = 0; j < ordenadas.length; j++) {
    var tarefa = ordenadas[j];

    var partesData = tarefa.data.split('-');
    var dataFormatada = partesData[2] + '/' + partesData[1] + '/' + partesData[0];

    var div = document.createElement('div');
    div.className = 'tarefa';

    var checkStyle = tarefa.concluida
      ? 'background:#3b82f6; border-color:#3b82f6;'
      : '';

    var textoClasse = tarefa.concluida ? 'textoTarefa concluida' : 'textoTarefa';

    var dataOpacity = tarefa.concluida ? 'opacity:0.5;' : '';

    div.innerHTML =
      '<button class="btnCheck" style="' + checkStyle + '">' +
        (tarefa.concluida ? '<i data-lucide="check" style="width:14px;height:14px;color:#fff;"></i>' : '') +
      '</button>' +
      '<span class="' + textoClasse + '">' + tarefa.texto + '</span>' +
      '<span class="dataTarefa" style="' + dataOpacity + '">' + dataFormatada + '</span>' +
      '<button class="btnDeletar"><i data-lucide="x" style="width:16px;height:16px;color:#e11d48;"></i></button>';

    // uso closure pra nao perder o id dentro do loop
    // aprendi isso no youtube pq tava sempre pegando o id errado
    (function(idAtual) {
      div.querySelector('.btnCheck').addEventListener('click', function() {
        for (var k = 0; k < tarefas.length; k++) {
          if (tarefas[k].id == idAtual) {
            tarefas[k].concluida = !tarefas[k].concluida;
            break;
          }
        }
        mostrarTarefas();
      });

      div.querySelector('.btnDeletar').addEventListener('click', function() {
        var novaLista = [];
        for (var k = 0; k < tarefas.length; k++) {
          if (tarefas[k].id != idAtual) {
            novaLista.push(tarefas[k]);
          }
        }
        tarefas = novaLista;
        mostrarTarefas();
      });
    })(tarefa.id);

    lista.appendChild(div);
  }

  lucide.createIcons();
}

mostrarTarefas();