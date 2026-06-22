function agruparDados(lista) {
  const resultado = {};

  lista.forEach((item) => {
    if (!resultado[item.fornecedor]) {
      resultado[item.fornecedor] = {
        total: 0,
        categorias: {},
        itens: [],
      };
    }

    resultado[item.fornecedor].total += item.valor;

    if (!resultado[item.fornecedor].categorias[item.categoria]) {
      resultado[item.fornecedor].categorias[item.categoria] = 0;
    }

    resultado[item.fornecedor].categorias[item.categoria] += item.valor;

    resultado[item.fornecedor].itens.push(item);
  });

  return resultado;
}

module.exports = { agruparDados };