/* ═══════════════════════════════════════════════════════════════
   EQUO — Gerenciador de Configurações e Preferências (MVP)
   ═══════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  // Elementos do DOM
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

    } catch (err) {
      console.warn("[EQUO] Não foi possível acessar o LocalStorage:", err);
    }
  }

  function salvarPreferencia(chave, valor, mensagem) {
    try {
      localStorage.setItem(chave, valor);
      mostrarToast(mensagem);
    } catch (err) {
      console.warn("[EQUO] Erro ao gravar preferência:", err);
    }
  }

  function initListeners() {
    // Alternância de alto contraste
    if (chkContrast) {
      chkContrast.addEventListener("change", function () {
        var ativo = this.checked;
        document.body.classList.toggle("high-contrast", ativo);
        salvarPreferencia("equo_high_contrast", ativo ? "true" : "false",
          ativo ? "Modo de alto contraste ativado." : "Modo de alto contraste desativado.");
      });
    }

    // Redução de movimento
    if (chkMotion) {
      chkMotion.addEventListener("change", function () {
        var ativo = this.checked;
        document.body.classList.toggle("reduce-motion", ativo);
        salvarPreferencia("equo_reduce_motion", ativo ? "true" : "false",
          ativo ? "Animações reduzidas." : "Animações padrão reativadas.");
      });
    }

    // Escala de texto
    if (selFont) {
      selFont.addEventListener("change", function () {
        var val = this.value;
        document.body.classList.remove("text-scale-large", "text-scale-small");
        if (val === "large") document.body.classList.add("text-scale-large");
        else if (val === "small") document.body.classList.add("text-scale-small");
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

    // Redefinir preferências
    if (btnReset) {
      btnReset.addEventListener("click", function () {
        try {
          localStorage.removeItem("equo_high_contrast");
          localStorage.removeItem("equo_reduce_motion");
          localStorage.removeItem("equo_font_size");
          localStorage.removeItem("equo_default_layer");
          carregarPreferencias();
          mostrarToast("Todas as preferências foram restauradas para o padrão.");
        } catch (err) {
          console.warn("[EQUO] Erro ao redefinir preferências:", err);
        }
      });
    }
  }

  // Inicialização
  document.addEventListener("DOMContentLoaded", function () {
    carregarPreferencias();
    initListeners();
  });

  // Execução imediata no carregamento do script caso o DOM já esteja pronto
  if (document.readyState === "complete" || document.readyState === "interactive") {
    carregarPreferencias();
    initListeners();
  }
})();
