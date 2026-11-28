import { motion } from "framer-motion";
import { pillars } from "../../data";
import { useAppDispatch } from "../../store/hooks";
import { selectPillar } from "../../store/slices/showcaseSlice";
import { openModal } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import type { PillarId } from "../../types";
import { fadeIn, staggerContainer, VIEWPORT_CONFIG } from "../../utils/motion";

const Desc = () => {
  const dispatch = useAppDispatch();

  const handleOpenPillar = (pillarId: PillarId) => {
    dispatch(selectPillar(pillarId));
    dispatch(openModal({ modal: "pillar", payload: { pillarId } }));
  };

  return (
    <section id="about" className={`${styles.flexCenter} ${styles.paddingY} flex-col`}>
      <motion.div
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="w-full flex flex-col items-center"
      >
        <motion.h2
          variants={fadeIn("down", "tween", 0.1, 0.7)}
          className={`${styles.heading2} text-center max-w-[980px]`}
        >
          Blockchain technology is revolutionizing the way we conduct transactions, with its secure
          and transparent nature.
        </motion.h2>

        <motion.p
          variants={fadeIn("up", "tween", 0.15, 0.7)}
          className={`${styles.paragraph} max-w-[700px] mt-8 text-center`}
        >
          The decentralized nature of blockchain means that there is no need for intermediaries,
          which results in faster and cheaper transactions.
        </motion.p>

        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-10 w-full max-w-[1040px] mt-12 items-start"
        >
          {pillars.map((pillar, index) => {
            const direction = index === 0 ? "right" : index === 1 ? "up" : "left";
            const middleOffset = index === 1 ? "md:mt-16" : "";

            return (
              <motion.button
                key={pillar.id}
                type="button"
                variants={fadeIn(direction, "tween", 0.1, 0.7)}
                onClick={() => handleOpenPillar(pillar.id)}
                aria-label={`Explore ${pillar.title} details`}
                className={`group flex flex-col items-center p-4 rounded-2xl border border-transparent hover:border-secondary/40 hover:bg-white/[0.04] transition-all duration-300 hover:-translate-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer ${middleOffset}`}
              >
                <img
                  src={pillar.image}
                  alt={pillar.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full max-w-[260px] h-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="mt-3 text-[13px] font-poppins font-medium text-secondary/80 group-hover:text-secondary transition-colors">
                  Explore {pillar.title} →
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Desc;
