class TorreControle {
    constructor(nome, altura, localizacao) {
        this.nome = nome;
        this.altura = altura;
        this.localizacao = localizacao;
    }

    realizarCheckInSeguranca() {
        this.torreControle = true;
        console.log(` ${this.nome} permite decolar`);
    }

     corrigirNome(novoNome) {
        this.nome = novoNome;
        console.log(`Nome atualizado para: ${this.nome}`);
    }

}