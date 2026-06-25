# Catálogo Dinâmico de Indicadores PNP - React, Estado e Busca em Tempo Real

Este projeto foi desenvolvido como atividade avaliativa da disciplina de Front-End, com o objetivo de criar um catálogo dinâmico e interativo em React, utilizando TypeScript, Bootstrap, renderização de listas com `map()`, gerenciamento de estado com `useState`, eventos e busca em tempo real.

A proposta implementada é um catálogo experimental de indicadores relacionados à Plataforma Nilo Peçanha, simulando uma possível funcionalidade da futura aplicação Web do TCC.

---

## 1. Contexto da Atividade

A atividade solicita o desenvolvimento de um catálogo interativo em React que faça sentido dentro do domínio do projeto de TCC do estudante.

O catálogo deve aplicar os conceitos trabalhados em aula, incluindo:

- React;
- TypeScript;
- JSX;
- Componentes funcionais;
- Renderização dinâmica de listas com `map()`;
- Uso correto da propriedade `key`;
- Gerenciamento de estado com `useState`;
- Manipulação de eventos com `onChange` e `onClick`;
- Busca em tempo real com `filter()`;
- Interface TypeScript para definir a estrutura dos dados;
- Separação entre interface de dados e interface de props;
- Bootstrap para layout e estilização;
- Tratamento visual para o caso de nenhum item encontrado;
- Organização do código em pastas específicas.

Também deve ser criado um arquivo `App.tsx`, responsável por coordenar os estados principais da aplicação e renderizar os componentes desenvolvidos.

---

## 2. Tema Relacionado ao TCC

O tema utilizado neste projeto é o TCC:

**Desenvolvimento de uma Aplicação Web para Ingestão, Tratamento e Disponibilização de Dados da Plataforma Nilo Peçanha**

A proposta do TCC consiste em desenvolver uma aplicação Web capaz de coletar, tratar, consolidar, analisar e disponibilizar dados da Plataforma Nilo Peçanha, permitindo a visualização de indicadores e informações úteis para análise educacional.

Neste projeto de Front-End, foi implementado um protótipo experimental de catálogo de indicadores. A proposta simula uma funcionalidade que poderia existir na aplicação final do TCC, permitindo consultar, visualizar, adicionar e filtrar indicadores relacionados à PNP.

---

## 3. Descrição da Solução Implementada

A solução implementada consiste em uma tela React chamada **Catálogo Dinâmico de Indicadores PNP**, composta por:

- Cabeçalho com identificação de protótipo experimental;
- Lista inicial de indicadores relacionados à Plataforma Nilo Peçanha;
- Cards renderizados dinamicamente a partir de um array de dados;
- Campo de busca em tempo real pelo nome do indicador;
- Botão para adicionar indicadores simulados ao catálogo;
- Mensagem de alerta quando nenhum indicador corresponde à busca;
- Rodapé acadêmico;
- Dados simulados organizados em arquivo separado;
- Tipagem TypeScript para os dados do catálogo.

Os dados utilizados são experimentais e declarados localmente, pois o TCC ainda está em fase inicial e não possui integração real com API, banco de dados ou processo de ingestão da PNP.

---

## 4. Tecnologias Utilizadas nesta Atividade

| Tecnologia | Uso no projeto |
|---|---|
| React | Criação da interface baseada em componentes |
| TypeScript | Tipagem dos dados, estados, props e componentes |
| JSX | Estruturação visual dos elementos da interface |
| Bootstrap | Layout responsivo, cards, badges, botões, alertas e grid |
| CSS | Ajustes visuais personalizados e identidade visual |
| Vite | Criação, execução e build do projeto React com TypeScript |
| Git | Versionamento local do projeto |
| GitHub | Hospedagem do código-fonte do projeto |

> *Observação: as tecnologias acima dizem respeito à atividade de Front-End.*
> *O projeto completo do TCC poderá utilizar outras tecnologias, como back-end, API, banco de dados e processos de engenharia de dados.*

---

## 5. Requisitos da Atividade e Onde Foram Atendidos

| Requisito solicitado | Onde foi implementado |
|---|---|
| Escolher um catálogo relacionado ao TCC | Catálogo experimental de indicadores da PNP |
| Renderizar lista com pelo menos 4 itens iniciais | Arquivo `src/data/indicadoresPNP.ts` |
| Utilizar `map()` para renderização dinâmica | Renderização dos cards no arquivo `src/App.tsx` |
| Utilizar `key` com identificador único e estável | Uso de `key={indicador.id}` no `map()` |
| Gerenciar o array de itens com `useState` | Estado `indicadores` no arquivo `src/App.tsx` |
| Gerenciar o termo de busca com `useState` | Estado `searchTerm` no arquivo `src/App.tsx` |
| Implementar busca em tempo real | Componente `SearchBar` e filtro no `App.tsx` |
| Utilizar `filter()` para filtrar os itens | Constante `indicadoresFiltrados` no `App.tsx` |
| Manipular evento `onChange` | Campo de busca no componente `SearchBar.tsx` |
| Manipular evento `onClick` | Botão de adicionar indicador no `App.tsx` |
| Definir interface TypeScript para os dados | Interface `IndicadorPNP` em `src/types/indicador.ts` |
| Separar interface de dados e interface de props | Interfaces em `indicador.ts`, `IndicadorCard.tsx`, `SearchBar.tsx` e `EmptyState.tsx` |
| Usar Bootstrap | Classes `container`, `row`, `col`, `card`, `badge`, `btn`, `alert`, entre outras |
| Tratar caso sem resultado na busca | Componente `EmptyState.tsx` |
| Organizar código em pastas | Pastas `components`, `data` e `types` |

---

## 6. Componentes Criados

### 6.1. `IndicadorCard.tsx`

Componente responsável por exibir os dados de cada indicador em formato de card.

Cada card recebe uma prop chamada `indicador`, tipada com a interface `IndicadorPNP`.

O componente exibe:

- nome do indicador;
- eixo;
- categoria;
- descrição;
- fonte dos dados.

Esse componente demonstra o uso de props, componentização e separação entre dados e apresentação visual.

---

### 6.2. `SearchBar.tsx`

Componente responsável pelo campo de busca do catálogo.

O componente recebe:

- `searchTerm`: texto atualmente digitado pelo usuário;
- `onSearchChange`: função enviada pelo `App.tsx` para atualizar o estado da busca.

O campo utiliza o evento `onChange` para capturar a digitação do usuário em tempo real.

Essa abordagem permite que o componente de busca seja visualmente separado, enquanto o estado principal continua sendo controlado pelo `App.tsx`.

---

### 6.3. `EmptyState.tsx`

Componente responsável por exibir uma mensagem quando nenhum indicador corresponde ao termo pesquisado.

Ele recebe:

- `searchTerm`: termo digitado pelo usuário.

Esse componente atende ao requisito de tratar visualmente o caso em que a lista filtrada está vazia.

---

## 7. Dados Simulados

Como o TCC ainda está em fase inicial, os dados apresentados no catálogo são simulados.

Eles representam uma possível estrutura futura de indicadores após etapas de:

- ingestão;
- tratamento;
- consolidação;
- análise;
- disponibilização.

Os dados iniciais foram mantidos no arquivo:

```text
src/data/indicadoresPNP.ts
```

A estrutura dos dados foi definida no arquivo:

```text
src/types/indicador.ts
```

Essa decisão permite demonstrar os fundamentos de React, TypeScript, JSX, estado, eventos e renderização dinâmica sem depender de uma API ou banco de dados neste momento.

---

## 8. Estrutura do Projeto

```text
tarefa-3-frontend-catalogo-pnp/
├── public/
├── src/
│   ├── components/
│   │   ├── EmptyState.tsx
│   │   ├── IndicadorCard.tsx
│   │   └── SearchBar.tsx
│   ├── data/
│   │   └── indicadoresPNP.ts
│   ├── types/
│   │   └── indicador.ts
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

> *Observação: Os artefatos, supracitados, indicam apenas a constituição principal. O projeto é composto de mais arquivos e pastas, não citados acima, por fazerem parte do pacote padrão gerado pelo Vite.*

---

## 9. Como Executar o Projeto Localmente

### 1. Clonar o repositório

```bash
git clone https://github.com/gismarb/tarefa-3-frontend-catalogo-pnp.git
```

### 2. Acessar a pasta do projeto

```bash
cd tarefa-3-frontend-catalogo-pnp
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

- Foi utilizada como base visual a atividade anterior, mantendo a identidade experimental e a paleta de cores alinhada à landing page do TCC;
- O Bootstrap foi utilizado como principal recurso de layout e responsividade;
- O CSS personalizado foi mantido para preservar a identidade visual das atividades anteriores;
- O catálogo foi relacionado ao tema do TCC, utilizando indicadores da Plataforma Nilo Peçanha como domínio da interface;
- Os dados foram organizados em arquivo separado, em `src/data/indicadoresPNP.ts`;
- A interface de dados foi separada em `src/types/indicador.ts`;
- Os componentes reutilizáveis foram separados na pasta `src/components`;
- O `App.tsx` ficou responsável por controlar os estados principais da aplicação;
- O array de indicadores foi armazenado em estado com `useState`;
- O termo de busca foi armazenado em estado separado com `useState`;
- A busca foi limitada ao campo `nome`, para manter o comportamento mais objetivo e fácil de compreender;
- A renderização dos cards foi feita com `map()`;
- A propriedade `key` utiliza o campo `id` de cada indicador;
- O filtro da busca utiliza `filter()` e não altera a lista original;
- O botão de adicionar indicador utiliza `onClick`;
- O campo de busca utiliza `onChange`;
- A atualização da lista respeita a ideia de imutabilidade, criando uma nova versão do array;
- Foram incluídos comentários explicativos no código para facilitar a leitura e demonstrar as decisões técnicas.

---

## 12. Relação com a Aula

O projeto foi desenvolvido considerando os fundamentos abordados na aula sobre React interativo, listas dinâmicas, estado com `useState` e eventos.

Os principais conceitos aplicados foram:

- transformação de arrays de dados em componentes visuais com `map()`;
- uso da propriedade `key` para identificação estável dos itens da lista;
- criação de estado interno com `useState`;
- diferenciação entre dados armazenados em estado e props recebidas por componentes;
- atualização de estado a partir de eventos do usuário;
- uso de `onChange` para capturar a digitação no campo de busca;
- uso de `onClick` para adicionar novos itens ao catálogo;
- uso de `filter()` para criar uma lista filtrada em tempo real;
- renderização condicional para exibir mensagem quando não há resultados;
- organização dos tipos e props com TypeScript;
- separação entre modelo de dados e componentes visuais.

---

## 13. Observação sobre o Projeto de TCC

Este projeto não representa a aplicação final do TCC.

Ele é um protótipo acadêmico criado para a atividade de Front-End, com o objetivo de demonstrar como uma futura interface do TCC poderia disponibilizar um catálogo de indicadores da Plataforma Nilo Peçanha.

A aplicação final poderá incluir:

- back-end;
- API;
- banco de dados;
- ingestão automatizada;
- tratamento e consolidação de dados;
- autenticação;
- dashboards mais completos;
- filtros avançados;
- exportação de dados;
- integração com outras fontes de dados educacionais.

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

O projeto poderá ser publicado utilizando GitHub Pages.

Após a configuração da publicação, a página ficará disponível em:

```text
https://gismarb.github.io/tarefa-3-frontend-catalogo-pnp/
```

Essa publicação permitirá visualizar o protótipo diretamente pelo navegador, sem necessidade de executar o projeto localmente.

---

## 17. Referências Técnicas

- React Docs: https://react.dev
- TypeScript Docs: https://www.typescriptlang.org/docs/
- Vite Docs: https://vite.dev
- Bootstrap Docs: https://getbootstrap.com
- Bootstrap Grid System: https://getbootstrap.com/docs/5.3/layout/grid/
- Bootstrap Cards: https://getbootstrap.com/docs/5.3/components/card/
- Bootstrap Badges: https://getbootstrap.com/docs/5.3/components/badge/
- Bootstrap Buttons: https://getbootstrap.com/docs/5.3/components/buttons/
- Bootstrap Forms: https://getbootstrap.com/docs/5.3/forms/overview/
- Bootstrap Alerts: https://getbootstrap.com/docs/5.3/components/alerts/
- Repositório da aula: https://github.com/lucaslattari/tec_front_end---aula-5
- GitHub Pages - Configuring a publishing source: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- Vite - Static Deploy / GitHub Pages: https://vite.dev/guide/static-deploy
- gh-pages - npm package: https://www.npmjs.com/package/gh-pages
