const root = document.documentElement;
const cards = Array.from(document.querySelectorAll(".card"));

function runSequence(showSeconds, idleSeconds) {
  if (!cards.length) {
    return;
  }

  const showMs = showSeconds * 1000;
  const cycleMs = (showSeconds + idleSeconds) * 1000;
  const logoIn = "animate__jackInTheBox";
  const logoOut = "animate__fadeOutDown";
  const textIn = "animate__fadeInDown";
  const textOut = "animate__bounceOutDown";
  const exitLeadMs = 700;
  const allAnimations = [logoIn, logoOut, textIn, textOut];

  root.style.setProperty("--show-duration", `${showSeconds}s`);
  root.style.setProperty("--idle-duration", `${idleSeconds}s`);

  let index = 0;

  const playAnimation = (element, className) => {
    element.classList.remove("animate__animated", ...allAnimations);
    void element.offsetWidth;
    element.classList.add("animate__animated", className);
  };

  const showCard = () => {
    const card = cards[index];
    const logo = card.querySelector(".anim-logo");
    const text = card.querySelector(".anim-text");
    card.classList.add("is-active");

    if (logo) {
      playAnimation(logo, logoIn);
    }

    if (text) {
      playAnimation(text, textIn);
    }

    const exitDelay = Math.max(100, showMs - exitLeadMs);

    setTimeout(() => {
      if (logo) {
        playAnimation(logo, logoOut);
      }

      if (text) {
        playAnimation(text, textOut);
      }
    }, exitDelay);

    setTimeout(() => {
      card.classList.remove("is-active");
    }, showMs);

    index = (index + 1) % cards.length;
    setTimeout(showCard, cycleMs);
  };

  showCard();
}

// 15s visible, 10 minutes hidden between cards
runSequence(15, 600);
