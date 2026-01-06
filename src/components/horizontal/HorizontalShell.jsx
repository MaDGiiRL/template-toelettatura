import { useRef } from "react";
import Navbar from "../layout/Navbar.jsx";
import useHorizontalWheel from "./useHorizontalWheel.js";

import Hero from "../sections/Hero.jsx";
import Studio from "../sections/Studio.jsx";
import About from "../sections/About.jsx";
import Brands from "../sections/Brands.jsx";
import Team from "../sections/Team.jsx";
import Gallery from "../sections/Gallery.jsx";
import Products from "../sections/Products.jsx";
import Contact from "../sections/Contact.jsx";

function Panel({ id, children }) {
  return (
    <section className="panel" id={id} data-panel={id}>
      <div className="container-page" style={{ width: "100%", minWidth: 0 }}>
        {children}
      </div>
    </section>
  );
}

export default function HorizontalShell() {
  const scrollerRef = useRef(null);
  useHorizontalWheel(scrollerRef);

  return (
    <div style={{ height: "100vh", background: "transparent" }}>
      <Navbar scrollerRef={scrollerRef} />
      <div ref={scrollerRef} className="hscroll" style={{ background: "transparent" }}>
        <Panel id="home"><Hero /></Panel>
        <Panel id="studio"><Studio /></Panel>
        <Panel id="about"><About /></Panel>
        <Panel id="brands"><Brands /></Panel>
        <Panel id="team"><Team /></Panel>
        <Panel id="gallery"><Gallery /></Panel>
        <Panel id="products"><Products /></Panel>
        <Panel id="contact"><Contact /></Panel>
      </div>
    </div>
  );
}
