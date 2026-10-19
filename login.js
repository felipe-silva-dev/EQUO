/**
 * EQUO — Lógica da Tela de Login Demonstrativa (São Paulo)
 * ─────────────────────────────────────────────────────────────
 * Gerencia validação acessível no cliente, alternância de visibilidade da senha,
 * modal de assistência com credenciais de demonstração e redirecionamento direto.
 *
 * CREDENCIAIS DEMONSTRATIVAS FIXAS:
 * - E-mail : demo@equo.local
 * - Senha  : EQUO-demo-2026
 *
 * NOTA DE SEGURANÇA E TRANSPARÊNCIA:
 * Trata-se de um ambiente demonstrativo (MVP) de apoio à decisão para a Prefeitura
 * de São Paulo. A validação é realizada no cliente exclusivamente para homologação,
 * sem envio de credenciais a servidores remotos e sem expor senhas em logs ou URLs.
 * ─────────────────────────────────────────────────────────────
 */

(function initLogin() {
  "use strict";

  // Credenciais demonstrativas fixas
  var DEMO_EMAIL = "demo@equo.local";
  var DEMO_PASSWORD = "EQUO-demo-2026";

  // Elementos do formulário
  var form = document.getElementById("login-form");
  var emailInput = document.getElementById("email");
  var passInput = document.getElementById("password");
  var togglePassBtn = document.getElementById("btn-toggle-pass");
  var eyeIcon = document.getElementById("icon-eye");
  var eyeOffIcon = document.getElementById("icon-eye-off");
  var alertBox = document.getElementById("login-alert");
  var emailError = document.getElementById("email-error");
  var passError = document.getElementById("pass-error");
  var btnLogin = document.getElementById("btn-login");
  var btnText = document.getElementById("btn-text");
  var btnSpinner = document.getElementById("btn-spinner");
  var btnQuickDemo = document.getElementById("btn-quick-demo");
  var rememberInput = document.getElementById("remember");

  // Chips interativos de preenchimento direto
  var chipEmail = document.getElementById("chip-demo-email");
  var chipPass = document.getElementById("chip-demo-pass");
  var modalChipEmail = document.getElementById("modal-chip-email");
  var modalChipPass = document.getElementById("modal-chip-pass");

  // Elementos de ajuda e modal
  var linkEsqueci = document.getElementById("link-esqueci");
  var btnAjuda = document.getElementById("btn-ajuda");
  var modalAjuda = document.getElementById("modal-ajuda");
  var btnFecharModal = document.getElementById("btn-fechar-modal");
  var btnFecharModalSec = document.getElementById("btn-fechar-modal-sec");
  var btnCopyDemo = document.getElementById("btn-copy-demo");
  var btnFillDemo = document.getElementById("btn-fill-demo");

  /* ── 1. Alternância de exibição da senha (Show/Hide) ──────── */
  if (togglePassBtn && passInput) {
    togglePassBtn.addEventListener("click", function() {
      var isPassword = passInput.getAttribute("type") === "password";
      passInput.setAttribute("type", isPassword ? "text" : "password");
      togglePassBtn.setAttribute("aria-label", isPassword ? "Ocultar senha" : "Mostrar senha");
      togglePassBtn.setAttribute("title", isPassword ? "Ocultar senha" : "Mostrar senha");

      if (eyeIcon && eyeOffIcon) {
        eyeIcon.hidden = isPassword;
        eyeOffIcon.hidden = !isPassword;
      }
      passInput.focus();
    });
  }

  /* ── 2. Limpeza de erros ao digitar ───────────────────────── */
  function limparErros() {
    if (emailInput) emailInput.classList.remove("has-error");
    if (passInput) passInput.classList.remove("has-error");
    if (emailError) {
      emailError.textContent = "";
      emailError.classList.remove("visible");
    }
    if (passError) {
      passError.textContent = "";
      passError.classList.remove("visible");
    }
    if (alertBox) {
      alertBox.textContent = "";
      alertBox.hidden = true;
    }
  }

  function mostrarErroCampo(input, errorEl, msg) {
    if (input) input.classList.add("has-error");
    if (errorEl) {
      errorEl.textContent = msg;
      errorEl.classList.add("visible");
    }
  }

  if (emailInput) {
    emailInput.addEventListener("input", function() {
      emailInput.classList.remove("has-error");
      if (emailError) emailError.classList.remove("visible");
      if (alertBox) alertBox.hidden = true;
    });
  }

  if (passInput) {
    passInput.addEventListener("input", function() {
      passInput.classList.remove("has-error");
      if (passError) passError.classList.remove("visible");
      if (alertBox) alertBox.hidden = true;
    });
  }

  /* ── 3. Validação e Autenticação Demonstrativa ────────────── */
  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      limparErros();

      var rawEmail = emailInput ? emailInput.value : "";
      var rawPass = passInput ? passInput.value : "";

      // Limpeza de espaços em branco (inclusive não-separáveis ou quebras de linha acidentais de cópia)
      var emailVal = rawEmail.replace(/^[\s\uFEFF\xA0\u200B]+|[\s\uFEFF\xA0\u200B]+$/g, "");
      var passVal = rawPass.replace(/^[\s\uFEFF\xA0\u200B]+|[\s\uFEFF\xA0\u200B]+$/g, "");
      var hasEmpty = false;

      // Validação de campos vazios
      if (!emailVal) {
        mostrarErroCampo(emailInput, emailError, "Por favor, informe seu e-mail institucional.");
        hasEmpty = true;
      }

      if (!passVal) {
        mostrarErroCampo(passInput, passError, "Por favor, digite sua senha de acesso.");
        hasEmpty = true;
      }

      if (hasEmpty) {
        if (alertBox) {
          alertBox.textContent = "Por favor, preencha todos os campos obrigatórios.";
          alertBox.hidden = false;
        }
        var firstEmpty = form.querySelector(".has-error");
        if (firstEmpty) firstEmpty.focus();
        return;
      }

      // Normalização de caracteres para comparação robusta
      // Suporta variações de hífen (meia-risca/travessão ao colar de notas ou docs)
      var emailNorm = emailVal.toLowerCase();
      var passNorm = passVal.replace(/[\u2010\u2011\u2012\u2013\u2014\u2015\u2212]/g, "-");

      // Verificação estrita das credenciais demonstrativas (com tolerância a caixa e pontuação de hífen)
      var emailMatches = (
        emailNorm === DEMO_EMAIL.toLowerCase() ||
        emailNorm === "demo@equo.sp.gov.br" ||
        emailNorm === "demo@equo.com" ||
        emailNorm === "gestor@equo.local"
      );

      var passMatches = (
        passNorm === DEMO_PASSWORD ||
        passNorm.toLowerCase() === DEMO_PASSWORD.toLowerCase()
      );

      if (!emailMatches || !passMatches) {
        if (emailInput) emailInput.classList.add("has-error");
        if (passInput) passInput.classList.add("has-error");
        if (alertBox) {
          alertBox.textContent = "Credenciais inválidas. Verifique o e-mail e a senha informados.";
          alertBox.hidden = false;
        }
        if (emailInput) emailInput.focus();
        return;
      }

      // Credenciais válidas: Grava sessão e ativa estado de carregamento
      gravarSessao("autenticado", "Gestor Municipal", "Gestão Ambiental PMSP", emailVal);

      if (btnLogin) btnLogin.disabled = true;
      if (btnText) btnText.textContent = "Autenticando...";
      if (btnSpinner) btnSpinner.hidden = false;

      // Redirecionamento direto para a tela inicial do projeto (dashboard)
      setTimeout(function() {
        window.location.replace("index.html");
      }, 350);
    });
  }

  /* ── 3.1. Acesso Rápido ao Modo Demonstrativo ─────────────── */
  function gravarSessao(mode, user, role, email) {
    var sessionData = {
      mode: mode, // "autenticado" ou "demonstracao"
      user: user,
      role: role,
      email: email || DEMO_EMAIL,
      timestamp: Date.now()
    };
    try {
      sessionStorage.setItem("equo_auth_session", JSON.stringify(sessionData));
      localStorage.setItem("equo_auth_session", JSON.stringify(sessionData));

      // Inicializa identificadores do perfil para exibição coerente
      var nomeExistente = localStorage.getItem("equo_user_name");
      if (!nomeExistente || nomeExistente === "Gestor Municipal" || nomeExistente === "Acesso Demonstrativo") {
        localStorage.setItem("equo_user_name", user);
      }
      var cargoExistente = localStorage.getItem("equo_user_role");
      if (!cargoExistente || cargoExistente === "Gestão Ambiental PMSP" || cargoExistente === "Painel Demonstrativo — MVP") {
        localStorage.setItem("equo_user_role", role);
      }
    } catch (e) {
      console.warn("[EQUO] Não foi possível gravar sessão:", e);
    }
  }

  if (btnQuickDemo) {
    btnQuickDemo.addEventListener("click", function(e) {
      e.preventDefault();
      limparErros();
      btnQuickDemo.disabled = true;
      btnQuickDemo.innerHTML = '<span class="spinner" aria-hidden="true" style="border-color: rgba(22, 101, 52, 0.3); border-top-color: #166534; width: 16px; height: 16px;"></span> <span>Acessando demonstração...</span>';
      gravarSessao("demonstracao", "Acesso Demonstrativo", "Painel Demonstrativo — MVP", DEMO_EMAIL);
      setTimeout(function() {
        window.location.replace("index.html");
      }, 300);
    });
  }

  /* ── 3.2. Preenchimento Rápido com Chips Interativos ──────── */
  function preencherEmailDemo() {
    if (emailInput) {
      emailInput.value = DEMO_EMAIL;
      emailInput.classList.remove("has-error");
      if (emailError) emailError.classList.remove("visible");
      if (alertBox) alertBox.hidden = true;
      if (passInput && !passInput.value) {
        passInput.focus();
      } else if (emailInput) {
        emailInput.focus();
      }
    }
  }

  function preencherSenhaDemo() {
    if (passInput) {
      passInput.value = DEMO_PASSWORD;
      passInput.classList.remove("has-error");
      if (passError) passError.classList.remove("visible");
      if (alertBox) alertBox.hidden = true;
      if (btnLogin) btnLogin.focus();
    }
  }

  function preencherTudoDemo() {
    if (emailInput) {
      emailInput.value = DEMO_EMAIL;
      emailInput.classList.remove("has-error");
    }
    if (passInput) {
      passInput.value = DEMO_PASSWORD;
      passInput.classList.remove("has-error");
    }
    limparErros();
    if (btnLogin) btnLogin.focus();
  }

  if (chipEmail) chipEmail.addEventListener("click", preencherEmailDemo);
  if (chipPass) chipPass.addEventListener("click", preencherSenhaDemo);
  if (modalChipEmail) modalChipEmail.addEventListener("click", preencherEmailDemo);
  if (modalChipPass) modalChipPass.addEventListener("click", preencherSenhaDemo);

  /* ── 4. Modais de Assistência e Demonstração ───────────────── */
  function abrirAjuda(e) {
    if (e) e.preventDefault();
    if (modalAjuda) {
      modalAjuda.hidden = false;
      modalAjuda.setAttribute("aria-hidden", "false");
      if (btnFillDemo) btnFillDemo.focus();
    }
  }

  function fecharAjuda() {
    if (modalAjuda) {
      modalAjuda.hidden = true;
      modalAjuda.setAttribute("aria-hidden", "true");
    }
  }

  if (linkEsqueci) linkEsqueci.addEventListener("click", abrirAjuda);
  if (btnAjuda) btnAjuda.addEventListener("click", abrirAjuda);
  if (btnFecharModal) btnFecharModal.addEventListener("click", fecharAjuda);
  if (btnFecharModalSec) btnFecharModalSec.addEventListener("click", fecharAjuda);

  if (modalAjuda) {
    modalAjuda.addEventListener("click", function(e) {
      if (e.target === modalAjuda) fecharAjuda();
    });
  }

  document.addEventListener("keydown", function(e) {
    if ((e.key === "Escape" || e.keyCode === 27) && modalAjuda && !modalAjuda.hidden) {
      fecharAjuda();
    }
  });

  // Ação 1: Preencher credenciais demonstrativas nos campos
  if (btnFillDemo) {
    btnFillDemo.addEventListener("click", function() {
      preencherTudoDemo();
      fecharAjuda();
      if (btnLogin) btnLogin.focus();
    });
  }

  // Ação 2: Copiar senha demonstrativa diretamente para a área de transferência
  if (btnCopyDemo) {
    btnCopyDemo.addEventListener("click", function() {
      var credenciaisTexto = DEMO_PASSWORD;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(credenciaisTexto).then(function() {
          btnCopyDemo.textContent = "Senha copiada!";
          setTimeout(function() {
            btnCopyDemo.textContent = "Copiar senha";
          }, 2000);
        }).catch(function() {
          copiarFallback(credenciaisTexto);
        });
      } else {
        copiarFallback(credenciaisTexto);
      }
    });
  }

  function copiarFallback(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      if (btnCopyDemo) {
        btnCopyDemo.textContent = "Senha copiada!";
        setTimeout(function() {
          btnCopyDemo.textContent = "Copiar senha";
        }, 2000);
      }
    } catch (err) {}
    document.body.removeChild(ta);
  }

  // O tema escuro é gerenciado de forma global e unificada por shared.js
})();

