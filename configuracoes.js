/* ═══════════════════════════════════════════════════════════════
   EQUO — Gerenciador de Configurações e Preferências (MVP)
   ═══════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  // Elementos do DOM
  var chkDark = document.getElementById("chk-dark-theme");
  var chkContrast = document.getElementById("chk-high-contrast");
  var chkMotion = document.getElementById("chk-reduce-motion");
  var selFont = document.getElementById("sel-font-size");
  var selLayer = document.getElementById("sel-default-layer");
  var btnReset = document.getElementById("btn-reset-preferences");
  var toastEl = document.getElementById("settings-toast");
  var toastTimer = null;

  function mostrarToast(mensagem) {
    if (!toastEl) return;
    toastEl.querySelector(".toast-msg").textContent = mensagem || "Preferência atualizada com sucesso!";
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2500);
  }

  function carregarPreferencias() {
    try {
      // Tema escuro
      var isDark = localStorage.getItem("equo_theme") === "dark";
      if (chkDark) chkDark.checked = isDark;

      // Alto contraste
      var contrast = localStorage.getItem("equo_high_contrast") === "true";
      if (chkContrast) chkContrast.checked = contrast;
      document.body.classList.toggle("high-contrast", contrast);

      // Redução de movimento
      var motion = localStorage.getItem("equo_reduce_motion") === "true";
      if (chkMotion) chkMotion.checked = motion;
      document.body.classList.toggle("reduce-motion", motion);

      // Tamanho de fonte
      var fontSize = localStorage.getItem("equo_font_size") || "normal";
      if (selFont) selFont.value = fontSize;
      document.body.classList.remove("text-scale-large", "text-scale-small");
      if (fontSize === "large") document.body.classList.add("text-scale-large");
      else if (fontSize === "small") document.body.classList.add("text-scale-small");

      // Camada padrão
      var defLayer = localStorage.getItem("equo_default_layer") || "prioridade";
      if (selLayer) selLayer.value = defLayer;

      // Aplica preferências compartilhadas
      if (window.EquoShared && typeof window.EquoShared.aplicarPreferencias === "function") {
        window.EquoShared.aplicarPreferencias();
      }
    } catch (err) {
      console.warn("[EQUO] Não foi possível acessar o LocalStorage:", err);
    }
  }

  function salvarPreferencia(chave, valor, mensagem) {
    try {
      localStorage.setItem(chave, valor);
      if (window.EquoShared && typeof window.EquoShared.aplicarPreferencias === "function") {
        window.EquoShared.aplicarPreferencias();
      }
      mostrarToast(mensagem);
    } catch (err) {
      console.warn("[EQUO] Erro ao gravar preferência:", err);
    }
  }

  function initListeners() {
    // Alternância de Tema Escuro / Claro
    if (chkDark) {
      chkDark.addEventListener("change", function () {
        var ativo = this.checked;
        var novoTema = ativo ? "dark" : "light";
        if (window.EquoShared && typeof window.EquoShared.setTema === "function") {
          window.EquoShared.setTema(novoTema);
        } else {
          salvarPreferencia("equo_theme", novoTema);
        }
        mostrarToast(ativo ? "Modo escuro (tema grafite) ativado." : "Modo claro padrão ativado.");
      });
    }

    // Alternância de alto contraste
    if (chkContrast) {
      chkContrast.addEventListener("change", function () {
        var ativo = this.checked;
        salvarPreferencia("equo_high_contrast", ativo ? "true" : "false",
          ativo ? "Modo de alto contraste ativado." : "Modo de alto contraste desativado.");
      });
    }

    // Redução de movimento
    if (chkMotion) {
      chkMotion.addEventListener("change", function () {
        var ativo = this.checked;
        salvarPreferencia("equo_reduce_motion", ativo ? "true" : "false",
          ativo ? "Animações reduzidas." : "Animações padrão reativadas.");
      });
    }

    // Escala de texto
    if (selFont) {
      selFont.addEventListener("change", function () {
        var val = this.value;
        salvarPreferencia("equo_font_size", val, "Escala de texto atualizada.");
      });
    }

    // Camada padrão do mapa
    if (selLayer) {
      selLayer.addEventListener("change", function () {
        var val = this.value;
        salvarPreferencia("equo_default_layer", val, "Camada inicial do mapa definida.");
      });
    }

    // Filtro interativo de busca nas configurações
    var inputBusca = document.getElementById("busca-conf");
    if (inputBusca) {
      inputBusca.addEventListener("input", function () {
        var termo = this.value.toLowerCase().trim();
        var cards = document.querySelectorAll(".settings-card");
        cards.forEach(function (card) {
          var rows = card.querySelectorAll(".settings-item-row");
          var cardTemMatch = false;
          rows.forEach(function (row) {
            var txt = row.textContent.toLowerCase();
            var match = !termo || txt.indexOf(termo) !== -1;
            row.style.display = match ? "" : "none";
            if (match) cardTemMatch = true;
          });
          var headerTxt = (card.querySelector(".settings-card-header") || {}).textContent || "";
          if (headerTxt.toLowerCase().indexOf(termo) !== -1) {
            cardTemMatch = true;
            rows.forEach(function (r) { r.style.display = ""; });
          }
          card.style.display = cardTemMatch ? "" : "none";
        });
      });
    }

    // Redefinir preferências
    if (btnReset) {
      btnReset.addEventListener("click", function () {
        try {
          localStorage.removeItem("equo_high_contrast");
          localStorage.removeItem("equo_reduce_motion");
          localStorage.removeItem("equo_font_size");
          localStorage.removeItem("equo_default_layer");
          if (window.EquoShared && typeof window.EquoShared.setTema === "function") {
            window.EquoShared.setTema("light");
          } else {
            localStorage.removeItem("equo_theme");
          }
          carregarPreferencias();
          if (inputBusca) {
            inputBusca.value = "";
            inputBusca.dispatchEvent(new Event("input"));
          }
          mostrarToast("Todas as preferências foram restauradas para o padrão.");
        } catch (err) {
          console.warn("[EQUO] Erro ao redefinir preferências:", err);
        }
      });
    }
  }

  // Sincroniza quando o tema mudar via botão do cabeçalho ou outra aba
  window.addEventListener("equo:themechange", function (e) {
    if (chkDark) {
      chkDark.checked = e.detail && e.detail.theme === "dark";
    }
  });

  var initialized = false;
  function init() {
    if (initialized) return;
    initialized = true;
    carregarPreferencias();
    initListeners();
  }

  // Inicialização segura única
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
