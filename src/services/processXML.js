const fs = require("fs");
const path = require("path");
const { XMLParser } = require("fast-xml-parser");

const parser = new XMLParser({ ignoreAttributes: false });



function classificar(prod) {

  const d = String(prod)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");


  if (d.includes("aco") || d.includes("ferro") || d.includes("metal")) {
    return "Ferragens";
  }


  if (
    d.includes("madeira") ||
    d.includes("mdf") ||
    d.includes("estante") ||
    d.includes("armario") ||
    d.includes("balcao")
  ) {
    return "Marcenaria";
  }


  if (d.includes("vidro") || d.includes("espelho")) {
    return "Vidraçaria";
  }


  if (
    d.includes("cabo") ||
    d.includes("fio") ||
    d.includes("tomada") ||
    d.includes("lampada")
  ) {
    return "Elétrico";
  }


  if (
    d.includes("tubo") ||
    d.includes("torneira") ||
    d.includes("pvc")
  ) {
    return "Hidráulico";
  }


  if (
    d.includes("tinta") ||
    d.includes("verniz")
  ) {
    return "Pintura";
  }


  if (
    d.includes("tnt") ||
    d.includes("tecido")
  ) {
    return "Têxtil";
  }


  return "Outros";
}


function processXMLFolder() {

  const folder = path.join(__dirname, "../uploads");

  if (!fs.existsSync(folder)) return [];


  const files = fs.readdirSync(folder)
    .filter(file => file.endsWith(".xml"));


  let result = [];


  files.forEach((file) => {

    const xml = fs.readFileSync(
      path.join(folder, file),
      "utf-8"
    );


    const json = parser.parse(xml);


    const nfe = json?.nfeProc?.NFe?.infNFe;


    if (!nfe) return;


    const nota = nfe?.ide?.nNF || "Sem número";


    const fornecedor =
      nfe.emit?.xNome ||
      "Fornecedor não identificado";


    let itens = nfe.det || [];

    if (!Array.isArray(itens)) {
      itens = [itens];
    }


    itens.forEach((item) => {


      const prod =
        item?.prod?.xProd ||
        "Produto não identificado";


      const valor =
        Number(item?.prod?.vProd || 0);



      result.push({

        nota,

        fornecedor,

        produto: prod,

        valor,

        valorFormatado:
          valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
          }),

        categoria:
          classificar(prod)

      });


    });


  });


  return result;


}

module.exports = { processXMLFolder };