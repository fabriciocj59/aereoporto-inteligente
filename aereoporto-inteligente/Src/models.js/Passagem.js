class Passagem {
    constructor(numero, voo, horario, acento) {
        this.numero = numero;
        this.voo = voo;
        this.horario = horario;
        this.acento = acento;
        this.estaNoEmbarque = false; 
    }

    realizarCheckInSeguranca() {
        this.indentificacao = true;
        console.log(`numero ${this.numero} certificado`);
    }

     corrigirNome(seAcente) {
        this.seAcente = this.acento;
        console.log(`Nse acente na poltrona ${this.acento}`);
    }

}