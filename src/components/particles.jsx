
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { useEffect, useMemo, useState } from "react";
import { loadSlim } from "@tsparticles/slim";

const ParticlesComponent = (props) => {
  const [init, setInit] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  // ✅ هذا هو أهم جزء باش يرصد التغيير في الداكن/الفاتح
  useEffect(() => {
    const updateDarkMode = () => {
      const isDarkMode = document.documentElement.classList.contains("dark");
      setIsDark(isDarkMode);
    };

    updateDarkMode();

    const observer = new MutationObserver(updateDarkMode);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  const particlesLoaded = (container) => {
    console.log("Particles loaded");
  };

  const options = useMemo(
    () => ({
      background: {
        color: {
          value: isDark ? "#111827" : "#ffffff", // ✅ هذا باين
        },
      },
      fpsLimit: 120,
      interactivity: {
        events: {
          onClick: {
            enable: true,
            mode: "repulse",
          },
          onHover: {
            enable: true,
            mode: 'grab',
          },
        },
        modes: {
          push: {
            distance: 200,
            duration: 15,
          },
          grab: {
            distance: 150,
          },
        },
      },
      particles: {
        color: {
          value: isDark ? "#16a34a" : "#000000", // ✅ يتبدل أوتوماتيكياً
        },
        links: {
          color: isDark ? "#16a34a" : "#000000",
          distance: 150,
          enable: true,
          opacity: 0.3,
          width: 1,
        },
        move: {
          direction: "none",
          enable: true,
          outModes: {
            default: "bounce",
          },
          random: true,
          speed: 3,
          straight: false,
        },
        number: {
          density: {
            enable: true,
          },
          value: 200,
        },
        opacity: {
          value: 1.0,
        },
        shape: {
          type: "circle",
        },
        size: {
          value: { min: 1, max: 3 },
        },
      },
      detectRetina: true,
    }),
    [isDark] // ✅ مهم بزاف باش يعاود يرندر فاش يتبدل الوضع
  );


  return (
    <div className="" style={{ height: 'auto' }}>
        <Particles id={props.id} init={particlesLoaded} options={options} />
  </div>
); 
};

export default ParticlesComponent;