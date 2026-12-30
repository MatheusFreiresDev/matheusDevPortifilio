// ===== Header com fundo ao rolar =====
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ===== Menu mobile =====
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", false);
  })
);

// ===== Link ativo no menu =====
const links = [...nav.querySelectorAll("a")];
const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => s && spy.observe(s));

// ===== Animação de entrada =====
const reveal = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        reveal.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

// ===== Cliente de API do hero =====
const responses = {
  perfil: {
    url: "/api/v1/matheus/perfil",
    ms: 38,
    data: {
      nome: "Matheus Freires",
      cargo: "Backend Developer",
      local: "Fortaleza, CE",
      formacao: "Eng. de Software · UniAteneu",
      disponivel: true,
      busca: ["estágio", "júnior"],
    },
  },
  stack: {
    url: "/api/v1/matheus/stack",
    ms: 24,
    data: {
      linguagem: "Java 17",
      frameworks: ["Spring Boot", "Spring Security", "JPA"],
      bancos: ["PostgreSQL", "MySQL"],
      migrations: "Flyway",
      testes: ["JUnit", "Mockito"],
      deploy: "Docker",
    },
  },
  projetos: {
    url: "/api/v1/matheus/projetos?destaque=true",
    ms: 51,
    data: [
      { nome: "indicaAI", tipo: "API + IA", noAr: true },
      { nome: "Ordem de Serviço", tipo: "API RESTful", roles: 3 },
      { nome: "cadeGrana", tipo: "API financeira" },
    ],
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

// Gera o JSON já com cores
function highlight(json) {
  return esc(json).replace(
    /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)/g,
    (m, str, colon, bool, num) => {
      if (str) return colon ? `<span class="k">${str}</span>${colon}` : `<span class="s">${str}</span>`;
      if (bool) return `<span class="b">${bool}</span>`;
      return `<span class="n">${num}</span>`;
    }
  );
}

const apiBody = document.getElementById("apiBody");
const apiUrl = document.getElementById("apiUrl");
const apiStatus = document.getElementById("apiStatus");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let typingTimer;

function show(key) {
  const r = responses[key];
  const json = JSON.stringify(r.data, null, 2);
  apiUrl.textContent = r.url;
  apiStatus.textContent = `200 OK · ${r.ms}ms`;
  clearTimeout(typingTimer);

  if (reduceMotion) {
    apiBody.innerHTML = highlight(json);
    return;
  }

  // "Digita" a resposta, linha por linha
  const lines = json.split("\n");
  let i = 0;
  apiBody.innerHTML = "";
  const step = () => {
    i++;
    apiBody.innerHTML = highlight(lines.slice(0, i).join("\n"));
    if (i < lines.length) typingTimer = setTimeout(step, 55);
  };
  typingTimer = setTimeout(step, 180);
}

const tabs = document.querySelectorAll(".api-tab");
const order = ["perfil", "stack", "projetos"];
let current = 0;
let auto;

function select(index) {
  current = index;
  tabs.forEach((t, i) => t.classList.toggle("active", i === index));
  show(order[index]);
}

tabs.forEach((tab, i) =>
  tab.addEventListener("click", () => {
    clearInterval(auto); // para a troca automática quando a pessoa clica
    select(i);
  })
);

select(0);
if (!reduceMotion) auto = setInterval(() => select((current + 1) % order.length), 7000);

// ===== Copiar e-mail =====
const toast = document.getElementById("toast");
document.getElementById("copyMail").addEventListener("click", async (e) => {
  const mail = e.currentTarget.dataset.mail;
  try {
    await navigator.clipboard.writeText(mail);
    toast.textContent = "E-mail copiado!";
  } catch {
    toast.textContent = mail;
  }
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
});

// ===== Ano no rodapé =====
document.getElementById("year").textContent = new Date().getFullYear();
