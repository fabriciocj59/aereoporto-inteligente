class Aviacao {
    constructor(nome, aviao, horarioVoo, destino) {
        this.nome = nome;
        this.aviao = aviao;
        this.horarioVoo = horarioVoo;
        this.destino = destino;
        this.estaNoEmbarque = false; 
    }

    realizarCheckInSeguranca() {
        this.estaNoEmbarque = true;
        console.log(`avião ${this.nome} chegou`);
    }

}