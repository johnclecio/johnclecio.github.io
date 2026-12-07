# ⚡ Portfólio John Lima — Otimização de Performance

> Diagnóstico e otimização de performance de um portfólio pessoal usando o **Lighthouse (Chrome DevTools)**, com comparação objetiva de métricas antes e depois das melhorias.

![Desempenho](https://img.shields.io/badge/Desempenho-74%20→%2092-brightgreen)
![SEO](https://img.shields.io/badge/SEO-91%20→%20100-brightgreen)
![TBT](https://img.shields.io/badge/Total%20Blocking%20Time-1410ms%20→%20250ms-brightgreen)

---

## 📌 Sumário

1. [Sobre o projeto](#-sobre-o-projeto)
2. [Metodologia de medição](#-metodologia-de-medição)
3. [Resumo dos resultados](#-resumo-dos-resultados)
4. [Relatório 1 — Inicial (antes)](#1️⃣-relatório-1--inicial-antes)
5. [Rodada 1 de melhorias](#-rodada-1-de-melhorias)
6. [Relatório 2 — Intermediário](#2️⃣-relatório-2--intermediário)
7. [Rodada 2 de melhorias](#-rodada-2-de-melhorias)
8. [Relatório 3 — Final (depois)](#3️⃣-relatório-3--final-depois)
9. [Comparativo e análise de impacto](#-comparativo-e-análise-de-impacto)
10. [Gargalos restantes e próximos passos](#-gargalos-restantes-e-próximos-passos)
11. [Estrutura do projeto](#-estrutura-do-projeto)
12. [Como executar](#️-como-executar)

---

## 📖 Sobre o projeto

Portfólio pessoal em página única (*single page*), com as seções **Início**, **Sobre**, **Tecnologias**, **Projetos** (*TopDestinos*, *Blog Esportivo* e *CineLista*) e **Contato**, além de alternância de tema claro/escuro e menu responsivo.

**Tecnologias:** HTML5, CSS3 e JavaScript puro (sem frameworks).

---

## 🧪 Metodologia de medição

Todas as medições foram feitas nas mesmas condições:

| Item | Configuração |
|---|---|
| Ferramenta | Lighthouse 13.3.0 (Chrome DevTools) |
| Navegador | Chromium 150 |
| Dispositivo | Moto G Power emulado (mobile) |
| Rede | Limitação de 4G lento |
| Modo | Navegação — carregamento inicial da página |
| Ambiente | Servidor local (Live Server, porta `5502`) |
| Data | 05/12/2026 |

Os relatórios completos estão em [`docs/relatorios/`](docs/relatorios/).

---

## 📊 Resumo dos resultados

### Pontuações

| Categoria | Relatório 1 (13:30) | Relatório 2 (13:49) | Relatório 3 (14:11) | Evolução |
|---|:---:|:---:|:---:|:---:|
| **Desempenho** | 🟠 74 | 🟠 78 | 🟢 **92** | **+18** |
| Acessibilidade | 🟢 100 | 🟢 100 | 🟢 100 | = |
| Práticas recomendadas | 🟢 100 | 🟢 100 | 🟢 100 | = |
| **SEO** | 🟢 91 | 🟢 100 | 🟢 **100** | **+9** |

### Métricas (Core Web Vitals e afins)

| Métrica | Relatório 1 | Relatório 2 | Relatório 3 | Variação (1 → 3) |
|---|:---:|:---:|:---:|:---:|
| First Contentful Paint (FCP) | 1,3 s | 1,9 s | 1,6 s | +0,3 s ⚠️ |
| Largest Contentful Paint (LCP) | 1,9 s | 2,4 s | 2,4 s | +0,5 s ⚠️ |
| **Total Blocking Time (TBT)** | 🔴 1.410 ms | 🔴 760 ms | 🟠 **250 ms** | **−82%** ✅ |
| Cumulative Layout Shift (CLS) | 0 | 0 | 0 | = |
| Speed Index | 2,3 s | 2,8 s | 2,5 s | +0,2 s |

### Diagnósticos

| Diagnóstico | Relatório 1 | Relatório 2 | Relatório 3 |
|---|:---:|:---:|:---:|
| Trabalho da thread principal | 4,8 s | 5,2 s | **3,1 s** |
| Tarefas longas | 8 | 13 | 8 |
| Animações não compostas | 2 | 2 | **0** ✅ |
| Economia possível em imagens | 241 KiB | 241 KiB | **210 KiB** |
| Economia possível em cache | 280 KiB | 282 KiB | **251 KiB** |
| Auditorias de desempenho aprovadas | 14 | 15 | **18** |

> ⚠️ **Sobre FCP/LCP:** o primeiro relatório foi gerado na URL raiz, e os dois seguintes na URL com âncora `#contato`. Com a âncora, a página abre rolada até a seção de Contato, o que muda a área visível e o elemento considerado LCP. Por isso a leve piora em FCP/LCP não indica regressão real — a comparação mais confiável entre os três relatórios é a do **TBT** e da **thread principal**, que não dependem da área visível.

---

## 1️⃣ Relatório 1 — Inicial (antes)

📄 [`docs/relatorios/01-inicial.pdf`](docs/relatorios/01-inicial.pdf)

<!-- TODO: adicionar print -->
<!-- ![Relatório inicial](docs/prints/01-inicial.png) -->

**Pontuação de desempenho: 74** · SEO: 91

### Gargalos identificados

| # | Gargalo | Evidência no Lighthouse | Impacto |
|---|---|---|---|
| 1 | **JavaScript bloqueando a thread principal** | TBT de **1.410 ms**, 4,8 s de trabalho na thread principal, 8 tarefas longas | 🔴 Alto — o TBT pesa 30% na nota de desempenho |
| 2 | **Imagem LCP descoberta tarde** | Insight "Descoberta de solicitações de LCP" em vermelho | 🔴 Alto |
| 3 | **Cadeia de requisições longa** | Insight "Árvore de dependência da rede" em vermelho | 🟠 Médio |
| 4 | **Imagens pesadas / formato inadequado** | Economia estimada de **241 KiB** | 🟠 Médio |
| 5 | **Sem política de cache eficiente** | Economia estimada de **280 KiB** | 🟠 Médio |
| 6 | **CSS e JS não minificados / não usados** | CSS: 6 KiB · JS: 124 KiB · JS não usado: 102 KiB | 🟠 Médio |
| 7 | **Recursos bloqueando a renderização** | Insight "Solicitações que bloquearam a renderização" | 🟡 Baixo/Médio |
| 8 | **Animações não compostas** | 2 elementos animados com propriedades que forçam *repaint* | 🟡 Baixo |
| 9 | **Ausência de meta description** | Falha em SEO: "O documento não tem uma metadescrição" | 🟡 SEO |

---

## 🔧 Rodada 1 de melhorias

- **Meta description adicionada** no `<head>`:
  ```html
  <meta name="description" content="John Lima — Estudante de Engenharia de Software. Conheça meus projetos em Java, Next.js, React e Python.">
  ```
  ➜ Resolveu a única falha de SEO (**91 → 100**).

- **Priorização da imagem LCP**: a imagem da Terra no hero (maior elemento visível) foi convertida para WebP e marcada com prioridade alta, sem `loading="lazy"` (lazy na imagem LCP atrasaria o carregamento). As dimensões explícitas reservam o espaço e mantêm o CLS em 0:
  ```html
  <img
      src="./images/earth-optimized.webp"
      alt="Planeta Terra"
      width="1024"
      height="1024"
      fetchpriority="high"
      decoding="async"
  >
  ```
  ➜ O insight "Descoberta de solicitações de LCP" deixou de aparecer.

- **Script com `defer`**: o JavaScript é baixado em paralelo e só executa depois que o HTML é processado, sem travar a renderização:
  ```html
  <script src="./script.js" defer></script>
  ```
  ➜ TBT caiu de **1.410 ms para 760 ms**. <!-- TODO: se houve outra mudança no script.js, descreva aqui -->

---

## 2️⃣ Relatório 2 — Intermediário

📄 [`docs/relatorios/02-intermediario.pdf`](docs/relatorios/02-intermediario.pdf)

<!-- ![Relatório intermediário](docs/prints/02-intermediario.png) -->

**Pontuação de desempenho: 78** · SEO: **100**

- ✅ SEO chegou a 100.
- ✅ TBT caiu quase pela metade (1.410 → 760 ms).
- ✅ Descoberta da LCP resolvida.
- ⚠️ O próprio Lighthouse avisou que **extensões do Chrome afetaram negativamente** esta medição (o que explica a thread principal maior, 5,2 s, e as 13 tarefas longas). Por isso, o relatório seguinte foi gerado em condições mais limpas. <!-- TODO: confirmar se o relatório 3 foi feito em aba anônima -->
- Gargalos restantes: imagens (241 KiB), cache (282 KiB), árvore de dependência da rede e animações não compostas.

---

## 🔧 Rodada 2 de melhorias

- **Animações convertidas para propriedades compostas** <!-- TODO: confirmar quais elementos -->: as animações passaram a usar apenas `transform` e `opacity`, que rodam na GPU sem forçar *layout/paint*:
  ```css
  /* Antes */
  @keyframes flutuar { from { top: 0; } to { top: 10px; } }

  /* Depois */
  @keyframes flutuar { from { transform: translateY(0); } to { transform: translateY(10px); } }
  .elemento-animado { will-change: transform; }
  ```
  ➜ "Evitar animações não compostas" passou de **2 elementos para 0**.

- **Otimização de imagens** <!-- TODO: informar tamanho do arquivo antes/depois -->: a imagem da Terra (`earth-optimized.webp`) foi otimizada em WebP.
  ➜ Economia pendente em imagens caiu de **241 para 210 KiB**.

  > 💡 **Sobre o lazy loading:** a única `<img>` da página é a do hero, que aparece logo no carregamento — por isso ela **não** usa `loading="lazy"`. As miniaturas dos projetos são feitas com CSS (`.project-thumb`), sem arquivos de imagem, então não há imagens abaixo da dobra para carregar sob demanda.

- **Redução da cadeia de requisições** <!-- TODO: descrever (ex.: preconnect para fontes, menos arquivos encadeados) -->
  ➜ "Árvore de dependência da rede" e "Detalhamento da LCP" deixaram de ser apontados.

- **Menos trabalho de JavaScript na thread principal** <!-- TODO: descrever -->
  ➜ TBT de **760 para 250 ms**; thread principal de **5,2 s para 3,1 s**.

---

## 3️⃣ Relatório 3 — Final (depois)

📄 [`docs/relatorios/03-final.pdf`](docs/relatorios/03-final.pdf)

<!-- ![Relatório final](docs/prints/03-final.png) -->

**Pontuação de desempenho: 92** 🟢 · Acessibilidade 100 · Práticas recomendadas 100 · SEO 100

- Desempenho entrou na faixa verde (90–100).
- Auditorias de desempenho aprovadas: **14 → 18**.
- Todas as outras categorias mantidas em 100.

---

## 📈 Comparativo e análise de impacto

### O que mais impactou a nota

| Posição | Mudança | Resultado | Por quê |
|:---:|---|---|---|
| 🥇 | **Redução do JavaScript bloqueante** | TBT 1.410 → 250 ms (−82%) | O TBT é a métrica de maior peso na nota do Lighthouse (30%). Foi o principal responsável pelo salto de 74 para 92. |
| 🥈 | **Animações com `transform`/`opacity`** | 2 → 0 animações não compostas | Menos *repaint* e menos trabalho na thread principal (5,2 → 3,1 s). |
| 🥉 | **Priorização da imagem LCP + cadeia de requisições menor** | Insights de LCP e árvore de rede resolvidos | O navegador descobre e baixa o recurso principal mais cedo. |
| 4 | **A imagem foi convertida para o formato **WebP**, reduzindo seu tamanho em aproximadamente **31 KiB** e contribuindo para diminuir o volume de dados no carregamento inicial da página.
| 5 | **Meta description** | SEO 91 → 100 | Não altera a performance, mas zerou as falhas de SEO. |

### Aprendizados

- **TBT é o grande vilão em sites com muito JS**: com FCP e LCP já bons desde o início, o que segurava a nota era o tempo que a thread principal ficava ocupada.
- **Ambiente de medição importa**: extensões do navegador distorceram o relatório 2. Medir em aba anônima torna a comparação mais justa.
- **Medir sempre a mesma URL**: mudar para `#contato` alterou o elemento LCP e dificultou a comparação de FCP/LCP.

---

## ⏭️ Gargalos restantes e próximos passos

| Gargalo | Situação atual | Próxima ação |
|---|---|---|
| Cache | 251 KiB de economia possível | Configurar `Cache-Control` com `max-age` longo na hospedagem (o servidor local não envia esses cabeçalhos) |
| Imagens | 210 KiB de economia possível | Converter as restantes para WebP/AVIF e usar `srcset`/`sizes` |
| Bloqueio de renderização | Ainda apontado | Inline do CSS crítico e carregamento assíncrono do restante |
| Minificação | CSS: 6 KiB · JS: 124 KiB | Minificar com ferramenta de build (ex.: Vite, esbuild, terser) |
| JS não usado | 102 KiB | Remover dependências não usadas ou substituir por alternativas menores |
| Cabeçalhos de segurança | CSP, HSTS, COOP, XFO | Configurar na hospedagem de produção |

---

## 📁 Estrutura do projeto

```
.
├── index.html
├── style.css
├── script.js
├── images/
│   └── earth-optimized.webp
├── docs/
│   ├── relatorios/
│   │   ├── 01-inicial.pdf
│   │   ├── 02-intermediario.pdf
│   │   └── 03-final.pdf
│   └── prints/
│       ├── 01-inicial.png
│       ├── 02-intermediario.png
│       └── 03-final.png
└── README.md
```

---

## ▶️ Como executar

```bash
git clone https://github.com/johnclecio/johnclecio.github.io.git
cd johnclecio.github.io
```

Abra o `index.html` com a extensão **Live Server** do VS Code (ou qualquer servidor estático).

### Reproduzir a medição

1. Abra o site em uma **aba anônima** do Chrome.
2. `F12` → aba **Lighthouse**.
3. Selecione **Navegação**, dispositivo **Mobile** e todas as categorias.
4. Clique em **Analisar carregamento da página**.

---

## 👤 Autor

**John Lima** — Estudante de Engenharia de Software

[GitHub](https://github.com/johnclecio) · [LinkedIn](https://www.linkedin.com/in/john-fideles/)