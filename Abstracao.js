class NaveEspacial {
    constructor(nome) {
        this.nome = nome;
        this.estaVoando = false;
    }

    voar() {
        if (!this.estaVoando) {
            this.estaVoando = true;
        }
        return `${this.nome} está voando pelo espaço 🚀`;
    }

    pousar() {
        if (this.estaVoando) {
            this.estaVoando = false;
        }
    }
}

// Objeto (instanciando ou transformando um algo da vida real)
const minhaNave = new NaveEspacial('Millennium Falcon');
const navinha = new NaveEspacial('x-Wing');

console.log(minhaNave);
console.log(minhaNave.voar());

console.log('--------');
console.log(navinha.voar());
console.log(`Está voando?${minhaNave.estaVoando ? 'Sim ' : 'Não '}`);

console.log('--------');
navinha.pousar();
console.log(`Está voando?${navinha.estaVoando ? ' Sim ' : ' Não '}`);
