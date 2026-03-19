class Bagagem {
    constructor(nomeDono, numero, tamanho) {
        this.nomeDono = nomeDono;
        this.numero = numero;
        this.tamanho = tamanho;
        this.estaNoEmbarque = false; 
    }

    realizarCheckInSeguranca() {
        this.estaNoEmbarque = true;
        console.log(`Bagagem ${this.numero} passou pelo Raio-X e está na área de embarque.`);
    }

     corrigirNome(novoNome) {
        this.nomeDono = novoNome;
        console.log(`Nome do dono atualizado para: ${this.nomeDono}`);
    }

}