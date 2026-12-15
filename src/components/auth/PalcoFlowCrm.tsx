import { LoginStage, type StageCard } from "./LoginStage";
import { MARCA } from "@/config/marca";

/** Nome do produto que aparece com o logo nas telas de acesso. */
export const PRODUTO_ACESSO = MARCA.nome;

/** Só o 3º card aparece no palco (etapas reais do funil); os 2 primeiros não são exibidos. */
const CARDS: [StageCard, StageCard, StageCard] = [
  { rotulo: "Vendas em 30 dias", valor: 482.6, formato: "moeda-mil", sub: "18,4% vs. mês anterior", delta: true },
  { rotulo: "Conversas atendidas", valor: 11920, formato: "inteiro", sub: "WhatsApp, Instagram e e-mail · 90 dias" },
  { rotulo: "Etapas do funil", valor: 5, formato: "inteiro" },
];

/** O palco navy da direita com os textos do Flow CRM, o mesmo nas três telas de acesso. */
export function PalcoFlowCrm() {
  return (
    <LoginStage
      titulo="Cada conversa vira negócio. Cada negócio, receita."
      lead="WhatsApp, Instagram e e-mail atendidos pela IA, num funil que a equipe inteira enxerga."
      cards={CARDS}
    />
  );
}
