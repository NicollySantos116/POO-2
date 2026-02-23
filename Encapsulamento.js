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

// Objeto (instanciando ou transformando um algo da vida real)
const minhaNave = new NaveEspacial('Millennium Falcon');

console.log(minhaNave);
console.log(minhaNave.voar());

console.log('--------');
minhaNave.nome = 'Topzera de Nave';
console.log(minhaNave);

console.log('--------');
minhaNave.pousar();
console.log(`Está voando?${minhaNave.estaVoando ? ' Sim ' : ' Não '}`);

console.log('--------');
console.log(`Está voando?${minhaNave.receberInfo()}`);
