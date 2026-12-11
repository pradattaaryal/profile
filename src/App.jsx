import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About/About";
import P from "./components/P";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/P" element={<P />} />
        <Route path="/about" element={<About />} />
        <Route
          path="*"
          element={
            <div className="flex min-h-screen items-center justify-center bg-canvas px-6 text-center text-ink">
              <div>
                <p className="font-sans text-sm font-medium uppercase tracking-wide text-muted">404</p>
                <h1 className="mt-3 text-3xl sm:text-4xl">Page not found</h1>
              </div>
            </div>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
