class NaveEspacial {
    //Atributos
    nome;
    #estaVoando;
    constructor(nome) {
        this.nome = nome;
        this.#estaVoando = false;
    }
    // Métodos
    voar() {
        if (!this.#estaVoando) {
            this.#estaVoando = true;
        }
        return `${this.nome} está voando pelo espaço 🚀`;
    }

    pousar() {
        if (this.#estaVoando) {
            this.#estaVoando = false;
        }
    }

    receberInfo() {
        return this.#estaVoando ? ' sim ' : ' Não ';
    }
}

// Outra Classe
class NaveJedi extends NaveEspacial {
    constructor(nome, mestre) {
        super(nome);
        this.mestre = mestre;
    }
    ativarHiperespaco() {
        return `${this.nome} entrou no hiperespaço sob o comando de mestre ${this.mestre}`
    }
}



// Objeto (instanciando ou transformando um algo da vida real)
const minhaNave = new NaveJedi('Starfighter', 'Yoda');

console.log(minhaNave.voar());
console.log(minhaNave.ativarHiperespaco());
