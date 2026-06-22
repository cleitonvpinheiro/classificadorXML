const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const { processXMLFolder } = require("./services/processXML");
const { exportToExcel } = require("./services/exportExcel");

const app = express();

// Cria a pasta uploads caso não exista
const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configuração do Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage });

app.use(cors());
app.use(express.json());

// Processar XMLs
app.get("/api/process", (req, res) => {
  try {
    const data = processXMLFolder();

    res.json(data);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Erro ao processar XMLs",
    });
  }
});

// Upload de múltiplos XMLs
app.post("/api/upload", upload.array("xmls"), (req, res) => {
  console.log("Arquivos recebidos:");

  console.log(req.files);


  if (!req.files || req.files.length === 0) {

    return res.status(400).json({
      erro: "Nenhum arquivo recebido"
    });

  }


  res.json({
    success: true,
    quantidade: req.files.length,
    arquivos: req.files.map(file => file.originalname)
  });

});

// Exportar Excel
app.get("/api/export", async (req, res) => {
  try {
    const filePath = await exportToExcel();

    res.download(filePath);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Erro ao exportar Excel",
    });
  }
});

app.listen(5001, () => {
  console.log("🚀 Backend rodando na porta 5001");
  console.log(`📂 Pasta de uploads: ${uploadDir}`);
});