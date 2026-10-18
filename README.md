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
├── MANUTENCAO.md       # Plano de manutenção, deploy estático na Vercel, atualização de dados e LGPD
├── server.py           # Servidor HTTP local leve para desenvolvimento/demonstração
├── img/                # Recursos visuais utilizados na interface
│   ├── hero_sp.jpg     # Banner panorâmico urbano de São Paulo
│   ├── arvores_diferenca.jpg # Painel ilustrado de arborização urbana
│   └── sidebar_art.jpg # Ilustração de arborização na barra lateral
└── .gitignore          # Regras de exclusão para versionamento Git
```

---

## 🚀 Como Executar Localmente

### Opção 1: Servidor Local Integrado e Acesso pelo Celular (Recomendado)

O projeto inclui um servidor HTTP em Python (`server.py`) pronto para desenvolvimento e demonstrações em dispositivos móveis conectados à mesma rede local:

```bash
# Iniciar o servidor na porta padrão (3000) e escutar em todas as interfaces da rede local (0.0.0.0)
python3 server.py

# Ou especificar uma porta alternativa se a porta 3000 estiver ocupada
python3 server.py 8080
```

#### Passo a Passo para Demonstração no Smartphone:

1. **Inicie o servidor no computador**: Execute `python3 server.py` no terminal dentro da pasta do projeto. O servidor escutará na interface `0.0.0.0`.
2. **Descubra o IP local do computador**:
   - O próprio `server.py` tenta detectar e exibir o IP da sua rede Wi-Fi/Ethernet no terminal (ex.: `192.168.1.15`).
   - Caso precise consultar manualmente:
     - **Linux:** Digite `hostname -I` ou `ip -4 addr show` no terminal.
     - **macOS:** Digite `ipconfig getifaddr en0` (ou `en1` para Wi-Fi).
     - **Windows:** Digite `ipconfig` no Prompt de Comando e procure pelo campo IPv4 no "Adaptador de Rede Sem Fio".
3. **Conecte o celular à mesma rede Wi-Fi**: Certifique-se de que o computador e o smartphone estão conectados à mesma rede sem fio.
4. **Abra o navegador do celular**:
   - **Dashboard Principal:** `http://<IP-DO-COMPUTADOR>:3000/index.html`
   - **Tela de Login:** `http://<IP-DO-COMPUTADOR>:3000/login.html`
   - **Sobre o Projeto:** `http://<IP-DO-COMPUTADOR>:3000/sobre.html`
   - **Configurações:** `http://<IP-DO-COMPUTADOR>:3000/configuracoes.html`
   - **Perfil:** `http://<IP-DO-COMPUTADOR>:3000/perfil.html`
5. **Resolução de problemas comuns**:
   - **A página não abre no celular?** Verifique se o firewall do computador não está bloqueando a porta. No Linux (UFW), libere apenas a porta do EQUO sem desativar o firewall:
     ```bash
     sudo ufw allow 3000/tcp comment 'EQUO Dev Server'
     ```
   - **Rede pública ou universitária?** Algumas redes corporativas possuem *AP Isolation* (isolamento de clientes), impedindo que dispositivos conectados conversem entre si. Se for o caso, utilize a rede Wi-Fi doméstica ou ative o ponto de acesso móvel (roteador Wi-Fi) do próprio celular.
6. **Encerrar o servidor**: Pressione `Ctrl + C` no terminal onde o `server.py` está rodando. O servidor será finalizado com liberação imediata da porta.

> ℹ️ **Escopo e Segurança do Servidor Local:**  
> O servidor local só fica acessível enquanto o computador estiver ligado e o comando em execução. O acesso é restrito estritamente aos dispositivos conectados à sua rede local privada (Wi-Fi), sendo **completamente diferente de uma publicação pública na internet**. Não são abertas portas no modem/roteador e o computador não fica exposto à internet.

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
   - **Vozes do Território & Contribuições Comunitárias (`#card-vozes`):** Painel participativo que substitui o antigo gráfico estático por uma área de escuta cidadã. Permite a moradores, agentes comunitários e gestores registrar e filtrar relatos de campo sobre *Calor & Sombra*, *Alagamentos*, *Drenagem Urbana* e *Áreas Verdes*, com inspeção direta no mapa interativo e sincronização com o dossiê territorial.
   - **Modelo Transparente de 3 Camadas de Status:**
     1. `Exemplo demonstrativo`: 6 relatos padrão calibrados com distritos reais (Brasilândia, Jardim Pantanal, República, Heliópolis, Córrego Zavuvus, Campos Elíseos) para validação da interface.
     2. `Registrado localmente (demonstração)`: Novos relatos submetidos pelo usuário via modal, persistidos defensivamente no `localStorage` do navegador com fallback em memória.
     3. `Roadmap do Observatório Cidadão`: Visão de futuro para triagem pública com protocolo e moderação (`Recebido` &rarr; `Aguardando análise` &rarr; `Em análise técnica` &rarr; `Verificado em campo` &rarr; `Incorporado ao plano`).
   - **Modal Acessível de Contribuição (`#modal-contribuicao`):** Formulário interativo com:
     - Seleção territorial multiescalar (30 distritos, 6 bairros, 6 áreas críticas).
     - Categorias temáticas e seletor estruturado de frequência (*Recorrente*, *Sazonal*, *Pontual*).
     - Descrição detalhada com contador em tempo real (15 a 600 caracteres).
     - Localização aproximada com rótulo explícito e salvaguardas de privacidade (sem endereços residenciais ou dados pessoais como CPF/RG/telefone).
     - Validação cliente de evidências fotográficas (JPG, PNG ou WEBP até 5MB) com botão para remover anexo e aviso de salvaguarda (sem rostos identificáveis ou placas).
     - Mensagens de erro por campo acessíveis (`role="alert"`), bloqueio contra cliques duplos durante o salvamento e retorno de foco.
     - Resiliência de dados: validação de esquema no `localStorage` (`equo_vozes_contribs`), recuperação contra JSON corrompido e fallback automático em memória de sessão (`VOZES_MEMORIA_SESSAO`) caso o armazenamento do navegador esteja bloqueado.
    - **Laboratório de Sensibilidade & Priorização Territorial (`#secao-laboratorio`):** Módulo de experimentação multicritério integrado ao Dashboard. Permite simular 5 hipóteses analíticas de alocação de recursos (*Padrão Multicritério*, *Foco Calor Extremo*, *Foco Arborização PMAU*, *Justiça Climática IPVS*, *Risco Hidrológico CGE*). Apresenta os **Top 5 Territórios Prioritários no Cenário** em painel unificado com cards responsivos, métricas-chave (calor, sombra, vulnerabilidade), indicador de variação de ranking (▲, ▼, =) e inspeção direta no mapa e dossiê. O Comparador Territorial Bilateral foi simplificado da interface inicial do MVP e preservado em código e arquitetura para o roadmap futuro (v1.1).
2. **Documentação e Metodologia (`sobre.html`):**
   - Transparência algorítmica, equações determinísticas explicáveis e detalhamento da cobertura multiescalar.
3. **Preferências de Acessibilidade (`configuracoes.html`):**
   - Sincronização global do tema escuro/claro, modo de alto contraste, redução de movimento, escala de fonte e definição da camada cartográfica inicial padrão.
4. **Perfil Demonstrativo do Usuário (`perfil.html`):**
   - Personalização do nome do gestor propagada em tempo real para todas as telas via `shared.js`.
5. **Autenticação Demonstrativa (`login.html`):**
   - Controle de acesso demonstrativo client-side com credenciais fixas e painel visual "Árvores que fazem a diferença".
6. **Footer Global & Acessibilidade Inclusiva (Todas as Telas):**
   - Rodapé institucional unificado com versão `v0.9.0-mvp`, selo de ambiente experimental, links para governança, fontes oficiais e canal de contato configurável via `mailto:`.
   - Integração resiliente do **VLibras** (tradução oficial para Língua Brasileira de Sinais) com fallback transparente e posicionamento que não sobrepõe os controles do mapa ou painéis.
   - Suporte pleno a acessibilidade nativa WCAG 2.1 AA (contraste, foco visível e navegação por teclado).
7. **Plano de Manutenção e Continuidade (`MANUTENCAO.md`):**
   - Guia técnico completo documentando arquitetura Zero-Build, deploy estático na Vercel, procedimentos para atualização com dados do GeoSampa/CGE, diretrizes de privacidade/LGPD e contingência.

---

## ⚠️ Dados Simulados vs. Dados Reais

| Aspecto | Situação no MVP | Fonte / Observação |
| :--- | :--- | :--- |
| **Limites Territoriais e Rios** | **Reais** | Malha oficial de distritos e hidrografia do GeoSampa (PMSP). |
| **Nomes e Macrozonas** | **Reais** | Divisão territorial oficial do Município de São Paulo. |
| **Pontos Críticos Notórios** | **Referenciados** | CGE São Paulo, Defesa Civil e DAEE (ex.: Jardim Pantanal, Zavuvus, Aricanduva). |
| **Indicadores Numéricos (0–100)** | *Simulados* | Valores analíticos calibrados exclusivamente para demonstrar a navegabilidade e o modelo multicritério. |
| **Atendimentos de Saúde (312)** | *Fictício* | Dado demonstrativo para ilustrar correlação com estresse térmico. |
| **Contribuições Cidadãs (Vozes)** | *Demonstrativo / Local* | Exemplos pré-carregados e registros locais no navegador; não alteram scores algorítmicos oficiais. |
| **Conexão de Telemetria** | *Não conectada* | Não há comunicação em tempo real com APIs da Prefeitura de São Paulo nesta fase piloto. |

---

## 🔍 Limitações Conhecidas

- **Telemetria de Campo em Mananciais:** Territórios como Parelheiros permanecem sob a regra de salvaguarda *"Sob levantamento"*, sem atribuição de score automático, exigindo validação técnica presencial.
- **Escala de Dados:** O modelo multicritério reflete a metodologia conceitual do MVP; calibrações de campo com comitês municipais são necessárias antes de qualquer uso para alocação orçamentária real.
- **Armazenamento de Relatos Comunitários:** No MVP, as contribuições registradas pelo usuário são armazenadas exclusivamente no navegador cliente (`localStorage` ou memória da aba), sem sincronização em nuvem e sem tramitação junto ao Sistema Integrado de Licenciamento da PMSP.
- **Autenticação:** A autenticação é exclusivamente demonstrativa para apresentações de banca e homologação de interface, sem backend ou persistência em banco de dados corporativo.

---

## 🧹 Limpeza de Cache e Integridade do Repositório

- **Sem Build Steps Complexos:** O projeto opera com arquivos estáticos puros, sem pastas `dist/`, `.next/` ou dependências npm de produção.
- **Auditoria de Caches Regeneráveis:** Pastas temporárias de bytecode Python (`__pycache__/` e `*.pyc`), caches transitórios de testes headless em `/tmp` e arquivos de swap foram totalmente auditados e higienizados sem afetar arquivos de código ou documentação.
- **Preservação Integral de Dados:** A limpeza de arquivos temporários do servidor local não afeta a persistência de preferências de acessibilidade ou relatos salvos no navegador do usuário.

---

## 🧪 Testes Automatizados e Validação E2E (CDP)

O projeto conta com suítes de teste de ponta a ponta executadas via **Chrome DevTools Protocol (CDP)** sem dependências pesadas, garantindo homologação rigorosa:

- **Suíte 1 — Vozes do Território & Resiliência de Dados:**
  - Fluxo completo de contribuição comunitária (preenchimento, abertura/fechamento do modal, preservação e descarte de rascunhos, validação de campos e imagens, persistência e fallback defensivo).
  - 100% de testes aprovados nos 5 eixos de revisão técnica.
- **Suíte 2 — Laboratório de Priorização, Footer & Acessibilidade:**
  - 34 verificações automatizadas cobrindo os 5 cenários analíticos, comparador bilateral, footer unificado nas 4 telas (`index.html`, `sobre.html`, `configuracoes.html`, `perfil.html`), widget VLibras e ausência de erros no console.
  - Taxa de sucesso: **34 de 34 testes aprovados (100% de sucesso)**.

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


