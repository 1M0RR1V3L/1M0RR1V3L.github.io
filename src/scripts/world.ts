/** A faixa horizontal da página inicial: rolagem para os lados, paralaxe, menu e botões. */
export function startWorld(track: HTMLElement) {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const sky = document.getElementById("sky")!;
  const hud = document.getElementById("hud")!;
  const layers = [...sky.querySelectorAll<SVGElement>("[data-depth]")].map((el) => ({ el, depth: Number(el.dataset.depth) }));
  const sections = [...track.querySelectorAll<HTMLElement>("section[id]")];
  const stops = [...track.querySelectorAll<HTMLElement>("[data-stop]")];
  const blocks = [...hud.querySelectorAll("i")];
  const buttons = [...hud.querySelectorAll<HTMLButtonElement>("[data-step]")];
  const links = document.querySelectorAll<HTMLAnchorElement>("nav a.option");

  let padding = 0;
  let tile = 1; // largura em que a paisagem se repete
  let end = 0;
  let starts: number[] = [];
  let places: number[] = [];
  let current = -1;

  const left = (el: Element) => el.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;

  function measure() {
    // --edge é registrada como comprimento no CSS, então chega aqui já em pixels.
    padding = parseFloat(getComputedStyle(track).getPropertyValue("--edge")) || 0;
    tile = 960 * parseFloat(getComputedStyle(sky).getPropertyValue("--u"));
    end = track.scrollWidth - track.clientWidth;
    starts = sections.map(left);
    places = stops.map((stop) => Math.min(end, Math.max(0, left(stop) - padding)));
    draw();
  }

  function draw() {
    const x = track.scrollLeft;
    for (const { el, depth } of layers) {
      el.style.transform = calm.matches ? "" : `translateX(${-Math.round((x * depth) % tile)}px)`;
    }
    hud.classList.toggle("start", x < 8);
    buttons[0].setAttribute("aria-disabled", String(x < 8));
    buttons[1].setAttribute("aria-disabled", String(x > end - 8));

    const now = Math.max(0, starts.findLastIndex((start) => start <= x + track.clientWidth / 2));
    if (now === current) return;
    current = now;
    blocks.forEach((block, i) => block.classList.toggle("on", i <= now));
    for (const link of links) {
      if (link.hash === `#${sections[now].id}`) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  }

  // Rolagem suave própria: soma os toques da roda e das teclas em um alvo só.
  let frame = 0;
  let position = 0;
  let target = 0;
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }
  function glideTo(x: number) {
    target = Math.min(end, Math.max(0, x));
    if (calm.matches) return track.scrollTo({ left: target, behavior: "instant" });
    if (frame) return;
    position = track.scrollLeft;
    let last = performance.now();
    const step = (time: number) => {
      // Mesma velocidade em telas de 60 ou 144 Hz.
      const elapsed = Math.max(0, time - last);
      last = time;
      const move = (target - position) * (1 - Math.exp(-elapsed / 110));
      // Com um teto, as viagens longas mostram a paisagem passando.
      position += Math.sign(move) * Math.min(Math.abs(move), elapsed * 9);
      const done = Math.abs(target - position) < 0.5;
      track.scrollTo({ left: done ? target : position, behavior: "instant" });
      frame = done ? 0 : requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  }
  const glideBy = (distance: number) => glideTo((frame ? target : track.scrollLeft) + distance);

  function go(direction: number) {
    const from = frame ? target : track.scrollLeft;
    const near = track.clientWidth * 0.2;
    const next = direction > 0 ? places.find((place) => place > from + near) : places.findLast((place) => place < from - near);
    glideTo(next ?? (direction > 0 ? end : 0));
  }

  /** O painel só rola na vertical quando o conteúdo não cabe na altura da tela. */
  function scrollsDown(panel: HTMLElement | null | undefined, direction: number) {
    if (!panel) return false;
    const rest = panel.scrollHeight - panel.clientHeight;
    return rest > 1 && (direction > 0 ? panel.scrollTop < rest - 1 : panel.scrollTop > 1);
  }

  track.addEventListener("wheel", (event) => {
    const { deltaX, deltaY, deltaMode, ctrlKey, shiftKey } = event;
    if (ctrlKey || shiftKey || Math.abs(deltaX) >= Math.abs(deltaY)) return stop();
    if (scrollsDown((event.target as Element).closest<HTMLElement>(".panel"), deltaY)) return;
    event.preventDefault();
    glideBy(deltaY * [1.5, 50, track.clientWidth][deltaMode]);
  }, { passive: false });

  // Na horizontal, o navegador só rola o mínimo para o alvo aparecer. Aqui ele para sempre no começo do painel.
  const hashTarget = () => {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    return el && track.contains(el) ? el : null;
  };
  let from: number | undefined; // onde a faixa estava antes de o navegador começar a rolar
  function glideToHash() {
    const el = hashTarget();
    if (el) {
      track.scrollTo({ left: from ?? track.scrollLeft, behavior: "instant" });
      glideTo(left(el) - padding);
    }
    from = undefined;
  }
  document.addEventListener("click", (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
    if (!link?.hash || event.ctrlKey || event.metaKey || event.shiftKey) return;
    from = track.scrollLeft;
    // Repetir o mesmo link não dispara hashchange.
    if (link.href === location.href) setTimeout(glideToHash);
  });
  addEventListener("hashchange", glideToHash);
  function openAtHash() {
    const el = hashTarget();
    if (el) track.scrollTo({ left: left(el) - padding, behavior: "instant" });
  }

  // Um clique, um toque ou a tecla Tab assume o controle no meio do movimento.
  addEventListener("pointerdown", stop);

  addEventListener("keydown", (event) => {
    const on = event.target as Element;
    const { key } = event;
    if (key === "Tab" || key === "Enter") return stop();
    if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey || on.closest("input, [popover]")) return;
    if (key === " " && on.closest("button, a")) return;
    const back = event.shiftKey;
    const vertical = { ArrowDown: 1, ArrowUp: -1, PageDown: 1, PageUp: -1, " ": back ? -1 : 1 }[key];
    if (vertical && scrollsDown(sections[current], vertical)) {
      sections[current].scrollBy({ top: vertical * (key.startsWith("Arrow") ? 60 : sections[current].clientHeight * 0.8) });
    } else if (key === "ArrowRight" || key === "ArrowDown") glideBy(track.clientWidth * 0.25);
    else if (key === "ArrowLeft" || key === "ArrowUp") glideBy(track.clientWidth * -0.25);
    else if (vertical) go(vertical);
    else if (key === "Home") glideTo(0);
    else if (key === "End") glideTo(end);
    else return;
    event.preventDefault();
  });

  for (const button of buttons) button.addEventListener("click", () => go(Number(button.dataset.step)));

  track.addEventListener("scroll", draw, { passive: true });
  calm.addEventListener("change", draw);
  const resized = new ResizeObserver(measure);
  [track, ...sections].forEach((el) => resized.observe(el));
  measure();
  const [visit] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (visit?.type === "navigate") {
    openAtHash();
    addEventListener("load", openAtHash, { once: true });
  }

  const reveal = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.remove("waiting");
        reveal.unobserve(target);
      }
    },
    { rootMargin: "0px -12% 0px 0px" },
  );
  for (const el of track.querySelectorAll("[data-reveal]")) {
    if (el.getBoundingClientRect().left < innerWidth) continue;
    el.classList.add("waiting");
    reveal.observe(el);
  }
}
