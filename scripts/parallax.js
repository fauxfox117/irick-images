import Ukiyo from "ukiyojs";

let ukiyo = null;

// initialize parallax effect
function initUkiyo() {
  const targets = document.querySelectorAll('[data-parallax="true"] img');
  if (!targets.length) {
    return;
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const isCompactViewport = window.matchMedia("(max-width: 999px)").matches;

  ukiyo = new Ukiyo('[data-parallax="true"] img', {
    scale: isCompactViewport ? 1.15 : 1.5,
    speed: isCompactViewport ? 0.35 : 0.65,
    willChange: true,
    wrapperClass: "ukiyo-wrapper",
    externalRAF: false,
  });
}

function handleResize() {
  if (ukiyo) {
    ukiyo.reset();
  }
}

// initialization
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initUkiyo);
} else {
  initUkiyo();
}

window.addEventListener("resize", handleResize);
