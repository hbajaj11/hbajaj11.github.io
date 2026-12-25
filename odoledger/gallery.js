const gallery = document.querySelector(".gallery");
const controls = document.querySelector(".controls");
const [previous, next] = controls.querySelectorAll("button");

function updateControls() {
  const end = gallery.scrollWidth - gallery.clientWidth;
  controls.hidden = end <= 1;
  previous.disabled = gallery.scrollLeft <= 1;
  next.disabled = gallery.scrollLeft >= end - 1;
}

for (const button of [previous, next]) {
  button.addEventListener("click", () => {
    const step = gallery.children[1].offsetLeft - gallery.children[0].offsetLeft;
    gallery.scrollBy({
      left: Number(button.dataset.direction) * step,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  });
}

gallery.addEventListener("scroll", updateControls, { passive: true });
new ResizeObserver(updateControls).observe(gallery);
updateControls();
