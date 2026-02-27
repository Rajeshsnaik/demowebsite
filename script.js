const tl = gsap.timeline();

/* TITLE ANIMATION */
tl.from(".hero-title", {
  y: 100,
  opacity: 0,
  duration: 1,
  ease: "power4.out",
})

  /* SUBTITLE */
  .from(
    ".hero-subtitle",
    {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    },
    "-=0.6",
  )

  /* BUTTON */
  .from(
    ".hero-btn",
    {
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out",
    },
    "-=0.4",
  );
