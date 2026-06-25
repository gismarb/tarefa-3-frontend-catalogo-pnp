# Painel PNP Analytics - Componente React para TCC

Este projeto foi desenvolvido como atividade avaliativa da disciplina de Front-End, com o objetivo de criar um componente funcional em React, utilizando TypeScript e Bootstrap, relacionado ao projeto de TCC.

A proposta implementada é um painel experimental para visualização de indicadores ligados à Plataforma Nilo Peçanha, simulando uma futura interface de análise de dados do TCC.

---

## 1. Contexto da Atividade

A atividade solicita o desenvolvimento de um componente funcional em React que faça sentido dentro do projeto de TCC do estudante.

O componente deve aplicar os conceitos trabalhados em aula, incluindo:

- React;
- TypeScript;
- JSX;
- Componentes funcionais;
- Props;
- Interface TypeScript para tipagem das props;
- Bootstrap para layout e estilização;
- Renderização condicional;
- Organização do código em pasta `components`.

Também deve ser criado um arquivo `App.tsx`, responsável por exibir o componente desenvolvido.

---

## 2. Tema Relacionado ao TCC

O tema utilizado neste projeto é o TCC:

**Desenvolvimento de uma Aplicação Web para Ingestão, Tratamento e Disponibilização de Dados da Plataforma Nilo Peçanha**

A proposta do TCC consiste em desenvolver uma aplicação Web capaz de coletar, tratar, consolidar, analisar e disponibilizar dados da Plataforma Nilo Peçanha, permitindo a visualização de indicadores e informações úteis para análise educacional.

Neste projeto de Front-End, foi implementado um protótipo experimental de painel visual, representando como dados consolidados da PNP poderiam ser exibidos futuramente na aplicação.

---

## 3. Descrição da Solução Implementada

A solução implementada consiste em uma tela React chamada **Painel PNP Analytics**, composta por:

- Cabeçalho institucional;
- Cards de indicadores;
- Badges de status;
- Gráficos simples com barras horizontais;
- Rodapé acadêmico;
- Dados simulados no `App.tsx`.

Os dados utilizados são experimentais e declarados localmente, pois o TCC ainda está em fase inicial e não possui integração real com API, banco de dados ou processo de ingestão da PNP.

---

## 4. Tecnologias Utilizadas nesta Atividade

| Tecnologia | Uso no projeto |
|---|---|
| React | Criação da interface baseada em componentes |
| TypeScript | Tipagem das props, dados simulados e componentes |
| JSX | Estruturação visual dos elementos da interface |
| Bootstrap | Layout responsivo, cards, badges, grid, alertas e barras de progresso |
| CSS | Ajustes visuais personalizados e identidade visual |
| Vite | Criação, execução e build do projeto React com TypeScript |
| Git | Versionamento local do projeto |

> *Observação: as tecnologias acima dizem respeito à atividade de Front-End.*
> *O projeto completo do TCC poderá utilizar outras tecnologias, como back-end, API, banco de dados e processos de engenharia de dados.*

---

## 5. Requisitos da Atividade e Onde Foram Atendidos

| Requisito solicitado | Onde foi implementado |
|---|---|
| Escolher um componente relacionado ao TCC | Painel experimental de indicadores da PNP |
| Utilizar React com TypeScript | Projeto criado com Vite usando template `react-ts` |
| Utilizar JSX | Arquivos `App.tsx`, `IndicadorCard.tsx` e `GraficoBarraSimples.tsx` |
| Criar componente funcional | Componentes `IndicadorCard` e `GraficoBarraSimples` |
| Utilizar props | Dados enviados do `App.tsx` para os componentes |
| Tipar props com interface TypeScript | Interfaces `IndicadorCardProps` e `GraficoBarraSimplesProps` |
| Usar Bootstrap | Classes `container`, `row`, `col`, `card`, `badge`, `progress`, `alert`, entre outras |
| Aplicar renderização condicional | Badges por status e mensagem alternativa no gráfico sem dados |
| Criar `App.tsx` como ponto de entrada | Arquivo `src/App.tsx` |
| Organizar código em pasta `components` | Pasta `src/components` |
| Utilizar componente útil para o TCC | Painel visual de indicadores da Plataforma Nilo Peçanha |

---

## 6. Componentes Criados

### 6.1. `IndicadorCard.tsx`

Componente responsável por exibir cards de resumo dos indicadores.

Cada card recebe as seguintes props:

- `titulo`;
- `valor`;
- `descricao`;
- `status`.

O status pode ser:

- `atualizado`;
- `parcial`;
- `pendente`.

De acordo com o status recebido, o componente exibe um badge diferente, utilizando renderização condicional e classes do Bootstrap.

---

### 6.2. `GraficoBarraSimples.tsx`

Componente responsável por exibir gráficos simples de barras horizontais.

O componente recebe:

- `titulo`;
- `descricao`;
- `itens`.

Cada item do gráfico possui:

- `rotulo`;
- `valor`;
- `destaque`.

As barras são renderizadas dinamicamente a partir de um array de dados recebido por props.

---

## 7. Dados Simulados

Como o TCC ainda está em fase inicial, os dados apresentados no painel são simulados.

Eles representam uma possível estrutura futura de dados consolidados após etapas de:

- ingestão;
- tratamento;
- consolidação;
- análise;
- disponibilização.

Os dados simulados foram mantidos no arquivo:

```text
src/App.tsx
```

Essa decisão permite demonstrar os fundamentos de React, TypeScript, JSX e props sem depender de uma API ou banco de dados neste momento.

---

## 8. Estrutura do Projeto

```text
tarefa-2-frontend-painel-pnp/
├── public/
├── src/
│   ├── components/
│   │   ├── GraficoBarraSimples.tsx
│   │   └── IndicadorCard.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

> *Observação: Os artefatos, supracitados, indicam apenas a constituição principal (o projeto é composto de mais arquivos e pastas, não citados acima por que fazem parte do pacote, padrão, gerado pelo Vite).*

---

## 9. Como Executar o Projeto Localmente

### 1. Clonar o repositório

```bash
git clone https://github.com/gismarb/tarefa-2-frontend-painel-pnp.git
```

### 2. Acessar a pasta do projeto

```bash
cd tarefa-2-frontend-painel-pnp
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Executar em modo de desenvolvimento

```bash
npm run dev
```

Depois, acesse no navegador o endereço exibido pelo Vite, geralmente:

```text
http://localhost:5173
```

---

## 10. Gerar a Versão de Produção

Para gerar a versão final do projeto:

```bash
npm run build
```

Esse comando valida o TypeScript e gera os arquivos finais na pasta:

```text
dist/
```

Para testar a versão gerada:

```bash
npm run preview
```

---

## 11. Decisões de Desenvolvimento

Algumas decisões tomadas durante o desenvolvimento:

- Foi utilizado o template `react-ts` do Vite para trabalhar com React e TypeScript;
- O Bootstrap foi utilizado como principal recurso de layout e estilização;
- O cabeçalho e o rodapé foram mantidos diretamente no `App.tsx`, pois são elementos estruturais da tela e não precisam ser reutilizados neste momento;
- Os componentes reutilizáveis foram separados na pasta `src/components`;
- Os dados foram simulados diretamente no `App.tsx`, pois ainda não há integração com API ou banco de dados;
- Os gráficos foram implementados com JSX e Bootstrap, sem biblioteca externa de gráficos, para manter o foco nos fundamentos da aula;
- A paleta de cores foi alinhada com a landing page anterior do TCC, usando verde institucional como cor principal;
- Foram incluídos comentários explicativos no código para facilitar a leitura e demonstrar as decisões técnicas;
- A publicação foi realizada com GitHub Pages, utilizando o pacote `gh-pages` para enviar a pasta `dist` para a branch `gh-pages`.

---

## 12. Relação com a Aula

O projeto foi desenvolvido considerando os fundamentos abordados na aula sobre React, componentes, JSX, props e TypeScript.

Os principais conceitos aplicados foram:

- criação de componentes funcionais;
- uso de JSX para estruturar a interface;
- envio de dados por props;
- tipagem das props com interfaces TypeScript;
- reutilização de componentes;
- renderização condicional;
- organização do código em arquivos separados;
- uso do Bootstrap em conjunto com React.

---

## 13. Observação sobre o Projeto de TCC

Este projeto não representa a aplicação final do TCC.

Ele é um protótipo acadêmico criado para a atividade de Front-End, com o objetivo de demonstrar como uma futura interface do TCC poderia apresentar indicadores da Plataforma Nilo Peçanha.

A aplicação final poderá incluir:

- back-end;
- API;
- banco de dados;
- ingestão automatizada;
- tratamento e consolidação de dados;
- autenticação;
- dashboards mais completos;
- exportação de dados.

---

## 14. Autor

- Nome: Gismar Pereira Barbosa
- Curso: Pós-Graduação Especialização em Desenvolvimento Web e Mobile - IF Sudeste MG
- Semestre: 2026/1
- E-mail: gismar_barbosa@yahoo.com.br
- GitHub: https://github.com/gismarb
- LinkedIn: https://linkedin.com/in/gismar

---

## 15. Licença

Este projeto está licenciado sob os termos da licença MIT.

---

## 16. Página Publicada

O projeto também foi publicado utilizando GitHub Pages.

Acesse em:

https://gismarb.github.io/tarefa-2-frontend-painel-pnp/

Essa publicação permite visualizar o protótipo diretamente pelo navegador, sem necessidade de executar o projeto localmente.

---

## 17. Referências Técnicas

- React Docs: https://react.dev
- TypeScript Docs: https://www.typescriptlang.org/docs/
- Vite Docs: https://vite.dev
- Bootstrap Docs: https://getbootstrap.com
- Bootstrap Grid System: https://getbootstrap.com/docs/5.3/layout/grid/
- Bootstrap Cards: https://getbootstrap.com/docs/5.3/components/card/
- Bootstrap Badges: https://getbootstrap.com/docs/5.3/components/badge/
- Bootstrap Progress: https://getbootstrap.com/docs/5.3/components/progress/
- Repositório da aula: https://github.com/lucaslattari/tec_front_end---aula-4
- GitHub Pages - Configuring a publishing source: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- Vite - Static Deploy / GitHub Pages: https://vite.dev/guide/static-deploy
- gh-pages - npm package: https://www.npmjs.com/package/gh-pages
