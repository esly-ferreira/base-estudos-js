const orcamento = {
  nomeCliente: "Esly",
  modeloCarro: "Celta 2007",
  clienteFiel: false,
  taxaMaodeObra: 120,
  itens: [],

  // Verifica se o cliente tem direito ao bônus
  mostrarBonus(valorTotal) {
    const ganhaCheckup = this.clienteFiel || valorTotal >= 400;

    const textoBonus = ganhaCheckup ? "Calibragem e fluidos grátis" : "Nenhum";

    console.log(
      `${this.nomeCliente} (${this.modeloCarro}) - Bônus: ${textoBonus}`,
    );
  },
};

// ==========================================
// 1. ADICIONAR ITENS AO ORÇAMENTO
// ==========================================

function adicionarItem(nome, tipo, precoTexto) {
  const precoConvertido = Number(precoTexto);

  // Impede preços inválidos ou negativos
  if (!Number.isFinite(precoConvertido) || precoConvertido < 0) {
    console.log("Preço inválido!");
    return;
  }

  // Valida o tipo do item
  if (tipo !== "servico" && tipo !== "peca") {
    console.log("Tipo de item inválido!");
    return;
  }

  orcamento.itens.push({
    nome,
    tipo,
    preco: precoConvertido,
  });
}

// Adicionando os itens
adicionarItem("Troca de óleo", "servico", "85.50");
adicionarItem("Filtro de óleo", "peca", "80");
adicionarItem("Alinhamento", "servico", "90");

// ==========================================
// 2. CALCULAR SUBTOTAL DOS ITENS
// ==========================================

function calcularSubtotal() {
  let subtotal = 0;

  orcamento.itens.forEach((item) => {
    subtotal += item.preco;
  });

  return subtotal;
}

// ==========================================
// 3. VERIFICAR SE EXISTE ALGUMA PEÇA
// ==========================================

function temPecaNoOrcamento() {
  let qtdPeca = 0;

  for (let i = 0; i < orcamento.itens.length; i++) {
    if (orcamento.itens[i].tipo === "peca") {
      qtdPeca++;
    }
  }

  return qtdPeca;
}

// ==========================================
// 4. CALCULAR VALORES DO ORÇAMENTO
// ==========================================

const totalItens = calcularSubtotal();

const totalComMaoDeObra = totalItens + orcamento.taxaMaodeObra;

// ==========================================
// 5. DESCONTO DE FIDELIDADE
// ==========================================

function descontosIguais(descontoFiel, cupomAplicado) {
  if (descontoFiel === cupomAplicado.desconto) {
    return "Descontos iguais";
  } else {
    return "Descontos Diferentes";
  }
}

function calcularDescontoFidelidade(valorTotal, ehFiel) {
  let desconto = 0;

  if (!ehFiel) {
    return 0;
  }

  if (valorTotal >= 200) {
    const taxaFidelidade = 0.1;

    desconto = valorTotal * taxaFidelidade;
  }

  return desconto;
}

// ==========================================
// 6. CALCULAR CUPOM
// ==========================================

function adicionarCupom(valorTotal) {
  if (valorTotal >= 500) {
    return {
      nome: "OFICINA15",
      desconto: valorTotal * 0.15,
    };
  } else if (valorTotal >= 300) {
    return {
      nome: "OFICINA10",
      desconto: valorTotal * 0.1,
    };
  } else if (valorTotal >= 150) {
    return {
      nome: "OFICINA5",
      desconto: valorTotal * 0.05,
    };
  } else {
    return {
      nome: "Nenhum",
      desconto: 0,
    };
  }
}

// ==========================================
// 7. CALCULAR OS DESCONTOS
// ==========================================

// Primeiro calculamos os dois descontos
const descontoFiel = calcularDescontoFidelidade(
  totalComMaoDeObra,
  orcamento.clienteFiel,
);

// IMPORTANTE:
// Antes de comparar os descontos, precisamos
// criar a variável cupomAplicado.

const cupomAplicado = adicionarCupom(totalComMaoDeObra);

// ==========================================
// 8. ESCOLHER O MAIOR DESCONTO
// ==========================================

let descontoAplicado = 0;
let nomeDesconto = "Nenhum";

// Compara os dois descontos e escolhe o maior
if (descontoFiel > cupomAplicado.desconto) {
  descontoAplicado = descontoFiel;
  nomeDesconto = "Fidelidade";
} else if (cupomAplicado.desconto > descontoFiel) {
  descontoAplicado = cupomAplicado.desconto;
  nomeDesconto = cupomAplicado.nome;
} else {
  descontoAplicado = descontoFiel;
  nomeDesconto = "Descontos iguais";
}

// ==========================================
// 9. CALCULAR VALOR FINAL
// ==========================================

// Math.max impede que o valor fique negativo
const valorFinal = Math.max(0, totalComMaoDeObra - descontoAplicado);

// ==========================================
// 10. CALCULAR FORMA DE PAGAMENTO
// ==========================================

function calcularPagamento(valorFinal, formaPagamento, parcelas = 1) {
  let totalAPagar = valorFinal;
  let detalhes = "";

  switch (formaPagamento) {
    case "pix":
      totalAPagar = valorFinal * 0.95;
      detalhes = "À vista no Pix (5% OFF extra)";
      break;

    case "debito":
      detalhes = "À vista no Débito";
      break;

    case "credito": {
      // Validação da quantidade de parcelas
      if (!Number.isInteger(parcelas) || parcelas < 1 || parcelas > 12) {
        return {
          totalAPagar: valorFinal,
          detalhes: "Quantidade de parcelas inválida",
        };
      }

      // Acima de 3 parcelas, acrescenta 5%
      totalAPagar = parcelas > 3 ? valorFinal * 1.05 : valorFinal;

      const valorParcela = totalAPagar / parcelas;

      const textoJuros = parcelas > 3 ? "com juros" : "sem juros";

      detalhes = `${parcelas}x de R$ ${valorParcela.toFixed(2)} (${textoJuros})`;

      break;
    }

    default:
      return {
        totalAPagar: valorFinal,
        detalhes: "Forma de pagamento inválida",
      };
  }

  return {
    totalAPagar,
    detalhes,
  };
}

// ==========================================
// 11. DEFINIR PAGAMENTO
// ==========================================

const pagamento = calcularPagamento(valorFinal, "credito", 1);

// ==========================================
// 12. EXIBIR RELATÓRIO
// ==========================================

console.log("========== ORÇAMENTO ==========");

console.log(`Cliente: ${orcamento.nomeCliente}`);
console.log(`Veículo: ${orcamento.modeloCarro}`);

console.log("--------------------------------");

console.log(`Valor dos itens: R$ ${totalItens.toFixed(2)}`);

console.log(`Mão de obra: R$ ${orcamento.taxaMaodeObra.toFixed(2)}`);

console.log(`Total com mão de obra: R$ ${totalComMaoDeObra.toFixed(2)}`);

console.log("--------------------------------");

console.log(`Desconto fidelidade: R$ ${descontoFiel.toFixed(2)}`);

console.log(`Desconto do cupom: R$ ${cupomAplicado.desconto.toFixed(2)}`);

console.log(`Desconto escolhido: ${nomeDesconto}`);

console.log(`Desconto aplicado: R$ ${descontoAplicado.toFixed(2)}`);

console.log("--------------------------------");

console.log(`Valor final: R$ ${valorFinal.toFixed(2)}`);

console.log(`Pagamento: ${pagamento.detalhes}`);

console.log(`Total a pagar: R$ ${pagamento.totalAPagar.toFixed(2)}`);

console.log("--------------------------------");

// Verifica o bônus do cliente
orcamento.mostrarBonus(totalComMaoDeObra);

// Verifica se existe alguma peça
console.log(`Quantidade peças no orcamento: ${temPecaNoOrcamento()}`);

console.log(descontosIguais(descontoFiel, cupomAplicado.desconto));

console.log("================================");
