document.addEventListener("DOMContentLoaded", () => {
  if (typeof gsap === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);
  if (typeof SplitText !== "undefined") {
    gsap.registerPlugin(SplitText);
  }

  // 1. Efecto SplitText "Words" EXCLUSIVO para <h1 class="hero-title">
  const heroTitle = document.querySelector("h1.hero-title");
  let wordsAnimation;

  const initHeroSplitText = () => {
    if (!heroTitle || typeof SplitText === "undefined") return;

    const split = SplitText.create(heroTitle, {
      type: "words",
      wordsClass: "split-word"
    });

    const playWordsAnim = () => {
      if (wordsAnimation) wordsAnimation.revert();
      wordsAnimation = gsap.from(split.words, {
        y: -100,
        opacity: 0,
        rotation: "random(-80, 80)",
        duration: 0.7,
        ease: "back",
        stagger: 0.15
      });
    };

    // Ejecuta al cargar
    playWordsAnim();

    // Repite al hacer clic solo en este título
    heroTitle.style.cursor = "pointer";
    heroTitle.addEventListener("click", playWordsAnim);
  };

  // Espera a que la fuente cargue para calcular bien el ancho de cada palabra del H1
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(initHeroSplitText);
  } else {
    initHeroSplitText();
  }

  // Resto de elementos del Hero (sin SplitText, solo entrada suave)
  gsap.from(".gs-hero-stagger > :not(.hero-title)", {
    y: 26,
    opacity: 0,
    duration: 0.85,
    stagger: 0.1,
    delay: 0.25,
    ease: "power3.out"
  });

  gsap.from(".gs-hero-visual", {
    scale: 0.92,
    rotationY: -12,
    opacity: 0,
    duration: 1.1,
    delay: 0.2,
    ease: "expo.out"
  });

  // 2. Animaciones simples al hacer Scroll (sin SplitText)
  gsap.utils.toArray(".gs-reveal").forEach((el) => {
    gsap.from(el, {
      y: 32,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once: true
      }
    });
  });

  // 3. Efecto Tilt 3D Real en la Tarjeta Principal del Hero
  const card3D = document.getElementById("hero3DCard");
  if (card3D) {
    const inner = card3D.querySelector(".emblem-card-3d");
    card3D.addEventListener("mousemove", (e) => {
      const rect = card3D.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      inner.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
      inner.style.setProperty("--my", `${(y / rect.height) * 100}%`);

      gsap.to(inner, {
        rotationX: rotateX,
        rotationY: rotateY,
        duration: 0.4,
        ease: "power2.out"
      });
    });

    card3D.addEventListener("mouseleave", () => {
      gsap.to(inner, {
        rotationX: 0,
        rotationY: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.5)"
      });
    });
  }

  // 4. Gráfico Canvas: Partículas Hidrofóbicas 3D
  const canvas = document.getElementById("hydroCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width, height, particles;

    const initCanvas = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      particles = Array.from({ length: 34 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 2 + 0.5,
        r: Math.random() * 2.2 + 0.8,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -Math.random() * 0.55 - 0.15
      }));
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.x += p.vx * p.z;
        p.y += p.vy * p.z;

        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.z * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${0.22 * p.z})`;
        ctx.fill();
      });
      requestAnimationFrame(render);
    };

    initCanvas();
    render();
    window.addEventListener("resize", initCanvas);
  }

  // 5. Observador para tarjetas de tarifas dinámicas
  const servicesGrid = document.getElementById("servicesGrid");
  if (servicesGrid) {
    const attachCardEffects = () => {
      const cards = servicesGrid.querySelectorAll(".service-card");
      if (!cards.length) return;

      gsap.fromTo(
        cards,
        { y: 20, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.45, stagger: 0.08, ease: "power2.out" }
      );

      cards.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          card.style.setProperty("--mouse-x", `${x}px`);
          card.style.setProperty("--mouse-y", `${y}px`);

          const rx = ((y - rect.height / 2) / (rect.height / 2)) * -5;
          const ry = ((x - rect.width / 2) / (rect.width / 2)) * 5;
          gsap.to(card, { rotationX: rx, rotationY: ry, duration: 0.3 });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.5 });
        });
      });
    };

    attachCardEffects();
    const observer = new MutationObserver(attachCardEffects);
    observer.observe(servicesGrid, { childList: true });
  }
  /*
  // 6. Animación orgánica de viento en los banderines
  const pennants = document.querySelectorAll(".pennant");
  if (pennants.length) {
    gsap.fromTo(
      pennants,
      { rotation: -5 },
      {
        rotation: 6,
        duration: 1.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: {
          each: 0.08,
          from: "start"
        }
      }
    );
  } */
});