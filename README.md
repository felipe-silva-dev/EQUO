# 🌿 EQUO — Apoio à Decisão para Enfrentamento ao Calor Extremo

> **Plataforma analítica e territorial para apoiar gestores públicos na identificação de vulnerabilidade climática e no planejamento de arborização urbana no município de São Paulo (SP).**

---

## 🎯 Sobre o Projeto

O **EQUO** é um MVP (Produto Mínimo Viável) de inteligência geográfica e microclimática voltado à mitigação de ilhas de calor urbano. A ferramenta integra dados territoriais, índices de cobertura vegetal, risco térmico e vulnerabilidade social de distritos paulistanos, orientando intervenções ambientais prioritárias.

---

## 📂 Estrutura do Repositório

```text
├── index.html          # Dashboard principal do EQUO (São Paulo)
├── sobre.html          # Documentação metodológica e governança do projeto
├── configuracoes.html  # Painel de preferências de acessibilidade e sistema
├── perfil.html         # Perfil do usuário demonstrativo e personalização
├── shared.js           # Utilitários compartilhados (notificações, perfil, tema, contraste)
├── styles.css          # Estilos gerais de layout, tipografia e alto contraste global
├── components.css      # Estilização de componentes, mapas, gráficos e menus
├── main.js             # Lógica do dashboard, base de 42 territórios e interatividade
├── login.html          # Tela de acesso (login demonstrativo)
├── login.css           # Estilos dedicados e responsivos da tela de login
├── login.js            # Validação e controle de acesso demonstrativo
├── vercel.json         # Configuração estática para Preview Deployment na Vercel
├── server.py           # Servidor HTTP local leve para desenvolvimento/demonstração
├── img/                # Recursos visuais utilizados na interface
│   ├── hero_sp.jpg     # Banner panorâmico urbano de São Paulo
│   ├── arvores_diferenca.jpg # Painel ilustrado de arborização urbana
│   └── sidebar_art.jpg # Ilustração de arborização na barra lateral
└── .gitignore          # Regras de exclusão para versionamento Git
```

---

## 🚀 Como Executar Localmente

### Opção 1: Servidor Local Integrado (Recomendado)

O projeto inclui um servidor HTTP em Python (sem dependências externas):

```bash
# Iniciar o servidor na porta 3000
python3 server.py 3000
```

Em seguida, acesse no navegador:
- **Tela de Login:** [http://localhost:3000/login.html](http://localhost:3000/login.html)
- **Dashboard Direto:** [http://localhost:3000/index.html](http://localhost:3000/index.html)

### Opção 2: Abertura Direta no Navegador

Por ser uma aplicação puramente front-end (HTML/CSS/JS nativo), os arquivos [`login.html`](login.html) e [`index.html`](index.html) podem ser abertos diretamente em qualquer navegador moderno.

---

## 🔑 Credenciais Demonstrativas de Acesso

Por se tratar de um ambiente demonstrativo (MVP) voltado a apresentações do protótipo, a autenticação é simulada no cliente (*client-side*).

Utilize as seguintes credenciais fixas para homologação:

| Campo | Credencial |
| :--- | :--- |
| **E-mail de Acesso** | `demo@equo.local` |
| **Senha de Acesso** | `EQUO-demo-2026` |

> ⚠️ **Aviso de Transparência:** Este é um protótipo conceitual de apoio à decisão para planejamento urbano em São Paulo. Não utilize senhas reais nem dados pessoais confidenciais.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico:** Estrutura acessível com conformidade WCAG e suporte a leitores de tela.
- **CSS3 Moderno:** Layout responsivo (Flexbox e CSS Grid), variáveis CSS nativas, modo de alto contraste global e controle de redução de movimento.
- **JavaScript (ES6+ Nativo):** Sem dependência de bibliotecas externas; renderização vetorial SVG, gráficos dinâmicos e persistência local.
- **Python 3:** Servidor HTTP leve para testes locais.

---

## 🗺️ Cobertura Multiescalar e Metodologia

- **Recorte Territorial:** Município de São Paulo, SP estruturado em 3 níveis geográficos (**42 territórios monitorados**):
  1. **Nível 1 — Distritos Administrativos (30):** Polígonos cartográficos oficiais (GeoSampa/PMSP) cobrindo Centro (6), Norte (6), Leste (7), Oeste (5) e Sul (6).
  2. **Nível 2 — Bairros e Sub-regiões (6):** Heliópolis, Paraisópolis, Jardim Pantanal, Campos Elíseos, Morro Grande e Vila Itaquera Baixa.
  3. **Nível 3 — Áreas Críticas e Hotspots (6):** Várzea do Tietê / Pontilhão Aricanduva, Hotspot Vale do Anhangabaú / 25 de Março, Trecho Crítico Córrego Zavuvus, Encosta Jardim Damasceno, Eixo Berrini / Chucri Zaidan e Baixada do Glicério.
- **Dimensões Ambientais Complementares:**
  - **Calor Urbano & Arborização:** Risco térmico (40%), déficit de cobertura arbórea (35%) e vulnerabilidade social (25%).
  - **Alagamentos & Drenagem Sustentável:** Susceptibilidade a alagamento independente, taxa de impermeabilização do solo, bacia hidrográfica, histórico de ocorrências (CGE / Defesa Civil) e diretrizes de infraestrutura verde (SUDS).
- **Tema Escuro Global:** Alternância unificada e sincronizada em tempo real entre o botão de cabeçalho, configurações e todas as páginas da plataforma (`index.html`, `configuracoes.html`, `perfil.html`, `sobre.html`, `login.html`), com persistência local.
- **Transparência e Governança:** Distinção explícita entre malha cartográfica oficial (GeoSampa) e indicadores analíticos simulados no MVP para validação técnica consultiva.

---

## 📋 Funcionalidades Implementadas

1. **Dashboard Central (`index.html`):**
   - **KPIs Multiescalares:** Indicadores sintetizados para os 42 territórios e 30 distritos monitorados.
   - **Mapa Cartográfico Interativo SVG:** 30 polígonos GeoSampa, 30 pins de distritos, halos circulares para bairros e marcadores em diamante para áreas críticas.
   - **Camadas Temáticas:** Alternância dinâmica entre *Prioridade*, *Calor Urbano*, *Vegetação*, *Vulnerabilidade* e *Alagamentos* com legenda contextual.
   - **Explorador Territorial de Prioridades:** Painel lateral dinâmico com busca em tempo real, filtros por escala (distritos, bairros, áreas críticas), ordenação multicritério e paginação acessível.
   - **Dossiê Técnico Detalhado:** Painel com indicadores térmicos e de drenagem, bacia hidrográfica, histórico CGE, recomendação técnica e módulo de validação humana (aprovar, suspender, justificar).
   - **Tabela Comparativa Oficial:** 30 distritos administrativos com busca sincronizada, ordenação por risco de calor ou alagamento e inspeção direta.
   - **Gráfico Comparativo por Zona:** Visualização das 4 métricas principais filtráveis por macrozonas de São Paulo.
2. **Documentação e Metodologia (`sobre.html`):**
   - Transparência algorítmica, equações determinísticas explicáveis e detalhamento da cobertura multiescalar.
3. **Preferências de Acessibilidade (`configuracoes.html`):**
   - Sincronização global do tema escuro/claro, modo de alto contraste, redução de movimento, escala de fonte e definição da camada cartográfica inicial padrão.
4. **Perfil Demonstrativo do Usuário (`perfil.html`):**
   - Personalização do nome do gestor propagada em tempo real para todas as telas via `shared.js`.
5. **Autenticação Demonstrativa (`login.html`):**
   - Controle de acesso demonstrativo client-side com credenciais fixas e painel visual "Árvores que fazem a diferença".

---

## ⚠️ Dados Simulados vs. Dados Reais

| Aspecto | Situação no MVP | Fonte / Observação |
| :--- | :--- | :--- |
| **Limites Territoriais e Rios** | **Reais** | Malha oficial de distritos e hidrografia do GeoSampa (PMSP). |
| **Nomes e Macrozonas** | **Reais** | Divisão territorial oficial do Município de São Paulo. |
| **Pontos Críticos Notórios** | **Referenciados** | CGE São Paulo, Defesa Civil e DAEE (ex.: Jardim Pantanal, Zavuvus, Aricanduva). |
| **Indicadores Numéricos (0–100)** | *Simulados* | Valores analíticos calibrados exclusivamente para demonstrar a navegabilidade e o modelo multicritério. |
| **Atendimentos de Saúde (312)** | *Fictício* | Dado demonstrativo para ilustrar correlação com estresse térmico. |
| **Conexão de Telemetria** | *Não conectada* | Não há comunicação em tempo real com APIs da Prefeitura de São Paulo nesta fase piloto. |

---

## 🔍 Limitações Conhecidas

- **Telemetria de Campo em Mananciais:** Territórios como Parelheiros permanecem sob a regra de salvaguarda *"Sob levantamento"*, sem atribuição de score automático, exigindo validação técnica presencial.
- **Escala de Dados:** O modelo multicritério reflete a metodologia conceitual do MVP; calibrações de campo com comitês municipais são necessárias antes de qualquer uso para alocação orçamentária real.
- **Autenticação:** A autenticação é exclusivamente demonstrativa para apresentações de banca e homologação de interface, sem backend ou persistência em banco de dados corporativo.

---

## 🌐 Demonstração na Vercel (Preview Deployment)

O EQUO foi preparado para ser publicado diretamente como **Preview Deployment na Vercel**:

- **Arquitetura 100% Estática:** HTML5, CSS3 e JavaScript nativos, sem necessidade de build (`npm build`) ou dependências externas pesadas.
- **Configuração Pronta (`vercel.json`):** Inclui cabeçalhos de segurança (`X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`) e suporte a URLs limpas.
- **Sem Dados Sensíveis:** Não há variáveis de ambiente secretas, senhas reais ou tokens de terceiros no código.
- **Acesso Imediato:** Qualquer preview gerado pela Vercel renderiza o Dashboard em `index.html` ou a tela de login em `login.html`.

---

## 🔮 Próximas Melhorias Recomendadas

1. **Integração com APIs Oficiais:** Conectar a camada de hidrografia e alagamentos às APIs abertas do CGE e dados abertos do GeoSampa.
2. **Expansão Territorial Integral:** Estender a base vetorial dos 30 distritos monitorados para abranger a totalidade dos 96 distritos de São Paulo.
3. **Autenticação Federada:** Incorporar login governamental (Gov.br / Prodam SP) para perfis de acesso diferenciados por subprefeitura.
4. **Exportação de Relatórios Técnicos:** Gerar dossiês em formato PDF estruturado para anexação a processos administrativos de licenciamento e manejo arbóreo.

---

- **Ano:** 2026


