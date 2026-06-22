const ExcelJS = require("exceljs");
const path = require("path");
const fs = require("fs");

const { processXMLFolder } = require("./processXML");


async function exportToExcel() {

  const data = processXMLFolder();


  const workbook = new ExcelJS.Workbook();

  const sheet = workbook.addWorksheet("Relatório");


  sheet.columns = [
    { header: "Nota", key: "nota", width: 10 },
    { header: "Fornecedor", key: "fornecedor", width: 40 },
    { header: "Produto", key: "produto", width: 70 },
    { header: "Valor", key: "valorFormatado", width: 15 },
    { header: "Categoria", key: "categoria", width: 20 },
  ];


  data.forEach((item) => {
    sheet.addRow(item);
  });


  const output = path.join(__dirname, "../../output");


  if (!fs.existsSync(output)) {
    fs.mkdirSync(output, {
      recursive: true
    });
  }


  const filePath = path.join(
    output,
    "relatorio.xlsx"
  );


  await workbook.xlsx.writeFile(filePath);
  moverXMLProcessados();


  return filePath;
}

function moverXMLProcessados(){

  const origem = path.join(
    __dirname,
    "../uploads"
  );


  const destino = path.join(
    __dirname,
    "../processados"
  );


  if(!fs.existsSync(destino)){

    fs.mkdirSync(destino,{
      recursive:true
    });

  }


  const arquivos = fs.readdirSync(origem)
    .filter(file => file.endsWith(".xml"));


  arquivos.forEach(file => {


    fs.renameSync(

      path.join(origem,file),

      path.join(destino,file)

    );


  });

}


module.exports = { exportToExcel };