import { useMemo, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import data from "./data";
import LazyImage from "./LazyImage";

const categories = ["All", "Fullstack", "Devops", "Frontend"];

const projectVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
};

const Portfolio = () => {
  const [filter, setFilter] = useState("All");

  const filteredData = useMemo(() => {
    return filter === "All" ? data : data.filter((item) => item.cat === filter);
  }, [filter]);

  const openLinks = useCallback((e, link1, link2) => {
    e.preventDefault();
    window.open(link1, "_blank");
    if (link2) window.open(link2, "_blank");
  }, []);

  return (
    <section id="projects" className="scroll-mt-24 bg-canvas px-4 pb-16 pt-10 text-ink sm:px-6 sm:pb-20 sm:pt-10 lg:px-8 lg:pb-24 lg:pt-12">
      <div className="mx-auto max-w-page">
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6 text-center sm:mb-8"
        >
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl">Projects</h2>
          <p className="mt-2 text-base text-muted sm:text-lg">Most recent work</p>
        </motion.div>

        <div className="mb-8 flex flex-wrap justify-center gap-2 sm:mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full border-2 border-line px-4 py-2 font-sans text-sm font-medium transition sm:text-base ${
                filter === cat
                  ? "bg-inverse text-inverse-ink"
                  : "bg-surface text-ink hover:bg-chip"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredData.map((item, index) => (
            <motion.a
              key={item.id}
              href={item.link}
              onClick={(e) => openLinks(e, item.link, item.link2)}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={projectVariants}
              className="min-w-0"
            >
              <div className="h-full overflow-hidden rounded-xl border-2 border-line bg-surface transition-transform hover:scale-[1.02] hover:shadow-[var(--shadow)]">
                <div className="h-48 sm:h-44">
                  <LazyImage src={item.src} alt={item.title} className="h-full w-full object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="mb-2 text-base sm:text-lg">{item.title}</h3>
                  <div className="flex items-center text-sm text-muted">
                    <span>Demo</span>
                    <FaArrowUpRightFromSquare className="ml-2" />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
