/* =========================================================
   talk.js
   Shared behavior for HTML talks using reveal.js
   ========================================================= */

(function () {
  function initTalk() {
    if (typeof Reveal === "undefined") {
      console.error("Reveal.js is not loaded.");
      return;
    }

    const plugins = [];
    if (typeof RevealMath !== "undefined") {
      plugins.push(RevealMath.MathJax3);
    }
    if (typeof RevealHighlight !== "undefined") {
      plugins.push(RevealHighlight);
    }
    if (typeof RevealNotes !== "undefined") {
      plugins.push(RevealNotes);
    }

    Reveal.initialize({
      hash: true,
      controls: true,
      progress: true,
      center: false,
      slideNumber: "c/t",
      transition: "slide",
      backgroundTransition: "fade",
      width: 1600,
      height: 900,
      margin: 0.04,

      // Helps for talks streamed online
      navigationMode: "default",
      keyboard: true,
      mouseWheel: false,
      overview: true,
      touch: true,

      // Good default for media
      autoPlayMedia: false,
      preloadIframes: false,

      // PDF export friendliness
      pdfSeparateFragments: false,

      plugins: plugins,

      mathjax3: {
        mathjax: "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js",

        // If beamerdef.js defines window.BeamerDefMathJax,
        // use its configuration automatically.
        ...(window.BeamerDefMathJax || {})
      }
    });

    addKeyboardHelp();
    pauseVideosOnSlideChange();
    handleAutoPlayVideos();
    addConsoleBanner();
  }

  /* ---------------------------------------------------------
     Small keyboard help
     --------------------------------------------------------- */
  function addKeyboardHelp() {
    document.addEventListener("keydown", function (event) {
      if (event.key === "?") {
        alert(
          "Keyboard shortcuts:\n\n" +
          "→ / Space : next slide\n" +
          "←         : previous slide\n" +
          "F         : fullscreen (browser-dependent)\n" +
          "ESC       : overview mode\n" +
          "S         : speaker view (if notes plugin is loaded)\n" +
          "?         : this help"
        );
      }
    });
  }

  /* ---------------------------------------------------------
     Pause all videos when slide changes
     --------------------------------------------------------- */
  function pauseVideosOnSlideChange() {
    Reveal.on("slidechanged", function () {
      const videos = document.querySelectorAll("video");
      videos.forEach((video) => {
        try {
          video.pause();
        } catch (err) {
          console.warn("Could not pause video:", err);
        }
      });
    });
  }

  /* ---------------------------------------------------------
     Autoplay only current slide videos if marked
     Add class="autoplay" to the <video> element
     --------------------------------------------------------- */
  function handleAutoPlayVideos() {
    function playCurrentSlideVideos() {
      const currentSlide = Reveal.getCurrentSlide();
      if (!currentSlide) return;

      const videos = currentSlide.querySelectorAll("video.autoplay");
      videos.forEach((video) => {
        try {
          video.currentTime = 0;
          const p = video.play();
          if (p && typeof p.catch === "function") {
            p.catch(() => {
              console.warn("Autoplay blocked by browser. Muted autoplay usually works best.");
            });
          }
        } catch (err) {
          console.warn("Could not autoplay video:", err);
        }
      });
    }

    Reveal.on("ready", playCurrentSlideVideos);
    Reveal.on("slidechanged", playCurrentSlideVideos);
  }

  /* ---------------------------------------------------------
     Console banner
     --------------------------------------------------------- */
  function addConsoleBanner() {
    console.log("Talk initialized successfully.");
  }

  document.addEventListener("DOMContentLoaded", initTalk);
})();

