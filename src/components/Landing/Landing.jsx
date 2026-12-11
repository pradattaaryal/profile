import { useState, useEffect } from "react";
import x from "./x.png";
import f from "./f.png";
import g from "./g.png";

const Landing = () => {
  const [currentImage, setCurrentImage] = useState(g);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setCurrentImage(f);
    }, 1000);

    const timer2 = setTimeout(() => {
      setCurrentImage(x);
    }, 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="relative min-h-[100svh] w-full" id="home">
      <div className="mx-auto flex min-h-[100svh] w-full max-w-page items-center justify-center px-4 pt-16">
        <div className="relative h-[70svh] min-h-[320px] w-full max-h-[900px]">
          <img
            src={currentImage}
            className="absolute inset-0 h-full w-full object-cover"
            alt="Background"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-2 text-center">
            <h1 className="landing-title p-2 text-[clamp(2.5rem,12vw,12.5rem)] leading-none">
              初学者
            </h1>
            <h1 className="landing-title p-2 text-[clamp(1.75rem,10vw,12.5rem)] leading-none">
              网页开发者
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
