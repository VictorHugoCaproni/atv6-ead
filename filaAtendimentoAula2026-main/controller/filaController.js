import Atendimento from "../model/Atendimento.js";
import { obterDataAtual, obterHoraAtual } from "../utils/utils.js";
import Fila from "../model/Fila.js";
const minhaFila = new Fila(5);
window.adicionarElemento = function () {

  const nomeInput = document.getElementById("txtnovoNome");
  const cpfInput = document.getElementById("txtcpf");

  if (nomeInput.value === "" || cpfInput.value === "") {
    alert("Preencha nome e CPF");
    return;
  }

  const atendimento = new Atendimento(
    nomeInput.value,
    cpfInput.value
  );

  if (minhaFila.enqueue(atendimento)) {

    mostrarFila();

    nomeInput.value = "";
    cpfInput.value = "";

    nomeInput.focus();

  } else {

    alert("Fila cheia!");

  }

}

function mostrarFila(){

  const filaElemento = document.getElementById("listFila");

  filaElemento.innerHTML = "";

  for (let item of minhaFila) {

    const listItem = document.createElement("li");

    listItem.textContent =
      item.nome +
      " - CPF: " +
      item.cpf +
      " (" +
      item.data +
      " " +
      item.hora +
      ")";

    filaElemento.appendChild(listItem);

  }

}

window.removerElemento = function (){

  let removido = minhaFila.dequeue();

  if(removido === null){

    alert("Fila vazia");

  } else {

    alert(
      "Atendido: " +
      removido.nome +
      "\nCPF: " +
      removido.cpf +
      "\nData: " +
      removido.data +
      "\nHora: " +
      removido.hora
    );

    mostrarFila();

  }

}
window.buscarElemento = function (){

  const busca = document.getElementById("txtnovoNome");

  let encontrado = false;

  for(let item of minhaFila){

    if(busca.value === item.nome){

      alert(
        "Encontrado:\n" +
        item.nome +
        " - CPF: " +
        item.cpf
      );

      encontrado = true;

    }

  }

  if(!encontrado)
    alert("Pessoa não está na fila");

}


