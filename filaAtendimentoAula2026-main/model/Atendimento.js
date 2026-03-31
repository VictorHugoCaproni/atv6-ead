
import {
    obterDataAtual,
    obterHoraAtual
} from "../utils/utils.js";

class Atendimento {

    constructor(nome, cpf) {

        this.nome = nome;
        this.cpf = cpf;
        this.data = obterDataAtual();
        this.hora = obterHoraAtual();

    }

}


export default Atendimento;