// The sample call: the page is complete without this file; it adds play, line highlighting and sharing.
const calls = [...document.querySelectorAll(".one")];
const still = matchMedia("(prefers-reduced-motion: reduce)");

function stopAll() {
  for (const c of calls) c.querySelector("audio").pause();
}

for (const c of calls) {
  const audio = c.querySelector("audio"), play = c.querySelector(".play"), list = c.querySelector("ol");
  const lines = [...list.children];
  let shown = null;
  const label = () => {
    play.classList.toggle("on", !audio.paused);
    play.querySelector("span").textContent = audio.paused ? play.dataset.play : play.dataset.pause;
  };
  play.addEventListener("click", () => {
    if (audio.paused) audio.play().catch(label); // refused or offline: the words are still there to read
    else audio.pause();
  });
  audio.addEventListener("play", label);
  audio.addEventListener("pause", label);
  audio.addEventListener("ended", () => { shown?.classList.remove("now"); shown = null; });
  audio.addEventListener("timeupdate", () => {
    if (audio.ended) return;
    const now = lines.findLast ? lines.findLast(l => +l.dataset.t <= audio.currentTime + .1)
      : lines.filter(l => +l.dataset.t <= audio.currentTime + .1).pop();
    if (!now || now === shown) return;
    shown?.classList.remove("now");
    now.classList.add("now");
    shown = now;
    // Scroll only the list, never the page.
    list.scrollTo({ top: now.offsetTop - list.clientHeight / 3, behavior: still.matches ? "auto" : "smooth" });
  });
}

for (const b of document.querySelectorAll("[data-call]")) {
  b.addEventListener("click", () => {
    stopAll();
    for (const x of document.querySelectorAll("[data-call]")) x.setAttribute("aria-pressed", String(x === b));
    for (const c of calls) c.hidden = c.id !== "call-" + b.dataset.call;
  });
}

const share = document.getElementById("share"), shared = document.getElementById("shared");
share.addEventListener("click", async () => {
  const url = document.querySelector("link[rel=canonical]").href, text = share.dataset.text;
  if (navigator.share) {
    try { await navigator.share({ title: document.title, text, url }); return; }
    catch (e) { if (e.name === "AbortError") return; }
  }
  try { await navigator.clipboard.writeText(text + " " + url); shared.textContent = share.dataset.done; }
  catch { shared.textContent = url; } // no clipboard here: show the link to copy by hand
});
