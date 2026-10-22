# Plano de Manutenção, Continuidade e Operação — EQUO

> **Plataforma EQUO — Equidade Urbana e Clima (São Paulo, SP)**  
> **Versão:** `v0.9.0-mvp`  
> **Status:** Ambiente Experimental / MVP Demonstrativo  
> **Licença:** Código Aberto (MIT)  

---

## 1. Visão Geral e Arquitetura do Repositório

O **EQUO** foi concebido sob o paradigma de **arquitetura estática pura (Zero-Build)**, eliminando a dependência de transpiladores pesados (Webpack, Vite, Babel) ou frameworks reativos (React, Angular, Vue). Essa escolha técnica garante longevidade do código, portabilidade absoluta, baixo consumo de memória, custo zero de infraestrutura e carregamento instantâneo em qualquer navegador web moderno.

### 1.1 Estrutura de Arquivos e Responsabilidades

```
files/
├── index.html           # Dashboard territorial: mapa Leaflet, KPIs, explorador e Laboratório de Priorização
├── sobre.html           # Documentação metodológica, fontes oficiais, limites do MVP e governança ética
├── configuracoes.html   # Preferências de acessibilidade, modo escuro, alto contraste e camadas
├── perfil.html          # Perfil demonstrativo do analista/gestor público
├── login.html           # Interface de autenticação demonstrativa para apresentações
├── shared.js            # Utilitários compartilhados: tema global, notificações, VLibras e perfil
├── main.js              # Controlador do dashboard: dados (42 territórios), Leaflet, Vozes e Laboratório
├── configuracoes.js     # Gerenciamento reativo de preferências no localStorage
├── perfil.js            # Lógica de atualização e logout da sessão demonstrativa
├── styles.css           # Estilos estruturais: layout, tipografia, sidebar, tema escuro e alto contraste
├── components.css       # Componentes: cards, tabelas, modais, Vozes do Território, Laboratório e Footer
├── vercel.json          # Cabeçalhos de segurança (CSP, HSTS, X-Frame-Options) para deploy estático
├── server.py           # Servidor HTTP local leve em Python (suporte a LAN 0.0.0.0 e celular)
├── README.md            # Documento de apresentação do projeto, arquitetura e instruções gerais
└── MANUTENCAO.md        # Este documento: guia de custódia, atualização de dados e contingência
```

### 1.2 Dependências Externas Mínimas

A plataforma limita suas dependências a dois serviços externos carregados via CDN resiliente:
1. **Leaflet CSS/JS (`v1.9.4`)**: Biblioteca cartográfica vetorial leve para renderização do mapa municipal.
2. **VLibras Plugin (`vlibras-plugin.js`)**: Suíte pública oficial do Governo Federal Brasileiro para tradução de conteúdo em Língua Brasileira de Sinais (Libras).

Ambas as dependências contam com tratamento de falha graciosa: se o usuário estiver offline ou a conexão falhar, a aplicação opera normalmente com sua camada de acessibilidade nativa WCAG 2.1 AA.

---

## 2. Hospedagem e Deploy Contínuo (Vercel e Provedores Estáticos)

O EQUO pode ser hospedado em qualquer provedor de conteúdo estático. A plataforma de referência configurada no repositório é a **Vercel**, mas há compatibilidade idêntica com **GitHub Pages**, **Cloudflare Pages**, **Netlify** ou servidores **Nginx/Apache**.

### 2.1 Procedimento de Deploy na Vercel (Passo a Passo)

1. Acesse o painel da [Vercel](https://vercel.com/) e clique em **Add New Project**.
2. Conecte sua conta do GitHub/GitLab e selecione o repositório `equo`.
3. Na tela de configuração de Build e Deploy:
   - **Framework Preset**: Selecione `Other`.
   - **Build Command**: Deixe em branco (não há etapa de compilação).
   - **Output Directory**: Deixe em branco (raiz `.`).
   - **Install Command**: Deixe em branco.
4. Clique em **Deploy**. O deploy é concluído em menos de 10 segundos.

### 2.2 Configuração de Redirecionamento e Segurança (`vercel.json`)

O repositório inclui o arquivo `vercel.json` pré-configurado com redirecionamento da raiz e cabeçalhos de proteção:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "cleanUrls": false,
  "trailingSlash": false,
  "redirects": [
    { "source": "/", "destination": "/login.html", "permanent": false }
  ],
  "rewrites": [
    { "source": "/login", "destination": "/login.html" },
    { "source": "/index", "destination": "/index.html" },
    { "source": "/sobre", "destination": "/sobre.html" },
    { "source": "/configuracoes", "destination": "/configuracoes.html" },
    { "source": "/perfil", "destination": "/perfil.html" }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "SAMEORIGIN" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    }
  ]
}
```

### 2.3 Fluxo de Entrada, Autenticação Demonstrativa e Limitações do Modelo Estático

O fluxo de acesso do MVP é orientado por boas práticas de usabilidade e transparência:

1. **Roteamento de Entrada**:
   - Ao acessar a URL base do projeto (seja localmente via `server.py` ou na Vercel), o visitante é automaticamente direcionado à tela de autenticação (`/login.html`).
2. **Duas Vias Claras de Acesso na Tela de Login**:
   - **Login Institucional Homologado**: Permite inserir credenciais de teste (`demo@equo.local` / `EQUO-demo-2026`) com simulação de perfil institucional de gestão ambiental.
   - **Modo Demonstrativo (Acesso Rápido)**: Botão explícito destacado (*"✦ Entrar no Modo Demonstrativo (Acesso Rápido)"*) que dispensa preenchimento de campos e direciona avaliadores ao dashboard em 1 clique, com perfil de "Acesso Demonstrativo".
   - **Acesso Público Cidadão**: Links diretos para páginas abertas que não requerem credenciais (`sobre.html` e envio de relatos comunitários).
3. **Guarda de Rotas no Cliente (`sessionStorage`)**:
   - As páginas internas de gestão (`index.html`) verificam a existência de sessão ativa (`equo_auth_session`). Caso ausente, redirecionam o visitante imediatamente para `login.html`.
   - Ao clicar em *"Sair da Demonstração"*, a sessão é eliminada do navegador e a tela de login é reaberta.
4. **Transparência Arquitetural e Limitações**:
   - Como o EQUO adota uma **arquitetura Zero-Build (frontend estático puro)**, a guarda de rotas via JavaScript orienta o fluxo de navegação e evita acessos acidentais ao dashboard, mas **não substitui** autenticação criptográfica segura de backend nem confere sigilo a dados públicos inspecionáveis via console.
   - Na versão produtiva corporativa, o sistema deverá integrar provedores oficiais de identidade (como **Gov.br**, **OAuth2/OpenID Connect** municipal ou SSO corporativo) com verificação de tokens criptografados (JWT) em servidor seguro.

---

## 3. Servidor Local de Desenvolvimento e Demonstração Mobile (`server.py`)

Para permitir testes no celular e apresentações técnicas em tempo real, o projeto inclui o servidor HTTP em Python (`server.py`), projetado para escutar na interface local `0.0.0.0` sem qualquer dependência externa (Zero-Build).

### 3.1 Inicialização e Portas
```bash
# Execução padrão (porta 3000 na interface 0.0.0.0)
python3 server.py

# Porta alternativa explícita
python3 server.py 8080
```
- O servidor possui mecanismo automático de fallback para as portas `8000`, `8080`, `8888` e `5000` caso a porta padrão esteja ocupada, alertando o usuário no console.
- Para encerrar o servidor com segurança a qualquer momento, pressione `Ctrl + C` no terminal. O socket é fechado graciosamente (`server_close()`), liberando a porta de imediato.

### 3.2 Como Descobrir o Endereço IP Local do Computador
O script detecta automaticamente o IPv4 local da máquina através da interface de rota da rede local. Caso necessite consultar manualmente:
- **Linux:** Execute `hostname -I` ou `ip -4 addr show` no terminal.
- **macOS:** Execute `ipconfig getifaddr en0` (ou `en1` para Wi-Fi).
- **Windows:** Execute `ipconfig` no Prompt de Comando e localize o campo IPv4 no "Adaptador de Rede Sem Fio".

### 3.3 Acesso pelo Celular na Mesma Rede Wi-Fi
1. Conecte o computador e o smartphone na mesma rede sem fio (Wi-Fi).
2. No navegador móvel (Chrome, Safari, Firefox), acesse a URL:
   - **Dashboard Principal:** `http://<IP-LOCAL-DO-COMPUTADOR>:3000/index.html`
   - **Tela de Login:** `http://<IP-LOCAL-DO-COMPUTADOR>:3000/login.html`
   - **Sobre o Projeto:** `http://<IP-LOCAL-DO-COMPUTADOR>:3000/sobre.html`
   - **Configurações:** `http://<IP-LOCAL-DO-COMPUTADOR>:3000/configuracoes.html`
   - **Perfil do Analista:** `http://<IP-LOCAL-DO-COMPUTADOR>:3000/perfil.html`

### 3.4 Diagnóstico e Resolução de Problemas Comuns
- **Bloqueio por Firewall do Sistema:** Se o celular não carregar a página, o firewall do computador pode estar bloqueando portas de entrada. No Linux (Ubuntu/Debian com UFW), libere apenas a porta do servidor:
  ```bash
  sudo ufw allow 3000/tcp comment 'EQUO Dev Server'
  ```
  *Nunca desative o firewall por completo.*
- **Isolamento de Ponto de Acesso (AP/Client Isolation):** Em redes corporativas ou Wi-Fi para visitantes, o roteador pode impedir o tráfego ponto-a-ponto entre celulares e computadores. Nestes casos, conecte ambos em uma rede Wi-Fi doméstica ou ative o Ponto de Acesso Pessoal (roteador Wi-Fi) do celular e conecte o computador nele.
- **Porta em uso:** Se o terminal informar que a porta está ocupada, o servidor selecionará automaticamente uma porta livre ou você pode especificar uma porta alternativa: `python3 server.py 8080`.

### 3.5 Escopo e Salvaguardas de Segurança
- O servidor local opera exclusivamente na rede local privada (LAN) em que ambos os dispositivos estão conectados.
- **Não há exposição pública na internet:** nenhuma porta é aberta no roteador (UPnP ou port-forwarding) e nenhum tráfego externo acessa o computador.
- O serviço fica ativo unicamente enquanto o terminal do computador estiver aberto com o comando `python3 server.py` em execução.

---

## 4. Guia de Atualização de Bases Territoriais (GeoSampa, CGE-SP e CEM)

Atualmente, o EQUO opera com dados geográficos reais da cidade de São Paulo combinados com indicadores microclimáticos simulados para validação funcional do MVP. Para transitar do MVP para uma operação oficial de produção, siga o procedimento abaixo.

### 3.1 Mapeamento das Fontes Oficiais

| Indicador no EQUO | Campo no Objeto | Fonte Oficial Recomendada | Formato de Origem |
| :--- | :--- | :--- | :--- |
| **Malha Territorial** | `cx`, `cy`, `limites` | [GeoSampa](https://geosampa.prefeitura.sp.gov.br/) (SMUL/PMSP) | Shapefile / GeoJSON (SIRGAS 2000) |
| **Temperatura de Superfície** | `risco` (0–100) | Satélites Landsat 8/9 (TIRS) e Sentinel-3 / INPE | GeoTIFF / Raster (processado em QGIS) |
| **Cobertura de Copas** | `arb` (% de 0 a 100) | PMAU / SVMA — Mapeamento de Cobertura Vegetal de SP | Shapefile de Manchas Arbóreas |
| **Vulnerabilidade Social** | `vuln` (0–100) | CEM/Cepid e Fundação Seade (IPVS — Índice Paulista) | CSV tabular por setor censitário |
| **Histórico de Alagamentos** | `alagamento` (0–100) | CGE-SP / Defesa Civil (Pontos Críticos Intransitáveis) | Relatórios anuais de alagamento |
| **Bacias Hidrográficas** | `baciaHidrografica` | SIURB / GeoSampa (Divisão Hidrográfica de SP) | Shapefile de microbacias |

### 3.2 Estrutura da Matriz de Territórios em `main.js`

Cada território é modelado na matriz `REGIOES` no início de `main.js`:

```javascript
{
  id: 1,
  nome: "Lajeado",
  nomeCurto: "Lajeado",
  zona: "Zona Leste",
  zonaSigla: "ZL",
  pop: 185000,
  risco: 88,             // 0 a 100: Risco térmico de superfície
  arb: 12,               // 0 a 100: Percentual de cobertura arbórea
  vuln: 82,              // 0 a 100: Índice de vulnerabilidade social
  saude: 75,             // 0 a 100: Internações por doenças cardiorrespiratórias
  alagamento: 65,        // 0 a 100: Susceptibilidade a alagamentos (CGE)
  impermeab: 82,         // 0 a 100: Taxa de solo impermeabilizado
  baciaHidrografica: "Bacia do Rio Itaquera / Aricanduva",
  pontosAlagamento: [
    { local: "Av. Nordestina alt. 5800", criticidade: "Alta" }
  ],
  dadosCompletos: true,  // false caso esteja sob levantamento em campo
  tipo: "distrito"       // "distrito" | "sub-regiao" | "area-critica"
}
```

### 3.3 Procedimento para Substituição dos Dados Simulados

1. **Extração e Normalização:** Ao baixar os dados dos portais públicos (ex.: shapefile do GeoSampa ou tabela de alagamentos do CGE), normalize os valores para a escala percentual de 0 a 100 utilizando método Min-Max ou percentis municipais.
2. **Atualização da Matriz:** Edite a variável `REGIOES` em `main.js` inserindo os valores apurados.
3. **Territórios sob Levantamento:** Caso algum território possua carência de medições recentes (como no caso de `Parelheiros`), marque `dadosCompletos: false`. A aplicação lidará automaticamente com o status não consolidado, protegendo a análise contra subestimações de risco.
---

## 4. Diretrizes de Responsividade Mobile e Experiência do Usuário (Smartphones e Tablets)

Para assegurar navegação confortável e ágil em dispositivos móveis (360px a 768px), o EQUO adota regras consolidadas de UI/UX responsiva:

### 4.1 Menu Lateral Compacto e Recolhível (Hamburger)
- Em telas com largura $\le 768\text{px}$, a barra lateral (`aside.sidebar`) é transformada em um cabeçalho compacto de topo.
- O botão `#btn-sidebar-toggle` controla a exibição da lista de navegação com atributos acessíveis (`aria-expanded="false"`, `aria-label="Abrir menu de navegação"`).
- O menu se fecha automaticamente ao selecionar qualquer link interno, ao tocar fora do menu ou ao pressionar a tecla `Esc`.

### 4.2 Indicadores Resumidos (KPIs) em Grade 2x2
- Os 4 cartões de indicadores são dispostos em matriz compacta de duas colunas (`repeat(2, 1fr)`), suprimindo descrições secundárias redundantes e mantendo foco no valor numérico e na variação percentual.
- Reduz a altura vertical ocupada de $\approx 540\text{px}$ para $\approx 220\text{px}$, permitindo ao usuário visualizar imediatamente o mapa e os dados operacionais.

### 4.3 Mapa Territorial Fluido no Celular
- Configurado com `touch-action: pan-y`, viabilizando rolagem vertical natural da página com o polegar sem capturar o toque de rolagem de forma acidental.
- Altura controlada ($\le 290\text{px}$) com controles de zoom e centralização em dimensões confortáveis para toque ($\ge 32\text{px} \times 32\text{px}$).

### 4.4 Tabela de Territórios em Cartões Responsivos (Mobile Card View)
- Em vez de uma tabela ampla de 9 colunas que exige rolagem horizontal desconfortável, cada linha `<tr>` é reestruturada em um cartão independente com borda suave, fundo contrastante e métricas dispostas em grade 2x2 interna (`Calor`, `Vegetação`, `Vulnerab.`, `Alagamento`).
- O botão *"Inspecionar"* ocupa a largura total inferior do cartão, facilitando o toque com o polegar para sincronizar o mapa e o dossiê.

### 4.5 Posicionamento Seguro do VLibras
- O botão de acessibilidade em Libras é fixado em `bottom: 110px; right: 14px;` em viewports móveis, eliminando sobreposições sobre botões de formulário, paginação da tabela ou links institucionais.

### 4.6 Laboratório de Sensibilidade Recolhível
- A seção experimental de cenários alternativos conta com o botão `#btn-toggle-lab` (*"Recolher"* / *"Expandir simulações"*), permitindo ao gestor recolher o laboratório com 1 clique para focar exclusivamente no mapa e no dossiê técnico.

---

## 5. Matriz Territorial e Atualização de Dados Municipais

### 5.1 Fontes Oficiais Homologadas
- **Malha Cartográfica e Limites dos 96 Distritos:** GeoSampa (Prefeitura de São Paulo / SMUL).
- **Cobertura Vegetal e Déficit Arbóreo:** Plano Municipal de Arborização Urbana (PMAU) / SVMA.
- **Histórico e Pontos Críticos de Alagamentos:** Centro de Gerenciamento de Emergências Climáticas (CGE SP).
- **Vulnerabilidade Socioeconômica:** Índice Paulista de Vulnerabilidade Social (IPVS / Fundação Seade) e Centro de Estudos da Metrópole (CEM).

### 5.2 Estrutura da Matriz de Territórios em `main.js`

Cada território é modelado na matriz `REGIOES` no início de `main.js`:

```javascript
{
  id: 1,
  nome: "Lajeado",
  nomeCurto: "Lajeado",
  zona: "Zona Leste",
  zonaSigla: "ZL",
  pop: 185000,
  risco: 88,             // 0 a 100: Risco térmico de superfície
  arb: 12,               // 0 a 100: Percentual de cobertura arbórea
  vuln: 82,              // 0 a 100: Índice de vulnerabilidade social
  saude: 75,             // 0 a 100: Internações por doenças cardiorrespiratórias
  alagamento: 65,        // 0 a 100: Susceptibilidade a alagamentos (CGE)
  impermeab: 82,         // 0 a 100: Taxa de solo impermeabilizado
  baciaHidrografica: "Bacia do Rio Itaquera / Aricanduva",
  pontosAlagamento: [
    { local: "Av. Nordestina alt. 5800", criticidade: "Alta" }
  ],
  dadosCompletos: true,  // false caso esteja sob levantamento em campo
  tipo: "distrito"       // "distrito" | "sub-regiao" | "area-critica"
}
```

### 5.3 Procedimento para Substituição dos Dados Simulados

1. **Extração e Normalização:** Ao baixar os dados dos portais públicos (ex.: shapefile do GeoSampa ou tabela de alagamentos do CGE), normalize os valores para a escala percentual de 0 a 100 utilizando método Min-Max ou percentis municipais.
2. **Atualização da Matriz:** Edite a variável `REGIOES` em `main.js` inserindo os valores apurados.
3. **Territórios sob Levantamento:** Caso algum território possua carência de medições recentes (como no caso de `Parelheiros`), marque `dadosCompletos: false`. A aplicação lidará automaticamente com o status não consolidado, protegendo a análise contra subestimações de risco.
4. **Fórmula Multicritério:** A prioridade é calculada deterministicamente em `calcPrioridade(r)`:
   $$\text{Score Base} = (\text{risco} \times 0.40) + ((100 - \text{arb}) \times 0.35) + (\text{vuln} \times 0.25)$$
   Não altere os pesos base sem validação prévia com o comitê técnico da SVMA/SMSUB.

---

## 6. Privacidade, LGPD e Moderação Cidadã (Vozes do Território)

A seção **Vozes do Território e Contribuições Comunitárias** é um canal colaborativo para relatos de campo. Sua operação exige rigoroso cumprimento da **Lei Geral de Proteção de Dados (Lei nº 13.709/2018 - LGPD)**.

### 6.1 Diretrizes de Minimização de Dados (Art. 6º, III da LGPD)

- **Proibição de Dados Pessoais Sensíveis:** O formulário não deve coletar CPF, RG, telefone, endereço residencial com número de lote ou dados biométricos.
- **Localização Aproximada:** Instrua o usuário a fornecer apenas pontos de referência públicos (ex.: cruzamentos, praças, estações), nunca a numeração de domicílios particulares.
- **Identificação Opcional:** O campo de identificação aceita pseudônimos ou papéis comunitários (ex.: *"Morador da região"*, *"Agente Comunitária de Saúde"*), garantindo o anonimato de quem relata.
- **Diretrizes para Imagens:** Aceitar apenas registros fotográficos de vias, calçadas, valas ou áreas verdes. Rejeitar ou desfocar fotos contendo rostos de pedestres ou placas de automóveis.

### 6.2 Sanitização e Segurança Contra XSS

Todas as strings exibidas na interface são higienizadas via função `esc(texto)` em `main.js`, convertendo caracteres perigosos (`<`, `>`, `&`, `"`, `'`) em entidades HTML seguras antes da renderização no DOM.

### 6.3 Transição de Armazenamento: LocalStorage para Backend de Nuvem

No MVP atual, os relatos são salvos localmente no navegador via chave `equo_vozes_contribs`. Para a versão oficial integrada:
1. Desenvolver uma API REST (ou Serverless Function na Vercel/AWS) com banco de dados PostgreSQL/PostGIS.
2. Implementar fluxo de moderação:
   $$\text{Recebido} \longrightarrow \text{Aguardando Análise} \longrightarrow \text{Em Análise Técnica} \longrightarrow \text{Verificado em Campo} \longrightarrow \text{Incorporado ao Plano}$$
3. Disponibilizar um termo de consentimento livre e esclarecido antes do envio.

---

## 7. Plano de Contingência Operacional

| Cenário de Falha | Impacto Potencial | Procedimento de Contingência |
| :--- | :--- | :--- |
| **Indisponibilidade do Leaflet CDN** | O mapa vetorial pode não carregar ou não responder a cliques. | A lista de territórios e a tabela de prioridades continuam 100% operantes. Todos os dados permanecem acessíveis fora do mapa. Se persistir, hospede os arquivos `leaflet.css` e `leaflet.js` localmente no diretório do projeto. |
| **Indisponibilidade do VLibras (`vlibras.gov.br`)** | O avatar de tradução de Libras pode não iniciar. | A rotina `initVLibrasResiliente()` em `shared.js` captura a falha com timeout e listener `onerror`. A interface não trava e os recursos nativos (alto contraste, aumento de fonte e leitor de tela) continuam ativos. |
| **LocalStorage Restrito ou Corrompido** | Falha na leitura de preferências ou envio de relatos. | Todos os acessos a `localStorage` são encapsulados em blocos `try/catch`. O EQUO recorre à memória da sessão atual sem emitir erros impeditivos no console. |
| **Necessidade de Rollback Imediato** | Erro em produção após deploy no repositório. | Na Vercel, acesse a aba **Deployments**, localize a versão estável anterior e clique em **Instant Rollback**. No Git, execute `git revert HEAD` e realize o push. |

---

## 8. Custódia Técnica, Governança e Ciclo de Commits

### 7.1 Versionamento Semântico (SemVer)

- **Versão Atual:** `v0.9.0-mvp` (Protótipo experimental com cobertura multiescalar, acessibilidade, laboratório e rodapé).
- **v0.9.x:** Correções de estilo, refinamentos textuais e testes de usabilidade.
- **v1.0.0:** Substituição oficial dos dados simulados pelas bases completas do GeoSampa/CGE e homologação governamental.

### 7.2 Checklist Obrigatório Antes de Novos Commits

Antes de consolidar alterações no repositório, execute a seguinte lista de verificação:
- [ ] O código preserva JavaScript puro (sem transpiladores ou dependências npm obrigatórias de build)?
- [ ] A paleta verde-esmeralda institucional e o tema escuro funcionam de forma consistente em todas as 4 páginas?
- [ ] O rodapé institucional e o widget VLibras estão presentes em `index.html`, `sobre.html`, `configuracoes.html` e `perfil.html`?
- [ ] Os dados territoriais e a Área Experimental continuam identificados com caráter demonstrativo e experimental?
- [ ] Não há vazamento de credenciais, chaves de API, senhas ou arquivos temporários (`.env`, `__pycache__`)?
- [ ] Os testes E2E executaram com 100% de sucesso e sem erros no console?
- [ ] O commit recebeu autorização explícita do responsável pelo projeto antes da execução?

---

*Documento mantido pela equipe técnica do Projeto EQUO — Equidade Urbana e Clima (São Paulo, SP).*
