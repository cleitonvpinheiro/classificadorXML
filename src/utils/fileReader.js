const fs = require("fs");
const path = require("path");

function listarArquivosXML(pasta) {
  const arquivos = fs.readdirSync(pasta);

  return arquivos
    .filter((file) => file.endsWith(".xml"))
    .map((file) => path.join(pasta, file));
}

function lerArquivo(filePath) {
  return fs.readFileSync(filePath, "utf-8");
}

module.exports = {
  listarArquivosXML,
  lerArquivo,
};