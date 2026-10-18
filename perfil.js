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

  var inputCargo = document.getElementById("input-perfil-cargo");

  function carregarNomeAtual() {
    var nomeAtual = window.EquoShared ? window.EquoShared.getNomeUsuario() : (localStorage.getItem("equo_user_name") || "");
    var cargoAtual = window.EquoShared ? window.EquoShared.getCargoUsuario() : (localStorage.getItem("equo_user_role") || "");
    if (inputNome) inputNome.value = nomeAtual;
    if (inputCargo) inputCargo.value = cargoAtual;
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
      var val = inputNome ? inputNome.value.trim() : "";
      var valCargo = inputCargo ? inputCargo.value.trim() : "";

      // Nome é opcional; porém, se preenchido, deve ter entre 2 e 40 caracteres
      if (val && val.length < 2) {
        mostrarErro("O nome de exibição deve conter pelo menos 2 caracteres se informado.");
        return;
      }

      if (val && val.length > 40) {
        mostrarErro("O nome deve conter no máximo 40 caracteres.");
        return;
      }

      if (valCargo && valCargo.length > 50) {
        mostrarErro("A profissão ou função deve conter no máximo 50 caracteres.");
        return;
      }

      limparErro();

      if (window.EquoShared) {
        window.EquoShared.setNomeUsuario(val);
        window.EquoShared.setCargoUsuario(valCargo);
      } else {
        if (val) {
          localStorage.setItem("equo_user_name", val);
        } else {
          localStorage.removeItem("equo_user_name");
        }
        if (valCargo) {
          localStorage.setItem("equo_user_role", valCargo);
        } else {
          localStorage.removeItem("equo_user_role");
        }
      }

      if (val) {
        mostrarToast("Perfil atualizado! Saudação personalizada: Olá, " + val + "!");
      } else {
        mostrarToast("Perfil atualizado! Saudação padrão: Olá! Bem-vindo ao EQUO.");
      }
    });
  }

  if (inputNome) {
    inputNome.addEventListener("input", function() {
      limparErro();
    });
  }

  if (inputCargo) {
    inputCargo.addEventListener("input", function() {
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
      if (window.EquoShared) {
        window.EquoShared.setNomeUsuario("");
        window.EquoShared.setCargoUsuario("");
      } else {
        localStorage.removeItem("equo_user_name");
        localStorage.removeItem("equo_user_role");
      }
      carregarNomeAtual();
      mostrarToast("Identificação restaurada para a saudação padrão.");
    });
  }

  // Inicialização
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", carregarNomeAtual);
  } else {
    carregarNomeAtual();
  }
})();
