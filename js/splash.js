(function () {
  "use strict";

  const introSplash = document.getElementById("introSplash");
  const introSplashGate = document.getElementById("introSplashGate");
  const splashEnterBtn = document.getElementById("splashEnterBtn");
  const introSplashVideo = document.getElementById("introSplashVideo");
  const introSplashProgressBar = document.getElementById("introSplashProgressBar");
  const splashMuteBtn = document.getElementById("splashMuteBtn");
  const splashMuteIcon = document.getElementById("splashMuteIcon");
  const splashMuteLabel = document.getElementById("splashMuteLabel");
  const splashSkipBtn = document.getElementById("splashSkipBtn");
  const splashGateSkipBtn = document.getElementById("splashGateSkipBtn");
  const replayIntroBtn = document.getElementById("replayIntroBtn");

  let splashDismissed = false;
  let splashStage = "gate"; // "gate" | "playing" | "dismissed"
  let activeLang = localStorage.getItem("codemahou_lang") || "en";
  let startSafetyTimer = null;
  let maxDurationTimer = null;
  let exitTimer = null;
  let progressRaf = null;

  function getDict(lang) {
    const i18n = window.I18N || {};
    return i18n[lang] || i18n.en || {};
  }

  function updateMuteUI(lang) {
    if (lang) activeLang = lang;
    const dict = getDict(activeLang);
    if (splashEnterBtn && dict.splashEnterBtn) {
      splashEnterBtn.setAttribute("aria-label", dict.splashEnterBtn);
    }
    if (replayIntroBtn && dict.splashReplayTitle) {
      replayIntroBtn.title = dict.splashReplayTitle;
      replayIntroBtn.setAttribute("aria-label", dict.splashReplayTitle);
    }
    if (!introSplashVideo || !splashMuteBtn || !splashMuteIcon || !splashMuteLabel) return;
    const muted = introSplashVideo.muted;
    splashMuteIcon.textContent = muted ? "🔇" : "🔊";
    splashMuteLabel.textContent = muted
      ? (dict.splashSoundOff || "Unmute")
      : (dict.splashSoundOn || "Sound On");
    splashMuteBtn.setAttribute("aria-pressed", String(!muted));
  }

  function clearTimers() {
    if (startSafetyTimer) {
      clearTimeout(startSafetyTimer);
      startSafetyTimer = null;
    }
    if (maxDurationTimer) {
      clearTimeout(maxDurationTimer);
      maxDurationTimer = null;
    }
    if (exitTimer) {
      clearTimeout(exitTimer);
      exitTimer = null;
    }
    if (progressRaf) {
      cancelAnimationFrame(progressRaf);
      progressRaf = null;
    }
  }

  function tickProgress() {
    if (splashDismissed || splashStage !== "playing" || !introSplashVideo || !introSplashProgressBar) return;
    const duration = Number.isFinite(introSplashVideo.duration) && introSplashVideo.duration > 0
      ? introSplashVideo.duration
      : 4;
    const pct = Math.min(100, Math.max(0, (introSplashVideo.currentTime / duration) * 100));
    introSplashProgressBar.style.width = `${pct}%`;
    if (!introSplashVideo.ended && !introSplashVideo.paused) {
      progressRaf = requestAnimationFrame(tickProgress);
    } else {
      progressRaf = null;
    }
  }

  function dismiss() {
    if (splashDismissed) return;
    splashDismissed = true;
    splashStage = "dismissed";
    clearTimers();

    if (introSplashVideo && !introSplashVideo.paused) {
      introSplashVideo.pause();
    }
    document.documentElement.classList.remove("splash-active");
    if (introSplash) {
      introSplash.classList.remove("is-gate", "is-playing");
      introSplash.classList.add("is-exiting");
    }
    document.body.classList.add("splash-revealed");

    exitTimer = setTimeout(() => {
      if (introSplash) {
        introSplash.classList.add("is-hidden");
      }
      exitTimer = null;
    }, 720);
  }

  function armWatchdogs(checkReady) {
    if (checkReady) {
      startSafetyTimer = setTimeout(() => {
        if (!splashDismissed && splashStage === "playing" && introSplashVideo && introSplashVideo.currentTime === 0 && introSplashVideo.readyState < 2) {
          dismiss();
        }
      }, 3500);
    }
    maxDurationTimer = setTimeout(() => {
      if (!splashDismissed && splashStage === "playing") {
        dismiss();
      }
    }, 6500);
  }

  function start(withSound) {
    if (!introSplash || !introSplashVideo) return;
    clearTimers();
    splashDismissed = false;
    splashStage = "playing";

    document.documentElement.classList.remove("splash-skip-initial");
    introSplash.classList.remove("is-hidden", "is-exiting", "is-gate");
    introSplash.classList.add("is-playing");
    document.body.classList.remove("splash-revealed");
    document.documentElement.classList.add("splash-active");

    if (introSplashProgressBar) {
      introSplashProgressBar.style.width = "0%";
    }
    introSplashVideo.currentTime = 0;
    introSplashVideo.muted = !withSound;
    introSplashVideo.volume = 1;
    if (introSplashVideo.readyState >= 2) {
      introSplashVideo.classList.add("is-ready");
    }
    updateMuteUI();

    // Call play() synchronously inside the user-gesture handler so unmuted audio is allowed
    const playPromise = introSplashVideo.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise.then(() => {
        if (!splashDismissed && splashStage === "playing" && !progressRaf) {
          tickProgress();
        }
      }).catch(() => {
        if (withSound) {
          introSplashVideo.muted = true;
          updateMuteUI();
          introSplashVideo.play().then(() => {
            if (!splashDismissed && splashStage === "playing" && !progressRaf) {
              tickProgress();
            }
          }).catch(() => dismiss());
        } else {
          dismiss();
        }
      });
    } else {
      tickProgress();
    }

    armWatchdogs(introSplashVideo.currentTime === 0 && introSplashVideo.readyState < 2);
  }

  if (introSplashVideo) {
    const markReady = () => {
      introSplashVideo.classList.add("is-ready");
      if (startSafetyTimer) {
        clearTimeout(startSafetyTimer);
        startSafetyTimer = null;
      }
      if (!splashDismissed && splashStage === "playing" && !progressRaf) {
        tickProgress();
      }
    };

    introSplashVideo.addEventListener("loadeddata", markReady);
    introSplashVideo.addEventListener("playing", markReady);
    introSplashVideo.addEventListener("ended", () => {
      if (introSplashProgressBar) {
        introSplashProgressBar.style.width = "100%";
      }
      dismiss();
    });
    introSplashVideo.addEventListener("error", () => {
      if (splashStage === "playing") {
        dismiss();
      }
    });
  }

  if (introSplashGate) {
    introSplashGate.addEventListener("click", e => {
      if (e.target.closest("#splashGateSkipBtn")) {
        dismiss();
        return;
      }
      start(true);
    });
  }

  if (splashSkipBtn) {
    splashSkipBtn.addEventListener("click", dismiss);
  }

  if (splashMuteBtn && introSplashVideo) {
    splashMuteBtn.addEventListener("click", () => {
      introSplashVideo.muted = !introSplashVideo.muted;
      updateMuteUI();
      if (introSplashVideo.paused && !introSplashVideo.ended) {
        introSplashVideo.play().then(() => {
          if (!splashDismissed && splashStage === "playing" && !progressRaf) {
            tickProgress();
          }
        }).catch(() => {});
      }
    });
  }

  if (replayIntroBtn) {
    replayIntroBtn.addEventListener("click", () => start(true));
  }

  document.addEventListener("keydown", e => {
    if (splashDismissed) return;
    if (splashStage === "gate") {
      if (e.key === "Escape") {
        e.preventDefault();
        dismiss();
      } else if ((e.key === "Enter" || e.key === " ") && document.activeElement !== splashGateSkipBtn) {
        e.preventDefault();
        start(true);
      }
    } else if (splashStage === "playing") {
      if (e.key === "Escape") {
        e.preventDefault();
        dismiss();
      } else if ((e.key === "Enter" || e.key === " ") && document.activeElement !== splashMuteBtn) {
        e.preventDefault();
        dismiss();
      }
    }
  });

  if (document.documentElement.classList.contains("splash-skip-initial")) {
    splashDismissed = true;
    splashStage = "dismissed";
    if (introSplashVideo && !introSplashVideo.paused) {
      introSplashVideo.pause();
    }
    if (introSplash) {
      introSplash.classList.remove("is-gate", "is-playing");
      introSplash.classList.add("is-hidden");
    }
  } else if (introSplashVideo) {
    splashStage = "gate";
    if (introSplash) {
      introSplash.classList.add("is-gate");
      introSplash.classList.remove("is-playing");
    }
    if (!introSplashVideo.paused) {
      introSplashVideo.pause();
    }
  }

  window.CodeMahouSplash = { updateMuteUI, start, dismiss };
})();
