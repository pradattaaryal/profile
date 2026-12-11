import { lazy, Suspense } from "react";
import Header from "./Header/Header";
import About from "./About/About";

const Skill = lazy(() => import("./Skill/Skill"));
const Portfolio = lazy(() => import("./Portfolio/Portfolio"));
const Footer = lazy(() => import("./Footer/Footer"));
const Experience = lazy(() => import("./Experience/Experience"));
const Label = lazy(() => import("./Marquee/Marquee"));

const Home = () => {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-canvas text-ink">
      <Header />

      <main className="flex w-full flex-col pt-[calc(4rem+env(safe-area-inset-top))]">
        <About />
        <Suspense fallback={<div className="px-4 py-16 text-center text-muted">Loading...</div>}>
          <Experience />
          <Portfolio />
          <Label />
          <Skill />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
