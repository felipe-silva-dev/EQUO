# 🌿 EQUO — Apoio à Decisão para Enfrentamento ao Calor Extremo

> **Plataforma analítica e territorial para apoiar gestores públicos na identificação de vulnerabilidade climática e no planejamento de arborização urbana no município de São Paulo (SP).**

---

## 🎯 Sobre o Projeto

O **EQUO** é um MVP (Produto Mínimo Viável) de inteligência geográfica e microclimática voltado à mitigação de ilhas de calor urbano. A ferramenta integra dados territoriais, índices de cobertura vegetal, risco térmico e vulnerabilidade social de distritos paulistanos, orientando intervenções ambientais prioritárias.

---

## 📂 Estrutura do Repositório

```text
├── index.html          # Dashboard principal do EQUO (São Paulo)
├── styles.css          # Estilos gerais de layout e tipografia
├── components.css      # Estilização de componentes, mapas e gráficos
├── main.js             # Lógica do dashboard, dados dos 30 distritos e interatividade
├── login.html          # Tela de acesso institucional (login demonstrativo)
├── login.css           # Estilos dedicados e responsivos da tela de login
├── login.js            # Validação e controle de acesso demonstrativo
├── server.py           # Servidor HTTP local leve para desenvolvimento/demonstração
├── img/                # Recursos visuais utilizados na interface
│   ├── hero_sp.jpg     # Banner panorâmico urbano de São Paulo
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

Por se tratar de um ambiente demonstrativo (MVP) voltado a apresentações institucionais, a autenticação é simulada no cliente (*client-side*).

Utilize as seguintes credenciais fixas para homologação:

| Campo | Credencial |
| :--- | :--- |
| **E-mail Institucional** | `demo@equo.local` |
| **Senha de Acesso** | `EQUO-demo-2026` |

> ⚠️ **Aviso de Transparência:** Este é um protótipo de apoio à decisão para a Prefeitura de São Paulo. Não utilize senhas reais nem dados pessoais confidenciais.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico:** Estrutura acessível com conformidade WCAG e suporte a leitores de tela.
- **CSS3 Moderno:** Layout responsivo (Flexbox e CSS Grid), variáveis CSS nativas e efeitos de transição.
- **JavaScript (ES6+ Nativo):** Sem dependência de bibliotecas externas pesadas; renderização vetorial e gráficos dinâmicos.
- **Python 3:** Servidor HTTP leve para testes de rede e homologação local.

---

## 🏛️ Contexto Institucional

- **Município:** São Paulo, SP
- **Órgão de Referência:** Secretaria Municipal do Verde e do Meio Ambiente (SVMA)
- **Ano:** 2026
