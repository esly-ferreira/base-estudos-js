# 🚀 Trilha de Projetos Práticos — JavaScript Completo
Repositório dedicado à prática e consolidação de conceitos de **JavaScript Moderno (ES6+)** através de 9 projetos progressivos — do básico no console até automação front-end e deploy em produção.

---

## 📋 Índice de Progresso

- [ ] [Nível 1 — Simulador de Orçamento de Oficina Mecânica](#nível-1--módulo-02-javascript-para-iniciantes)
- [ ] [Nível 2 — Vitrine Interativa de Produtos](#nível-2--módulo-03-dom-para-iniciantes)
- [ ] [Nível 3 — Painel de Análise de Vendas e Limpeza de Dados](#nível-3--módulo-04-objetos)
- [ ] [Nível 4 — Site de Lançamento de Evento](#nível-4--módulo-05-efeitos-no-dom)
- [ ] [Nível 5 — Hub de Consulta (Mini-SPA)](#nível-5--módulo-06-javascript-assíncrono)
- [ ] [Nível 6 — Biblioteca Própria de Componentes UI](#nível-6--módulo-07-classes)
- [ ] [Nível 7 — Mini-Framework DOM + Estado Privado](#nível-7--módulo-08-mais-javascript)
- [ ] [Nível 8 — Validador e Higienizador de Cadastros Brasileiros](#nível-8--módulo-09-regular-expression)
- [ ] [Nível 9 — Empacotamento Profissional e Deploy](#nível-9--módulo-10-automação-front-end)

---

## 🛠️ Projetos da Trilha

### Nível 1 — Módulo 02: JavaScript para Iniciantes
**Projeto:** Simulador de Orçamento de Oficina Mecânica (via Console)

Um sistema no console onde você cadastra serviços e peças, verifica se o cliente tem desconto de fidelidade, calcula o valor total com mão de obra, aplica parcelamento e gera um resumo formatado do orçamento.

* **Conceitos aplicados:** `const` e `let`, tipos de dados e Template Strings, operadores aritméticos e unários (`+` para converter string em número), `if/else`, `switch`, operadores lógicos (`&&`, `||`, `!`), funções com parâmetros e retorno, objetos com métodos e `this`, arrays, loops (`for`, `forEach`, `break`), operador ternário e escopo de bloco.
* **🏆 Desafio extra:** Criar uma função que aplica um cupom de desconto diferente dependendo do valor total do serviço.

---

### Nível 2 — Módulo 03: DOM para Iniciantes
**Projeto:** Vitrine Interativa de Produtos com Abas, FAQ e Atalhos de Teclado

Um site de apresentação de produtos (eletrônicos, carros ou jogos) onde o usuário clica nas miniaturas para trocar as especificações técnicas em abas, abre e fecha perguntas frequentes (acordeão), aumenta/diminui a fonte com atalhos do teclado e vê animações suaves conforme rola a página.

* **Conceitos aplicados:** `querySelector` e `querySelectorAll`, diferença entre `HTMLCollection` e `NodeList`, `forEach` com Arrow Functions, `classList` (`add`, `remove`, `toggle`), `getAttribute`/`setAttribute`, dimensões e distâncias (`getBoundingClientRect`, `matchMedia`), `addEventListener` (`click`, `keydown`, `scroll`), `event.preventDefault()`, Traversing (`parentElement`, `nextElementSibling`, `createElement`) e Navegação por Tabs.
* **🏆 Desafio extra:** Adicionar um modo "Alto Contraste" ativado tanto por botão quanto pela tecla `c` do teclado.

---

### Nível 3 — Módulo 04: Objetos
**Projeto:** Painel de Análise de Vendas e Limpeza de Dados

Um sistema que recebe uma lista bagunçada de transações financeiras (com espaços extras, vírgulas no lugar de ponto, letras misturadas) e transforma tudo em um dashboard limpo: mostra o faturamento total, o maior pedido, filtra vendas por categoria, gera códigos aleatórios de pedido e bloqueia alterações indevidas nos dados fechados.

* **Conceitos aplicados:** Constructor Functions (`new`) e `Prototype`, métodos de String (`trim`, `replace`, `split`, `toLowerCase`, `padStart`), Number e Math (`parseFloat`, `toLocaleString` para `R$`, `Math.max`, `Math.random`), métodos de Array (`push`, `splice`, `slice`, `join`), Iteração (`map`, `filter`, `reduce`, `some`, `every`, `find`), Function (`call`, `apply`, `bind`) e Object (`Object.entries`, `Object.keys`, `Object.freeze`).
* **🏆 Desafio extra:** Usar `reduce` para agrupar automaticamente o total vendido por cada categoria de produto.

---

### Nível 4 — Módulo 05: Efeitos no DOM
**Projeto:** Site de Lançamento de Evento com Contagem Regressiva e Inscrição Inteligente

Uma página de lançamento de um evento ou produto com cronômetro regressivo em tempo real, indicador automático de "Inscrições Abertas/Encerradas" baseado no horário atual, modal de inscrição que fecha ao clicar fora, e formulário que valida os campos e muda o visual da página conforme o usuário preenche.

* **Conceitos aplicados:** `dataset` (`data-*`) para configurar animações e horários direto no HTML, ES6 Modules (`import`/`export`) separando cada funcionalidade em um arquivo, Event Bubble, `setTimeout` e `setInterval` (`clearInterval`), `Date` Object (`getTime`, cálculo de dias/horas restantes) e Forms (`value`, `change`, `keyup`, `checkValidity`, `checkbox`, `radio`, `select`).
* **🏆 Desafio extra:** Mostrar uma notificação temporária (*toast*) que desaparece sozinha após 3 segundos usando `setTimeout`.

---

### Nível 5 — Módulo 06: JavaScript Assíncrono
**Projeto:** Hub de Consulta de Endereços, Perfis e Cotações (Mini-SPA)

Uma aplicação de página única (sem recarregar o navegador) com 3 telas: um buscador de CEP (ViaCEP), um buscador de perfis do GitHub e um monitor de cotação de moedas. O sistema carrega dados em paralelo, salva o histórico das últimas buscas no navegador e atualiza a URL real do browser quando você troca de tela.

* **Conceitos aplicados:** Promises (`resolve`, `reject`, `then`, `catch`, `finally`, `Promise.all`), Fetch API (`.json()`, `.text()`, `.status`, `.ok`), `JSON.parse()` e `JSON.stringify()` com `localStorage`, métodos HTTP (`GET`, `POST`), `async` / `await` com `try` / `catch`, e History API (`pushState` e evento `popstate`).
* **🏆 Desafio extra:** Adicionar um estado de "Carregando..." (*skeleton* ou *spinner*) enquanto o `fetch` não termina, usando `finally` ou `try/catch`.

---

### Nível 6 — Módulo 07: Classes
**Projeto:** Biblioteca Própria de Componentes UI (Modal, Alerta e Botão)

Em vez de escrever código solto, você vai criar uma mini-biblioteca orientada a objetos que gera e controla componentes na tela. Você cria uma classe base de componente e estende ela para criar modais, botões customizáveis e alertas que podem ser configurados com poucas linhas de código.

* **Conceitos aplicados:** `class`, `constructor`, `this`, métodos `static` (como fábricas pré-configuradas), `get` e `set` (para ler e alterar propriedades com validação), `extends` e `super` para herança entre classes.
* **🏆 Desafio extra:** Criar um `set` que valida a cor ou o tamanho passado para o componente antes de aplicar no DOM.

---

### Nível 7 — Módulo 08: Mais JavaScript
**Projeto:** Mini-Framework DOM (Estilo jQuery Próprio) + Contador de Estado Privado

Você vai construir a sua própria micro-biblioteca de manipulação de elementos (onde você consegue encadear comandos como `$$('.card').addClass('ativo').on('click', ...)`), protegendo o estado interno para que ninguém consiga quebrar seus dados por fora.

* **Conceitos aplicados:** Function Expression, IIFE, Factory Functions com variáveis privadas e `Object.freeze` (Ice Factory), Closures na prática, Debugging (`debugger`), Destructuring (objetos aninhados, arrays e parâmetros de função), Rest (`...args`) e Spread (`...array`), e loops `for...of` e `for...in`.
* **🏆 Desafio extra:** Criar um método `.css({ color: 'red', background: 'black' })` usando `for...in` para aplicar vários estilos de uma vez.

---

### Nível 8 — Módulo 09: Regular Expression
**Projeto:** Validador e Higienizador de Cadastros Brasileiros

Uma ferramenta prática onde o usuário cola um texto bagunçado ou preenche um formulário com CPF, CNPJ, CEP, Telefone e E-mail de qualquer jeito (com espaço, sem traço, com barra errada). O sistema identifica o que é válido, extrai os dados válidos de um bloco de texto e formata tudo no padrão oficial automaticamente.

* **Conceitos aplicados:** Flags (`g`, `i`, `m`), Character Classes, `\d`, `\w`, `\s`, quantificadores (`+`, `*`, `?`, `{min,max}`), âncoras (`^`, `$`, `\b`), grupos de captura (`$1`, `$2`), lookahead (`(?=)`), padrões reais de CEP/CPF/CNPJ/Telefone/Email, e métodos `test()`, `exec()`, `match()`, `split()` e `replace()` com callback.
* **🏆 Desafio extra:** Criar um botão "Extrair Contatos" que lê um texto grande (tipo um e-mail copiado) e lista todos os telefones e e-mails encontrados lá dentro.

---

### Nível 9 — Módulo 10: Automação Front End
**Projeto:** Empacotamento Profissional e Deploy do seu Melhor Sistema

Você vai pegar o seu projeto favorito da trilha (ou juntar vários deles em um único site), configurar um ambiente profissional de produção do zero e publicar na internet com link ativo para portfólio.

* **Conceitos aplicados:** Linha de Comando (CLI), `npm init` e `package.json`, ESLint para padronizar e caçar erros no código, Webpack + Babel (transpiler e bundle de produção), Git (`.gitignore`, branches, merge, Pull Request) e deploy no GitHub Pages.

---

## 📁 Estrutura Sugerida do Repositório

```text
├── 01-orcamento-oficina/
├── 02-vitrine-produtos/
├── 03-painel-vendas/
├── 04-lancamento-evento/
├── 05-hub-consultas-spa/
├── 06-biblioteca-ui/
├── 07-mini-framework-dom/
├── 08-validador-regex/
├── 09-deploy-producao/
└── README.md
```

---

## 🚀 Como Executar os Projetos

1. Clone este repositório:
   ```bash
   git clone https://github.com/seu-usuario/seu-repositorio.git
   ```
2. Acesse a pasta do projeto desejado:
   ```bash
   cd seu-repositorio/01-orcamento-oficina
   ```
3. Para projetos de console (Nível 1), execute com Node.js (`node script.js`) ou abra o arquivo `index.html` no navegador e acesse o DevTools (`F12`).
4. Para projetos que utilizam ES6 Modules ou Fetch API (Níveis 4 em diante), utilize um servidor local como a extensão **Live Server** do VS Code.

---

Feito com 💻 e ☕ para praticar JavaScript do zero ao deploy.