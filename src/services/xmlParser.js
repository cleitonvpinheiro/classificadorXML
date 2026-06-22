const { XMLParser } = require("fast-xml-parser");
const { classificarProduto } = require("./classifier");

const parser = new XMLParser({
  ignoreAttributes: false,
});

function extrairDados(xmlString) {
  const json = parser.parse(xmlString);

  try {
    const nfe = json.nfeProc?.NFe?.infNFe;

    if (!nfe) return [];

    const fornecedor = nfe.emit?.xNome || "Desconhecido";

    let itens = nfe.det || [];

    if (!Array.isArray(itens)) {
      itens = [itens];
    }

    return itens.map((item) => {
      const produto = item.prod?.xProd || "Produto não identificado";
      const valor = parseFloat(item.prod?.vProd || 0);

      return {
        fornecedor,
        produto,
        valor,
        categoria: classificarProduto(produto),
      };
    });
  } catch (err) {
    console.error("Erro ao parsear XML:", err.message);
    return [];
  }
}

module.exports = { extrairDados };