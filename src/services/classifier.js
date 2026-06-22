function classificarProduto(descricao) {
  const d = descricao.toLowerCase();

  if (
    d.includes("cabo") ||
    d.includes("fio") ||
    d.includes("disjuntor") ||
    d.includes("tomada")
  ) {
    return "Elétrico";
  }

  if (
    d.includes("cano") ||
    d.includes("torneira") ||
    d.includes("bomba") ||
    d.includes("hidrául")
  ) {
    return "Hidráulico";
  }

  if (
    d.includes("madeira") ||
    d.includes("porta") ||
    d.includes("móvel") ||
    d.includes("marcenaria")
  ) {
    return "Marcenaria";
  }

  if (d.includes("tinta") || d.includes("verniz")) {
    return "Pintura";
  }

  return "Outros";
}

module.exports = { classificarProduto };