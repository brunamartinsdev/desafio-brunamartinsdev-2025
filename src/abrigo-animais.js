class AbrigoAnimais {
  constructor() {
    this.animais = {
      REX: { nome: "REX", tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      MIMI: { nome: "MIMI", tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      FOFO: { nome: "FOFO", tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      ZERO: { nome: "ZERO", tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      BOLA: { nome: "BOLA", tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      BEBE: { nome: "BEBE", tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      LOCO: { nome: "LOCO", tipo: "jabuti", brinquedos: ["SKATE", "RATO"] }
    };

  }

  // Normaliza entradas do usuário: divide a string em itens separados por vírgula, remove espaços extras e converte tudo para maiúsculo
  normalizarEntrada(texto) {
    return texto.split(",").map((item) => item.trim().toUpperCase()).filter((item) => item.length > 0);
  }

  // Verifica se a lista de brinquedos da pessoa contém os brinquedos do animal na ordem correta, mesmo que intercalados, regra para cães e gatos.
  verificaPreferencia(brinquedosPessoa, brinquedosAnimal) {
    let i = 0;

    for (const brinquedo of brinquedosPessoa) {
      if (brinquedo === brinquedosAnimal[i]) {
        i++;
      }

      if (i === brinquedosAnimal.length) {
        break;
      }
    }

    return i === brinquedosAnimal.length;
  }

  // Regra especial para Loco: a pessoa deve ter todos os brinquedos que o Loco gosta e já deve adotar pelo menos outro animal
  verificaLoco(brinquedosPessoa, brinquedosAnimal, qtAnimaisPessoa) {
    for (const brinquedo of brinquedosAnimal) {
      if (!brinquedosPessoa.includes(brinquedo)) {
        return false;
      }
    }

    return qtAnimaisPessoa >= 1;
  }

  // Validações
  validarAnimais(animaisOrdem) {
    // Verifica duplicados
    for (let i = 0; i < animaisOrdem.length; i++) {
      for (let j = i + 1; j < animaisOrdem.length; j++) {
        if (animaisOrdem[i] === animaisOrdem[j]) return false;
      }
    }

    // Verifica se cada animal existe
    for (const nome of animaisOrdem) {
      if (!this.animais[nome]) return false;
    }

    return true;
  }

  validarBrinquedos(pessoa) {
    // Cria uma lista de todos os brinquedos válidos
    const todosBrinquedos = [];
    for (const animalNome in this.animais) {
      const animal = this.animais[animalNome];
      for (const brinquedo of animal.brinquedos) {
        if (!todosBrinquedos.includes(brinquedo)) todosBrinquedos.push(brinquedo);
      }
    }

    // Checa se a pessoa tem brinquedo inválido
    for (const brinquedo of pessoa) {
      if (!todosBrinquedos.includes(brinquedo)) return false;
    }

    // Checa duplicados na lista da pessoa
    for (let i = 0; i < pessoa.length; i++) {
      for (let j = i + 1; j < pessoa.length; j++) {
        if (pessoa[i] === pessoa[j]) return false;
      }
    }

    return true;
  }

  // Decisão de adoção
  decidirAdocao(animal, pessoaElegivel1, pessoaElegivel2, qtAnimais1, qtAnimais2, brinquedosReservados1, brinquedosReservados2) {
    let destino;

    if (pessoaElegivel1 && pessoaElegivel2) {
      destino = "abrigo";
    } else if (pessoaElegivel1) {
      destino = "pessoa 1";
      qtAnimais1++;
      if (animal.tipo === "gato") brinquedosReservados1.push(...animal.brinquedos);
    } else if (pessoaElegivel2) {
      destino = "pessoa 2";
      qtAnimais2++;
      if (animal.tipo === "gato") brinquedosReservados2.push(...animal.brinquedos);
    } else {
      destino = "abrigo";
    }

    const nomeFormatado = animal.nome.charAt(0) + animal.nome.slice(1).toLowerCase();
    return { destino, nomeFormatado, qtAnimais1, qtAnimais2 };
  }

  // Método principal
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const pessoa1 = this.normalizarEntrada(brinquedosPessoa1);
    const pessoa2 = this.normalizarEntrada(brinquedosPessoa2);
    const animaisOrdem = this.normalizarEntrada(ordemAnimais);

    if (!this.validarAnimais(animaisOrdem)) return { erro: "Animal inválido" };
    if (!this.validarBrinquedos(pessoa1) || !this.validarBrinquedos(pessoa2)) return { erro: "Brinquedo inválido" };

    const resultado = [];
    let qtAnimais1 = 0;
    let qtAnimais2 = 0;
    let brinquedosReservados1 = [];
    let brinquedosReservados2 = [];

    const outrosAnimais = animaisOrdem.filter(nome => nome !== "LOCO");
    const loco = animaisOrdem.includes("LOCO") ? ["LOCO"] : [];

    for (const nome of outrosAnimais) {
      const animal = this.animais[nome];

      let pessoaElegivel1 = false;
      let pessoaElegivel2 = false;

      if (qtAnimais1 < 3) pessoaElegivel1 = this.verificaPreferencia(pessoa1, animal.brinquedos);

      if (qtAnimais2 < 3) pessoaElegivel2 = this.verificaPreferencia(pessoa2, animal.brinquedos);

      if (animal.tipo === "gato") {
        // verifica se algum brinquedo do gato já foi reservado pela pessoa 1
        for (const brinquedo of animal.brinquedos) {
          if (brinquedosReservados1.includes(brinquedo)) {
            pessoaElegivel1 = false;
            break; 
          }
        }

        // verifica se algum brinquedo do gato já foi reservado pela pessoa 2
        for (const brinquedo of animal.brinquedos) {
          if (brinquedosReservados2.includes(brinquedo)) {
            pessoaElegivel2 = false;
            break;
          }
        }

        if (pessoaElegivel1 && pessoaElegivel2) {
          pessoaElegivel1 = pessoaElegivel2 = false;
        }
      }

      const { destino, nomeFormatado, qtAnimais1: q1, qtAnimais2: q2 } = this.decidirAdocao(
        animal, pessoaElegivel1, pessoaElegivel2, qtAnimais1, qtAnimais2, brinquedosReservados1, brinquedosReservados2
      );

      qtAnimais1 = q1;
      qtAnimais2 = q2;
      resultado.push(`${nomeFormatado} - ${destino}`);
    }

    for (const nome of loco) {
      const animal = this.animais[nome];

      let pessoaElegivel1 = this.verificaLoco(pessoa1, animal.brinquedos, qtAnimais1);
      let pessoaElegivel2 = this.verificaLoco(pessoa2, animal.brinquedos, qtAnimais2);

      const { destino, nomeFormatado, qtAnimais1: q1, qtAnimais2: q2 } = this.decidirAdocao(
        animal, pessoaElegivel1, pessoaElegivel2, qtAnimais1, qtAnimais2, brinquedosReservados1, brinquedosReservados2
      );

      qtAnimais1 = q1;
      qtAnimais2 = q2;
      resultado.push(`${nomeFormatado} - ${destino}`);
    }

return { lista: resultado.sort((a, b) => {
  const nomeA = a.split(" - ")[0].toUpperCase();
  const nomeB = b.split(" - ")[0].toUpperCase();
  return nomeA.localeCompare(nomeB);
})};

  }
}

export { AbrigoAnimais as AbrigoAnimais };