// Interface de dados usada para representar cada item do catálogo.
// Ela define a estrutura dos indicadores relacionados à Plataforma Nilo Peçanha.
export interface IndicadorPNP {
  id: number;
  nome: string;
  eixo: string;
  categoria: string;
  descricao: string;
  fonte: string;
}