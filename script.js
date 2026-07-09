// Alternar tema claro/escuro com transição suave
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");

  // Alterna ícone do botão
  if (document.body.classList.contains("dark-theme")) {
    themeToggle.textContent = "☀️"; // Sol
  } else {
    themeToggle.textContent = "🌙"; // Lua
  }

  // Animação do botão ao clicar
  themeToggle.style.transform = "rotate(360deg) scale(1.2)";
  setTimeout(() => {
    themeToggle.style.transform = "rotate(0deg) scale(1)";
  }, 300);
});

// Formulário de contato
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fileInput = document.getElementById("curriculo");

  if (fileInput && fileInput.files.length === 0) {
    status.textContent = "Por favor, anexe seu currículo.";
    status.style.color = "red";
    return;
  }

  status.textContent = "Enviando...";
  status.style.color = "blue";

  setTimeout(() => {
    status.textContent = "Mensagem e currículo enviados com sucesso!";
    status.style.color = "green";
    form.reset();
  }, 1500);
});

// Animação ao rolar a página (fade-in)
const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

fadeElements.forEach(el => observer.observe(el));
