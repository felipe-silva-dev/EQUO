/**
 * EQUO — Lógica da Página de Perfil Demonstrativo (perfil.js)
 * ─────────────────────────────────────────────────────────────
 * Gerencia a personalização e validação do nome de exibição demonstrativo,
 * persistindo os dados no LocalStorage e emitindo feedback acessível.
 * ─────────────────────────────────────────────────────────────
 */

(function initPerfil() {
  "use strict";

  var form = document.getElementById("form-editar-perfil");
  var inputNome = document.getElementById("input-perfil-nome");
  var erroMsg = document.getElementById("perfil-erro-msg");
  var btnCancelar = document.getElementById("btn-cancelar-perfil");
  var btnRestaurar = document.getElementById("btn-restaurar-perfil");
  var toastEl = document.getElementById("settings-toast");
  var toastTimer = null;

  function mostrarToast(mensagem) {
    if (!toastEl) return;
    toastEl.querySelector(".toast-msg").textContent = mensagem || "Alterações salvas com sucesso!";
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2800);
  }

  function carregarNomeAtual() {
    if (!inputNome) return;
    var nomeAtual = window.EquoShared ? window.EquoShared.getNomeUsuario() : (localStorage.getItem("equo_user_name") || "Gestor Demonstrativo");
    inputNome.value = nomeAtual;
    limparErro();
  }

  function mostrarErro(msg) {
    if (!erroMsg || !inputNome) return;
    erroMsg.textContent = msg;
    erroMsg.classList.add("visible");
    erroMsg.hidden = false;
    inputNome.classList.add("has-error");
    inputNome.focus();
  }

  function limparErro() {
    if (!erroMsg || !inputNome) return;
    erroMsg.textContent = "";
    erroMsg.classList.remove("visible");
    erroMsg.hidden = true;
    inputNome.classList.remove("has-error");
  }

  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      var val = inputNome.value.trim();

      if (!val) {
        mostrarErro("O nome de exibição não pode ficar vazio.");
        return;
      }

      if (val.length < 2) {
        mostrarErro("O nome deve conter pelo menos 2 caracteres.");
        return;
      }

      if (val.length > 40) {
        mostrarErro("O nome deve conter no máximo 40 caracteres.");
        return;
      }

      limparErro();

      if (window.EquoShared) {
        window.EquoShared.setNomeUsuario(val);
      } else {
        localStorage.setItem("equo_user_name", val);
      }

      mostrarToast("Nome de exibição atualizado com sucesso!");
    });
  }

  if (inputNome) {
    inputNome.addEventListener("input", function() {
      limparErro();
    });
  }

  if (btnCancelar) {
    btnCancelar.addEventListener("click", function() {
      carregarNomeAtual();
      mostrarToast("Edição cancelada.");
    });
  }

  if (btnRestaurar) {
    btnRestaurar.addEventListener("click", function() {
      var padrao = "Gestor Demonstrativo";
      if (window.EquoShared) {
        window.EquoShared.setNomeUsuario(padrao);
      } else {
        localStorage.setItem("equo_user_name", padrao);
      }
      carregarNomeAtual();
      mostrarToast("Nome restaurado para o padrão demonstrativo.");
    });
  }

  // Inicialização
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", carregarNomeAtual);
  } else {
    carregarNomeAtual();
  }
})();
