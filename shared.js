/**
 * EQUO — Utilitários Compartilhados (shared.js)
 * ─────────────────────────────────────────────────────────────
 * Responsável por:
 * 1. Aplicação imediata de preferências (Tema Escuro/Claro, Alto Contraste,
 *    Redução de Movimento, Escala de Fonte).
 * 2. Sistema funcional de Notificações Demonstrativas (persistido via LocalStorage).
 * 3. Menu suspenso acessível do Perfil Demonstrativo do Usuário.
 * 4. Sincronização do nome de exibição do gestor em todas as telas.
 * ─────────────────────────────────────────────────────────────
 */

(function initEquoShared() {
  "use strict";

  /* ══ 1. PREFERÊNCIAS DE TEMA E ACESSIBILIDADE ═══════════════ */
  function aplicarPreferenciasSalvas() {
    try {
      // Tema Escuro (Modern ChatGPT Slate & Charcoal)
      var isDark = localStorage.getItem("equo_theme") === "dark";
      if (isDark) {
        document.documentElement.classList.add("dark-theme");
        if (document.body) document.body.classList.add("dark-theme");
      } else {
        document.documentElement.classList.remove("dark-theme");
        if (document.body) document.body.classList.remove("dark-theme");
      }

      // Sincroniza botão de atalho rápido no cabeçalho
      var btnTheme = document.getElementById("btn-toggle-theme");
      if (btnTheme) {
        btnTheme.setAttribute("aria-label", isDark ? "Alternar para Modo Claro" : "Alternar para Modo Escuro");
        btnTheme.setAttribute("title", isDark ? "Alternar para Modo Claro" : "Alternar para Modo Escuro");
        var useTag = btnTheme.querySelector("use");
        if (useTag) {
          useTag.setAttribute("href", isDark ? "#i-sun" : "#i-moon");
        }
      }

      // Sincroniza checkbox na página de configurações
      var chkDark = document.getElementById("chk-dark-theme");
      if (chkDark) {
        chkDark.checked = isDark;
      }

      // Modo de Alto Contraste
      if (localStorage.getItem("equo_high_contrast") === "true") {
        if (document.body) document.body.classList.add("high-contrast");
      } else {
        if (document.body) document.body.classList.remove("high-contrast");
      }

      // Redução de Movimento
      if (localStorage.getItem("equo_reduce_motion") === "true") {
        if (document.body) document.body.classList.add("reduce-motion");
      } else {
        if (document.body) document.body.classList.remove("reduce-motion");
      }

      // Escala de Texto
      var fs = localStorage.getItem("equo_font_size");
      if (document.body) {
        document.body.classList.remove("text-scale-large", "text-scale-small");
        if (fs === "large") {
          document.body.classList.add("text-scale-large");
        } else if (fs === "small") {
          document.body.classList.add("text-scale-small");
        }
      }
    } catch (e) {
      console.warn("[EQUO] Não foi possível ler preferências do LocalStorage:", e);
    }
  }

  // Executa imediatamente para evitar qualquer piscamento visual (FOUC)
  aplicarPreferenciasSalvas();

  /* ══ 2. GESTÃO DO NOME DE EXIBIÇÃO E SAUDAÇÃO (MVP) ════════ */
  function getNomeUsuario() {
    try {
      var n = localStorage.getItem("equo_user_name");
      if (n && n.trim().length >= 2) return n.trim();
    } catch (e) {}
    return "";
  }

  function getCargoUsuario() {
    try {
      var c = localStorage.getItem("equo_user_role");
      if (c && c.trim().length >= 2) return c.trim();
    } catch (e) {}
    return "";
  }

  function getSaudacao() {
    var nome = getNomeUsuario();
    if (nome) {
      return "Olá, " + nome + "!";
    }
    return "Olá! Bem-vindo ao EQUO.";
  }

  function sincronizarNomeUsuario() {
    var nome = getNomeUsuario();
    var saudacao = getSaudacao();
    var cargo = getCargoUsuario();

    // 1. Atualiza saudação principal (ex.: h1#t-ola no Dashboard ou .user-greeting)
    var elOla = document.getElementById("t-ola");
    if (elOla) {
      elOla.textContent = saudacao;
    }
    document.querySelectorAll(".user-greeting").forEach(function(el) {
      el.textContent = saudacao;
    });

    // 2. Atualiza elementos com nome de exibição no cabeçalho e perfil
    document.querySelectorAll(".user-display-name").forEach(function(el) {
      el.textContent = nome || "Acesso Demonstrativo";
    });

    // 3. Atualiza rótulo de cargo/função apenas quando houver informação
    document.querySelectorAll(".user-role-label").forEach(function(el) {
      if (cargo) {
        el.textContent = cargo;
        el.style.display = "";
      } else {
        el.textContent = "Painel Demonstrativo — MVP";
      }
    });

    var profileRoleTag = document.querySelector(".profile-role-tag");
    if (profileRoleTag) {
      if (cargo) {
        profileRoleTag.innerHTML = '<svg class="ic ic-sm" aria-hidden="true"><use href="#i-check"/></svg> ' + cargo;
        profileRoleTag.style.display = "inline-flex";
      } else {
        profileRoleTag.style.display = "none";
      }
    }
  }

  /* ══ 3. SISTEMA DE NOTIFICAÇÕES DEMONSTRATIVAS (MVP) ════════ */
  var NOTIFICACOES_DADOS = [
    {
      id: "notif-transparencia",
      categoria: "Transparência",
      badgeCls: "notif-badge-transp",
      titulo: "Indicadores microclimáticos simulados",
      mensagem: "Os valores térmicos e de cobertura arbórea apresentados são estimativas estruturadas para teste do protótipo (MVP) e não substituem medições oficiais.",
      hora: "Demonstração ativa"
    },
    {
      id: "notif-governanca",
      categoria: "Governança",
      badgeCls: "notif-badge-gov",
      titulo: "Validação técnica humana obrigatória",
      mensagem: "As recomendações e pontuações do sistema são estritamente consultivas. Nenhuma intervenção urbana deve ser executada sem vistoria e despacho presencial.",
      hora: "Regra essencial"
    },
    {
      id: "notif-ambiente",
      categoria: "Protótipo",
      badgeCls: "notif-badge-amb",
      titulo: "Ambiente demonstrativo — Recorte SP",
      mensagem: "A malha de 30 distritos utiliza polígonos cartográficos de São Paulo com telemetria em fase de parametrização conceitual.",
      hora: "Versão MVP 1.2"
    }
  ];

  function getLidasIds() {
    try {
      var raw = localStorage.getItem("equo_notificacoes_lidas");
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  }

  function salvarLidasIds(arr) {
    try {
      localStorage.setItem("equo_notificacoes_lidas", JSON.stringify(arr));
    } catch (e) {}
  }

  function marcarComoLida(id) {
    var lidas = getLidasIds();
    if (lidas.indexOf(id) === -1) {
      lidas.push(id);
      salvarLidasIds(lidas);
    }
    renderNotificacoes();
  }

  function marcarTodasComoLidas() {
    var todas = NOTIFICACOES_DADOS.map(function(n) { return n.id; });
    salvarLidasIds(todas);
    renderNotificacoes();
  }

  function restaurarNotificacoes() {
    salvarLidasIds([]);
    renderNotificacoes();
  }

  function renderNotificacoes() {
    var btnBell = document.getElementById("btn-notificacoes");
    var bellDot = document.getElementById("bell-dot");
    var bellCount = document.getElementById("bell-count");
    var painel = document.getElementById("painel-notificacoes");

    if (!btnBell) return;

    var lidas = getLidasIds();
    var naoLidas = NOTIFICACOES_DADOS.filter(function(n) {
      return lidas.indexOf(n.id) === -1;
    });

    var qtdNaoLidas = naoLidas.length;

    // Atualiza indicadores no botão do sino
    if (bellDot) {
      bellDot.style.display = qtdNaoLidas > 0 ? "block" : "none";
    }
    if (bellCount) {
      if (qtdNaoLidas > 0) {
        bellCount.textContent = qtdNaoLidas;
        bellCount.style.display = "flex";
      } else {
        bellCount.style.display = "none";
      }
    }

    btnBell.setAttribute("aria-label",
      qtdNaoLidas > 0
        ? "Notificações: " + qtdNaoLidas + " alerta" + (qtdNaoLidas > 1 ? "s" : "") + " demonstrativo" + (qtdNaoLidas > 1 ? "s" : "") + " não lido" + (qtdNaoLidas > 1 ? "s" : "")
        : "Notificações: nenhuma notificação pendente"
    );

    // Renderiza o interior do painel de notificações
    if (painel) {
      var html =
        '<div class="notif-header">' +
          '<div class="notif-header-title">' +
            '<svg class="ic ic-sm" aria-hidden="true"><use href="#i-bell"/></svg>' +
            '<strong>Notificações do Protótipo</strong>' +
            (qtdNaoLidas > 0 ? '<span class="notif-unread-pill">' + qtdNaoLidas + ' nova' + (qtdNaoLidas > 1 ? 's' : '') + '</span>' : '') +
          '</div>' +
          '<div class="notif-header-actions">' +
            (qtdNaoLidas > 0 ? '<button type="button" id="btn-marcar-todas" class="notif-btn-action" title="Marcar todas como lidas">Marcar lidas</button>' : '') +
            '<button type="button" id="btn-fechar-notif" class="notif-btn-close" aria-label="Fechar painel de notificações" title="Fechar painel (Esc)">&times;</button>' +
          '</div>' +
        '</div>' +
        '<div class="notif-list" role="feed" aria-label="Lista de notificações">';

      if (NOTIFICACOES_DADOS.length === 0 || (qtdNaoLidas === 0 && lidas.length === NOTIFICACOES_DADOS.length)) {
        html +=
          '<div class="notif-empty-state" role="status">' +
            '<span class="notif-empty-icon" aria-hidden="true">✓</span>' +
            '<p class="notif-empty-title">Você está em dia!</p>' +
            '<p class="notif-empty-desc">Nenhuma notificação não lida no ambiente demonstrativo.</p>' +
            '<button type="button" id="btn-restaurar-notifs" class="btn btn-xs btn-ghost" style="margin-top: 8px;">Restaurar notificações demonstrativas</button>' +
          '</div>';
      } else {
        NOTIFICACOES_DADOS.forEach(function(item) {
          var isLida = lidas.indexOf(item.id) !== -1;
          html +=
            '<article class="notif-item ' + (isLida ? 'notif-lida' : 'notif-nao-lida') + '" data-id="' + item.id + '" tabindex="0">' +
              '<div class="notif-item-top">' +
                '<span class="notif-badge ' + item.badgeCls + '">' + item.categoria + '</span>' +
                '<span class="notif-hora">' + item.hora + '</span>' +
              '</div>' +
              '<h4 class="notif-item-title">' + item.titulo + '</h4>' +
              '<p class="notif-item-msg">' + item.mensagem + '</p>' +
              (!isLida ? '<div class="notif-item-foot"><button type="button" class="btn-marcar-uma" data-id="' + item.id + '" aria-label="Marcar como lida">✓ Marcar como lida</button></div>' : '') +
            '</article>';
        });
      }

      html += '</div>';
      painel.innerHTML = html;

      // Eventos internos do painel
      var btnFechar = painel.querySelector("#btn-fechar-notif");
      if (btnFechar) {
        btnFechar.addEventListener("click", function(e) {
          e.preventDefault();
          e.stopPropagation();
          fecharPainelNotificacoes();
        });
      }

      var btnMarcarTodas = painel.querySelector("#btn-marcar-todas");
      if (btnMarcarTodas) {
        btnMarcarTodas.addEventListener("click", function(e) {
          e.preventDefault();
          e.stopPropagation();
          marcarTodasComoLidas();
        });
      }

      var btnRestaurar = painel.querySelector("#btn-restaurar-notifs");
      if (btnRestaurar) {
        btnRestaurar.addEventListener("click", function(e) {
          e.preventDefault();
          e.stopPropagation();
          restaurarNotificacoes();
        });
      }

      painel.querySelectorAll(".btn-marcar-uma").forEach(function(btn) {
        btn.addEventListener("click", function(e) {
          e.preventDefault();
          e.stopPropagation();
          var id = this.getAttribute("data-id");
          if (id) marcarComoLida(id);
        });
      });
    }
  }

  function abrirPainelNotificacoes() {
    var btn = document.getElementById("btn-notificacoes");
    var painel = document.getElementById("painel-notificacoes");
    if (!painel || !btn) return;

    // Fecha menu de usuário se estiver aberto
    fecharMenuUsuario();

    painel.hidden = false;
    painel.classList.add("visible");
    btn.setAttribute("aria-expanded", "true");

    // Move foco acessível para o botão de fechar ou primeiro item
    var firstFocusable = painel.querySelector("#btn-fechar-notif, button, [tabindex='0']");
    if (firstFocusable) firstFocusable.focus();
  }

  function fecharPainelNotificacoes() {
    var btn = document.getElementById("btn-notificacoes");
    var painel = document.getElementById("painel-notificacoes");
    if (!painel) return;

    painel.hidden = true;
    painel.classList.remove("visible");
    if (btn) {
      btn.setAttribute("aria-expanded", "false");
    }
  }

  /* ══ 4. MENU SUSPENSO DO PERFIL DO USUÁRIO ══════════════════ */
  function renderMenuUsuario() {
    var wrapper = document.getElementById("user-menu-wrapper");
    var menu = document.getElementById("user-dropdown-menu");
    if (!wrapper || !menu) return;

    var nome = getNomeUsuario();

    menu.innerHTML =
      '<div class="user-menu-header">' +
        '<div class="avatar avatar-sm" aria-hidden="true">' +
          '<svg viewBox="0 0 36 36" width="30" height="30">' +
            '<circle cx="18" cy="18" r="18" fill="#1b8a63" />' +
            '<circle cx="18" cy="14" r="6" fill="#e8f5f0" />' +
            '<path d="M8 30c0-5 4.5-8 10-8s10 3 10 8" fill="#e8f5f0" />' +
          '</svg>' +
        '</div>' +
        '<div class="user-menu-info">' +
          '<strong class="user-display-name">' + (nome || 'Acesso Demonstrativo') + '</strong>' +
          '<small>Perfil Demonstrativo • MVP</small>' +
        '</div>' +
      '</div>' +
      '<div class="user-menu-items" role="menu">' +
        '<a href="perfil.html" class="user-menu-item" role="menuitem">' +
          '<svg class="ic ic-sm" aria-hidden="true"><use href="#i-user"/></svg>' +
          '<span>Meu Perfil Demonstrativo</span>' +
        '</a>' +
        '<a href="configuracoes.html" class="user-menu-item" role="menuitem">' +
          '<svg class="ic ic-sm" aria-hidden="true"><use href="#i-settings"/></svg>' +
          '<span>Configurações da Plataforma</span>' +
        '</a>' +
        '<a href="sobre.html" class="user-menu-item" role="menuitem">' +
          '<svg class="ic ic-sm" aria-hidden="true"><use href="#i-info"/></svg>' +
          '<span>Sobre o Projeto & Metodologia</span>' +
        '</a>' +
        '<hr class="user-menu-divider" aria-hidden="true">' +
        '<a href="login.html" class="user-menu-item user-menu-item-logout" role="menuitem">' +
          '<svg class="ic ic-sm" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '<span>Sair da Demonstração</span>' +
        '</a>' +
      '</div>';

    var linkLogout = menu.querySelector(".user-menu-item-logout");
    if (linkLogout) {
      linkLogout.addEventListener("click", function() {
        try {
          sessionStorage.removeItem("equo_auth_session");
          localStorage.removeItem("equo_auth_session");
        } catch (e) {}
      });
    }
  }

  function abrirMenuUsuario() {
    var btn = document.getElementById("btn-user-profile");
    var menu = document.getElementById("user-dropdown-menu");
    if (!menu || !btn) return;

    // Fecha painel de notificações se estiver aberto
    fecharPainelNotificacoes();

    renderMenuUsuario();
    menu.hidden = false;
    menu.classList.add("visible");
    btn.setAttribute("aria-expanded", "true");

    var firstLink = menu.querySelector("a");
    if (firstLink) firstLink.focus();
  }

  function fecharMenuUsuario() {
    var btn = document.getElementById("btn-user-profile");
    var menu = document.getElementById("user-dropdown-menu");
    if (!menu) return;

    menu.hidden = true;
    menu.classList.remove("visible");
    if (btn) {
      btn.setAttribute("aria-expanded", "false");
    }
  }

  /* ══ 5. INICIALIZAÇÃO DE EVENTOS DE CABEÇALHO ═══════════════ */
  function initHeaderControls() {
    // 1. Sino de notificações: DEVE COMEÇAR FECHADO
    var btnBell = document.getElementById("btn-notificacoes");
    var painelNotif = document.getElementById("painel-notificacoes");

    if (painelNotif) {
      painelNotif.hidden = true;
      painelNotif.classList.remove("visible");
    }

    if (btnBell) {
      btnBell.removeAttribute("disabled");
      btnBell.setAttribute("aria-haspopup", "dialog");
      btnBell.setAttribute("aria-expanded", "false");

      btnBell.addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        var isOpen = painelNotif && !painelNotif.hidden && painelNotif.classList.contains("visible");
        if (isOpen) {
          fecharPainelNotificacoes();
        } else {
          abrirPainelNotificacoes();
        }
      });
    }

    // 2. Botão de perfil do usuário
    var btnUser = document.getElementById("btn-user-profile");
    var menuUser = document.getElementById("user-dropdown-menu");

    if (menuUser) {
      menuUser.hidden = true;
      menuUser.classList.remove("visible");
    }

    if (btnUser) {
      btnUser.setAttribute("aria-haspopup", "menu");
      btnUser.setAttribute("aria-expanded", "false");

      btnUser.addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        var isOpen = menuUser && !menuUser.hidden && menuUser.classList.contains("visible");
        if (isOpen) {
          fecharMenuUsuario();
        } else {
          abrirMenuUsuario();
        }
      });
    }

    // 3. Botão de alternância rápida de Tema (Modo Escuro / Modo Claro)
    var btnThemeToggle = document.getElementById("btn-toggle-theme");
    if (btnThemeToggle) {
      btnThemeToggle.addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        toggleTema();
      });
    }

    // 4. Fechamento global ao clicar fora
    document.addEventListener("click", function(e) {
      if (painelNotif && !painelNotif.hidden && painelNotif.classList.contains("visible")) {
        if (!painelNotif.contains(e.target) && e.target !== btnBell && !btnBell.contains(e.target)) {
          fecharPainelNotificacoes();
        }
      }
      if (menuUser && !menuUser.hidden && menuUser.classList.contains("visible")) {
        if (!menuUser.contains(e.target) && e.target !== btnUser && !btnUser.contains(e.target)) {
          fecharMenuUsuario();
        }
      }
    });

    // 5. Fechamento global com tecla Escape
    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape" || e.keyCode === 27) {
        if (painelNotif && !painelNotif.hidden && painelNotif.classList.contains("visible")) {
          fecharPainelNotificacoes();
          if (btnBell) btnBell.focus();
        }
        if (menuUser && !menuUser.hidden && menuUser.classList.contains("visible")) {
          fecharMenuUsuario();
          if (btnUser) btnUser.focus();
        }
      }
    });

    // Sincroniza dados
    sincronizarNomeUsuario();
    renderNotificacoes();
    aplicarPreferenciasSalvas();
    initVLibrasResiliente();
    initSidebarMobile();
  }

  /* ══ 3.1. CONTROLE DO MENU MOBILE COMPACTO / HAMBURGER DA SIDEBAR ══ */
  function initSidebarMobile() {
    var btnToggle = document.getElementById("btn-sidebar-toggle");
    var sidebar = document.querySelector(".sidebar");
    if (!btnToggle || !sidebar) return;

    btnToggle.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      var isOpen = sidebar.classList.contains("nav-open");
      if (isOpen) {
        sidebar.classList.remove("nav-open");
        btnToggle.setAttribute("aria-expanded", "false");
        btnToggle.setAttribute("aria-label", "Abrir menu de navegação");
      } else {
        sidebar.classList.add("nav-open");
        btnToggle.setAttribute("aria-expanded", "true");
        btnToggle.setAttribute("aria-label", "Fechar menu de navegação");
      }
    });

    // Fechar ao clicar em qualquer link de navegação na sidebar
    sidebar.querySelectorAll("nav a").forEach(function(link) {
      link.addEventListener("click", function() {
        if (window.innerWidth <= 768 && sidebar.classList.contains("nav-open")) {
          sidebar.classList.remove("nav-open");
          btnToggle.setAttribute("aria-expanded", "false");
          btnToggle.setAttribute("aria-label", "Abrir menu de navegação");
        }
      });
    });

    // Fechar ao clicar fora em mobile
    document.addEventListener("click", function(e) {
      if (window.innerWidth <= 768 && sidebar.classList.contains("nav-open")) {
        if (!sidebar.contains(e.target) && e.target !== btnToggle && !btnToggle.contains(e.target)) {
          sidebar.classList.remove("nav-open");
          btnToggle.setAttribute("aria-expanded", "false");
          btnToggle.setAttribute("aria-label", "Abrir menu de navegação");
        }
      }
    });

    // Fechar com Escape
    document.addEventListener("keydown", function(e) {
      if ((e.key === "Escape" || e.keyCode === 27) && sidebar.classList.contains("nav-open")) {
        sidebar.classList.remove("nav-open");
        btnToggle.setAttribute("aria-expanded", "false");
        btnToggle.setAttribute("aria-label", "Abrir menu de navegação");
        btnToggle.focus();
      }
    });
  }

  /* ══ 4. INICIALIZAÇÃO RESILIENTE DO VLIBRAS (ACESSIBILIDADE EM LIBRAS) ═ */
  function initVLibrasResiliente() {
    var widgetContainer = document.getElementById("vlibras-widget");
    if (!widgetContainer) return;

    // Vincula atalho do footer para abrir o VLibras
    var linkFooterVlibras = document.getElementById("link-footer-vlibras");
    if (linkFooterVlibras) {
      linkFooterVlibras.addEventListener("click", function(e) {
        e.preventDefault();
        var btnVw = document.querySelector("[vw-access-button]");
        if (btnVw) {
          btnVw.click();
        }
      });
    }

    // Se já carregado anteriormente
    if (window.VLibras && typeof window.VLibras.Widget === "function") {
      try {
        new window.VLibras.Widget("https://vlibras.gov.br/app");
      } catch (e) {
        console.warn("[EQUO] Erro ao instanciar VLibras:", e);
      }
      return;
    }

    // Injeção dinâmica e assíncrona com tratamento de falha de rede/timeout
    try {
      var script = document.createElement("script");
      script.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
      script.async = true;
      script.defer = true;

      var timeoutId = setTimeout(function() {
        if (!window.VLibras) {
          console.info("[EQUO] VLibras em espera ou rede externa offline. Acessibilidade nativa WCAG 2.1 AA ativa.");
        }
      }, 3500);

      script.onload = function() {
        clearTimeout(timeoutId);
        try {
          if (window.VLibras && typeof window.VLibras.Widget === "function") {
            new window.VLibras.Widget("https://vlibras.gov.br/app");
          }
        } catch (err) {
          console.warn("[EQUO] Inicialização do VLibras interceptada com segurança:", err);
        }
      };

      script.onerror = function() {
        clearTimeout(timeoutId);
        console.info("[EQUO] Script externo VLibras não carregado (modo offline). A plataforma segue com 100% de suporte nativo.");
      };

      document.head.appendChild(script);
    } catch (err) {
      console.warn("[EQUO] Falha ao tentar carregar VLibras:", err);
    }
  }

  function setTema(novoTema) {
    var tema = (novoTema === "dark") ? "dark" : "light";
    try {
      localStorage.setItem("equo_theme", tema);
    } catch (err) {}
    aplicarPreferenciasSalvas();
    try {
      window.dispatchEvent(new CustomEvent("equo:themechange", { detail: { theme: tema } }));
    } catch (e) {}
    return tema;
  }

  function toggleTema() {
    var isDark = localStorage.getItem("equo_theme") === "dark" ||
      document.documentElement.classList.contains("dark-theme") ||
      (document.body && document.body.classList.contains("dark-theme"));
    return setTema(isDark ? "light" : "dark");
  }

  // Sincronização entre abas/janelas via Storage Event
  window.addEventListener("storage", function(e) {
    if (e.key === "equo_theme" || e.key === "equo_high_contrast" || e.key === "equo_reduce_motion" || e.key === "equo_font_size") {
      aplicarPreferenciasSalvas();
    }
    if (e.key === "equo_user_name" || e.key === "equo_user_role") {
      sincronizarNomeUsuario();
    }
    if (e.key === "equo_notificacoes_lidas") {
      renderNotificacoes();
    }
  });

  // Exporta métodos úteis globalmente para scripts específicos
  window.EquoShared = {
    aplicarPreferencias: aplicarPreferenciasSalvas,
    setTema: setTema,
    toggleTema: toggleTema,
    getTema: function() {
      return localStorage.getItem("equo_theme") === "dark" ? "dark" : "light";
    },
    getNomeUsuario: getNomeUsuario,
    setNomeUsuario: function(novoNome) {
      try {
        if (novoNome && novoNome.trim()) {
          localStorage.setItem("equo_user_name", novoNome.trim());
        } else {
          localStorage.removeItem("equo_user_name");
        }
      } catch (e) {}
      sincronizarNomeUsuario();
      renderMenuUsuario();
    },
    getCargoUsuario: getCargoUsuario,
    setCargoUsuario: function(novoCargo) {
      try {
        if (novoCargo && novoCargo.trim()) {
          localStorage.setItem("equo_user_role", novoCargo.trim());
        } else {
          localStorage.removeItem("equo_user_role");
        }
      } catch (e) {}
      sincronizarNomeUsuario();
    },
    getSaudacao: getSaudacao,
    sincronizarNomeUsuario: sincronizarNomeUsuario,
    marcarComoLida: marcarComoLida,
    marcarTodasComoLidas: marcarTodasComoLidas,
    restaurarNotificacoes: restaurarNotificacoes,
    renderNotificacoes: renderNotificacoes,
    abrirNotificacoes: abrirPainelNotificacoes,
    fecharNotificacoes: fecharPainelNotificacoes
  };

  // Inicializa quando o DOM estiver pronto
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHeaderControls);
  } else {
    initHeaderControls();
  }
})();
