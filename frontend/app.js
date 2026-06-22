const API = "http://10.41.1.82:5001/api";

function importarXML() {
  document.getElementById("xmlFiles").click();
}

document.getElementById("xmlFiles").addEventListener("change", async (e) => {
  const files = e.target.files;

  if (!files.length) {
    return;
  }

  const formData = new FormData();

  for (const file of files) {
    formData.append("xmls", file);
  }

  try {
    const response = await fetch(`${API}/upload`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Falha no upload");
    }

    const result = await response.json();

    alert(
      `${result.quantidade} XML(s) importado(s) com sucesso!`
    );

    const listaArquivos = document.getElementById("listaArquivos");

    if (listaArquivos) {
      listaArquivos.innerHTML = result.arquivos
        .map((arquivo) => `📄 ${arquivo}`)
        .join("<br>");
    }
  } catch (error) {
    console.error(error);
    alert("Erro ao importar XML.");
  }
});

async function processar() {
  try {
    const res = await fetch(`${API}/process`);

    if (!res.ok) {
      throw new Error("Erro ao processar XMLs");
    }

    const data = await res.json();

    const tbody = document.getElementById("table");
    tbody.innerHTML = "";

    data.forEach((item) => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${item.nota || ""}</td>
        <td>${item.fornecedor || ""}</td>
        <td>${item.produto || ""}</td>
        <td>${item.valorFormatado || ""}</td>
        <td>${item.categoria || ""}</td>
      `;

      tbody.appendChild(tr);
    });
  } catch (error) {
    console.error(error);
    alert("Erro ao processar XMLs.");
  }
}

function exportar() {
  window.open(`${API}/export`, "_blank");
}