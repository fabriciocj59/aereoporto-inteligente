class PortaoEmbarque {
    constructor(nome, embarque, localEmbarque) {
        this.nome = nome;
        this.embarque = embarque;
        this.localEmbarque = localEmbarque;
        this.estaNoEmbarque = false; 
    }

    realizarCheckInSeguranca() {
        this.estaNoEmbarque = true;
        console.log(`dirigao-se ao embarque ${this.nome}`);
    }

     corrigirNome(novoNome) {
        this.nome = novoNome;
        console.log(`nome do embarque ${this.nome}`);
    }

}