// Aguarda o DOM carregar completamente
document.addEventListener("DOMContentLoaded", function() {
    // Scroll suave para links de âncora
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute("href");
        const target = document.querySelector(targetId);
        if (target) {
          target.scrollIntoView({
            behavior: "smooth"
          });
        }
      });
    });
  
    // Confirmação de envio do formulário (usando ID para precisão)
    const form = document.getElementById("contact-form");
    if (form) {
      form.addEventListener("submit", e => {
        e.preventDefault();
        // Validação básica (além do required do HTML)
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();
        
        if (nome && email && telefone && mensagem) {
          alert("Sua mensagem ou reserva foi enviada com sucesso! Entraremos em contato em breve. 🍷");
          form.reset();
          // Aqui você pode integrar com backend, ex.: fetch para API ou email
          console.log("Formulário enviado:", { nome, email, telefone, mensagem });
        } else {
          alert("Por favor, preencha todos os campos obrigatórios.");
        }
      });
    }
  
    // Menu hambúrguer para mobile
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    if (hamburger && navLinks) {
      hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");
      });
  
      // Fechar menu ao clicar em um link
      navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
          hamburger.classList.remove("active");
          navLinks.classList.remove("active");
        });
      });
    }
  
    // Modal de pedidos
    const modal = document.getElementById("pedido-modal");
    const pratoSelecionado = document.getElementById("prato-selecionado");
    const mesaInput = document.getElementById("mesa");
    const confirmarPedido = document.getElementById("confirmar-pedido");
    const closeBtn = document.querySelector(".close");
  
    // Abrir modal ao clicar em "Fazer Pedido"
    document.querySelectorAll(".pedido-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const prato = btn.dataset.prato;
        if (pratoSelecionado) {
          pratoSelecionado.textContent = `Prato selecionado: ${prato}`;
        }
        if (mesaInput) {
          mesaInput.value = "";
          mesaInput.focus(); // Foco no input para melhor UX
        }
        if (modal) {
          modal.style.display = "flex";
          document.body.style.overflow = "hidden"; // Previne scroll no fundo
        }
      });
    });
  
    // Fechar modal com botão X
    if (closeBtn && modal) {
      closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
        document.body.style.overflow = "auto"; // Restaura scroll
      });
    }
  
    // Fechar modal ao clicar fora dele
    if (modal) {
      window.addEventListener("click", (e) => {
        if (e.target === modal) {
          modal.style.display = "none";
          document.body.style.overflow = "auto";
        }
      });
    }
  
    // Confirmar pedido
    if (confirmarPedido && modal && pratoSelecionado && mesaInput) {
      confirmarPedido.addEventListener("click", () => {
        const mesa = mesaInput.value.trim();
        if (mesa === "") {
          alert("Por favor, insira o número da mesa.");
          mesaInput.focus();
          return;
        }
        if (mesa < 1) {
          alert("O número da mesa deve ser maior que 0.");
          mesaInput.focus();
          return;
        }
        alert(`Pedido de "${pratoSelecionado.textContent}" confirmado para a mesa ${mesa}! Obrigado pela preferência! 🍽️`);
        modal.style.display = "none";
        document.body.style.overflow = "auto";
        // Aqui você pode enviar para backend (ex.: pedido para cozinha)
        console.log("Pedido confirmado:", { 
          prato: pratoSelecionado.textContent, 
          mesa: parseInt(mesa) 
        });
      });
    }
  
    // Fechar modal com tecla ESC
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && modal.style.display === "flex") {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
      }
    });
  });