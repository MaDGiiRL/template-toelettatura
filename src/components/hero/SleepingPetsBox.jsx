import { useLayoutEffect, useRef } from "react";
import KawaiiPetsSVG from "../sections/KawaiiPetsSVG.jsx";

export default function SleepingPetsBox() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let raf = 0;

    const setup = () => {
      const lightSwitch = root.querySelector("#lightSwitch");
      const light = root.querySelector("#light");
      const cat = root.querySelector("#cat");
      const dog = root.querySelector("#dog");
      const toggleBtn = root.querySelector("#animal-toggle");

      if (!lightSwitch || !light || !cat || !dog || !toggleBtn) {
        raf = requestAnimationFrame(setup);
        return;
      }

      const setButtonText = (newAnimal) => {
        toggleBtn.textContent = `I'm more of a ${newAnimal} person`;
      };

      const toggleLight = () => light.classList.toggle("light--on");

      const toggleAnimal = () => {
        const willShowCat = cat.classList.contains("hidden");
        cat.classList.toggle("hidden");
        dog.classList.toggle("hidden");
        setButtonText(willShowCat ? "dog" : "cat");
      };

      const randomiseAnimal = () => {
        const showCat = Math.random() < 0.5;
        cat.classList.toggle("hidden", !showCat);
        dog.classList.toggle("hidden", showCat);
        setButtonText(showCat ? "dog" : "cat");
      };

      randomiseAnimal();

      lightSwitch.addEventListener("click", toggleLight);
      toggleBtn.addEventListener("click", toggleAnimal);

      // cleanup “vero”
      return () => {
        lightSwitch.removeEventListener("click", toggleLight);
        toggleBtn.removeEventListener("click", toggleAnimal);
      };
    };

    const cleanup = setup();

    return () => {
      cancelAnimationFrame(raf);
      cleanup?.();
    };
  }, []);

  return (
    <div ref={rootRef} className="pet-box">
      <div className="anim">
        <KawaiiPetsSVG />
      </div>

      <button
        id="animal-toggle"
        type="button"
        className="k-btn soft"
        style={{ position: "absolute", bottom: 12, left: 12, zIndex: 3 }}
      >
        I&apos;m more of a cat person
      </button>
    </div>
  );
}
