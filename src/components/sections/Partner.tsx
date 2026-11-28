import { motion } from "framer-motion";
import { partners } from "../../data";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, VIEWPORT_CONFIG } from "../../utils/motion";

const Partner = () => (
  <motion.section
    id="listed-project"
    variants={fadeIn("up", "tween", 0.1, 0.7)}
    initial="hidden"
    whileInView="show"
    viewport={VIEWPORT_CONFIG}
    aria-label="Listed ecosystem partners"
    className={`bg-secondary w-full ${styles.marginY} py-8 sm:py-10 px-6 sm:px-12 relative z-[5]`}
  >
    <motion.div
      variants={staggerContainer(0.08, 0.05)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_CONFIG}
      className={`${styles.boxWidth} flex flex-wrap items-center justify-center md:justify-between gap-6 sm:gap-10`}
    >
      {partners.map((partner) => (
        <motion.div
          key={partner.id}
          variants={fadeIn("up", "tween", 0.05, 0.5)}
          className="flex items-center justify-center"
        >
          <img
            src={partner.logo}
            alt={partner.name}
            loading="lazy"
            decoding="async"
            className={`${partner.widthClass} h-auto object-contain opacity-95 hover:opacity-100 hover:scale-105 transition-all duration-300`}
          />
        </motion.div>
      ))}
    </motion.div>
  </motion.section>
);

export default Partner;
