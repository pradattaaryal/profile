import { lazy, Suspense } from "react";
import Header from "./Header/Header";
import About from "./About/About";
import Skill from "./Skill/Skill";

const Portfolio = lazy(() => import("./Portfolio/Portfolio"));
const Experience = lazy(() => import("./Experience/Experience"));
const Contact = lazy(() => import("./Contact/Contact"));

const Home = () => {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-canvas text-ink md:pb-40">
      <Header />

      <main className="flex w-full flex-col pt-[calc(4rem+env(safe-area-inset-top))] md:pt-6">
        <About />
        <Skill />
        <Suspense fallback={<div className="px-4 py-16 text-center text-muted">Loading...</div>}>
          <Experience />
          <Portfolio />
          <Contact />
        </Suspense>
      </main>
    </div>
  );
};

export default Home;
