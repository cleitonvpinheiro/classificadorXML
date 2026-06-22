# 📊 Classificador de Notas Fiscais XML

Sistema completo para leitura, processamento e classificação automática de notas fiscais eletrônicas (NF-e) a partir de arquivos XML.

O sistema extrai produtos, valores e fornecedores, classifica automaticamente os itens e permite exportação para Excel.

---

## 🚀 Funcionalidades

- 📂 Leitura automática de arquivos XML (NF-e)
- 🏢 Identificação de fornecedor
- 📦 Extração de produtos
- 💰 Conversão de valores para Real (R$)
- 🧠 Classificação automática (Elétrico, Hidráulico, etc.)
- 📊 Visualização no frontend
- 📤 Exportação para Excel (.xlsx)

---

## 🏗️ Estrutura do Projeto


xml-classificador/
│
├── backend/
│ ├── src/
│ │ ├── services/
│ │ │ ├── processXML.js
│ │ │ └── exportExcel.js
│ │ ├── index.js
│ │
│ ├── xmls/
│ ├── output/
│ ├── package.json
│
├── frontend/
│ ├── index.html
│ ├── app.js
│ ├── style.css


---

## ⚙️ Tecnologias Utilizadas

### Backend
- Node.js
- Express
- fast-xml-parser
- ExcelJS
- Multer

### Frontend
- HTML
- CSS
- JavaScript (Vanilla)

---

## 📦 Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/xml-classificador.git
cd xml-classificador
2. Instalar dependências do backend
cd backend
npm install
▶️ Como Executar
🔧 Backend
node src/index.js

Servidor rodando em:

http://localhost:3001
🌐 Frontend

Você precisa rodar o frontend via servidor.

Opção 1 (recomendado):
cd frontend
npx serve

Ou use a extensão Live Server no VSCode.

Acesse:

http://localhost:3000
📂 Como Usar
Coloque os arquivos XML na pasta:
backend/xmls/
Acesse o frontend no navegador
Clique em:

👉 Processar XML

Visualize os dados na tabela
Clique em:

👉 Exportar Excel

📊 Estrutura dos Dados

Exemplo de retorno da API:

{
  "fornecedor": "Empresa LTDA",
  "produto": "Cabo Flexível",
  "valor": 150,
  "valorFormatado": "R$ 150,00",
  "categoria": "Elétrico"
}
🧠 Classificação de Produtos

A classificação é feita automaticamente com base na descrição:

Palavra-chave	Categoria
cabo, fio	Elétrico
torneira	Hidráulico
madeira	Marcenaria
tinta	Pintura
📤 Exportação Excel

O sistema gera automaticamente um arquivo:

backend/output/relatorio.xlsx

Com as colunas:

Fornecedor
Produto
Valor
Categoria
⚠️ Observações
O sistema aceita apenas XML de NF-e padrão
Valores são tratados e convertidos para formato brasileiro (R$)
Campos ausentes no XML são tratados automaticamente
🚀 Melhorias Futuras
Upload de XML via frontend
Dashboard com gráficos
Banco de dados (PostgreSQL)
Autenticação de usuários
Classificação com IA
Multi-empresa (SaaS)
👨‍💻 Autor

Cleiton Pinheiro

📄 Licença

MIT


---

Se quiser deixar ainda mais forte (nível portfólio premium), posso te montar:

- :contentReference[oaicite:0]{index=0}  
- :contentReference[oaicite:1]{index=1}  
- :contentReference[oaicite:2]{index=2}  

Só falar 👍
