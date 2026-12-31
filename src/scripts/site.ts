import { registerSW } from "virtual:pwa-register";

const root = document.documentElement;
const byId = (id: string) => document.getElementById(id)!;

// Tema: "system" não é salvo, para continuar acompanhando o aparelho.
const picker = byId("theme");
const metas = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');
const own = [...metas].map((meta) => meta.content);

function applyTheme(theme: string | null) {
  const forced = theme === "light" || theme === "dark" ? theme : null;
  if (forced) root.dataset.theme = forced;
  else delete root.dataset.theme;
  metas.forEach((meta, i) => (meta.content = forced ? own[forced === "light" ? 0 : 1] : own[i]));
  picker.querySelector<HTMLInputElement>(`[value="${forced ?? "system"}"]`)!.checked = true;
}

function savedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

applyTheme(savedTheme());
picker.addEventListener("change", (event) => {
  const theme = (event.target as HTMLInputElement).value;
  applyTheme(theme);
  // O ícone escolhido nasce de baixo, como o sol e a lua na paisagem.
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const icon = (event.target as HTMLInputElement).closest("label")!.querySelector("svg")!;
    icon.animate({ translate: ["0 10px", "0 0"], opacity: [0, 1] }, { duration: 220, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" });
  }
  try {
    if (theme === "system") localStorage.removeItem("theme");
    else localStorage.setItem("theme", theme);
  } catch {
    // Sem armazenamento, o tema vale só para esta visita.
  }
});
addEventListener("storage", (event) => {
  if (event.key === "theme" || event.key === null) applyTheme(savedTheme());
});

// Menu do celular
const menu = byId("menu");
menu.addEventListener("click", (event) => {
  if ((event.target as Element).closest("a")) menu.hidePopover();
});

// Marca no menu a seção que está na tela
const links = document.querySelectorAll<HTMLAnchorElement>("nav a.option");
const spy = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      for (const link of links) {
        if (link.hash !== `#${target.id}`) continue;
        if (isIntersecting) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      }
    }
  },
  { rootMargin: "-40% 0px -59% 0px" },
);
document.querySelectorAll("section[id]").forEach((section) => spy.observe(section));

// Das skills para o cartão do projeto: pisca de novo mesmo se ele já for o alvo.
document.querySelectorAll<HTMLAnchorElement>("a.skill-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (link.hash !== location.hash) return;
    const card = byId(link.hash.slice(1));
    card.style.animation = "none";
    void card.offsetWidth; // recalcula o estilo, para a animação recomeçar
    card.style.animation = "";
  });
});

// Avisos
const offline = byId("offline");
const showOffline = () => (offline.hidden = navigator.onLine);
addEventListener("online", showOffline);
addEventListener("offline", showOffline);
offline.querySelector("button")!.addEventListener("click", () => (offline.hidden = true));
showOffline();

const update = byId("update");
const updateSW = registerSW({ onNeedRefresh: () => (update.hidden = false) });
update.querySelector("button")!.addEventListener("click", (event) => {
  (event.currentTarget as HTMLElement).classList.add("is-loading");
  updateSW(true);
});

// O site antigo guardava as páginas nestes caches.
if ("caches" in window) {
  caches.keys().then((names) => names.filter((name) => /^portfolio-v\d+$/.test(name)).forEach((name) => caches.delete(name)));
}

// Instalação
interface InstallEvent extends Event {
  prompt(): Promise<unknown>;
}
const install = byId("install");
let installEvent: InstallEvent | undefined;
addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installEvent = event as InstallEvent;
  install.hidden = false;
});
addEventListener("appinstalled", () => (install.hidden = true));
install.addEventListener("click", async () => {
  await installEvent?.prompt();
  install.hidden = true;
});
