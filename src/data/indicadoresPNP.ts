import type { IndicadorPNP } from "../types/indicador";

// Lista inicial de indicadores do catálogo.
// Estes dados simulam informações que poderiam ser tratadas e disponibilizadas
// pela aplicação Web proposta no TCC, usando a Plataforma Nilo Peçanha como fonte.
export const indicadoresIniciais: IndicadorPNP[] = [
  {
    id: 1,
    nome: "Matrículas Ativas",
    eixo: "Ensino",
    categoria: "Indicador Acadêmico",
    descricao:
      "Representa a quantidade de estudantes com matrícula ativa nas instituições da Rede Federal.",
    fonte: "Plataforma Nilo Peçanha",
  },
  {
    id: 2,
    nome: "Ingressantes",
    eixo: "Ensino",
    categoria: "Indicador de Acesso",
    descricao:
      "Indica o volume de novos estudantes que ingressaram em cursos ofertados pelas instituições.",
    fonte: "Plataforma Nilo Peçanha",
  },
  {
    id: 3,
    nome: "Concluintes",
    eixo: "Ensino",
    categoria: "Indicador de Resultado",
    descricao:
      "Apresenta a quantidade de estudantes que concluíram seus cursos em determinado período.",
    fonte: "Plataforma Nilo Peçanha",
  },
  {
    id: 4,
    nome: "Eficiência Acadêmica",
    eixo: "Gestão Educacional",
    categoria: "Indicador Estratégico",
    descricao:
      "Indicador utilizado para apoiar análises sobre permanência, conclusão e desempenho institucional.",
    fonte: "Plataforma Nilo Peçanha",
  },
];