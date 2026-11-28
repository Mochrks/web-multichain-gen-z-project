import { motion } from "framer-motion";
import { mobile } from "../../assets";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, VIEWPORT_CONFIG } from "../../utils/motion";

const Protect = () => (
  <section id="security" className={`${styles.flexCenter} ${styles.paddingY} w-full`}>
    <motion.div
      variants={staggerContainer(0.1, 0.1)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_CONFIG}
      className="w-full flex md:flex-row flex-col items-center justify-between gap-10"
    >
      <motion.div
        variants={fadeIn("right", "tween", 0.1, 0.8)}
        className="w-full max-w-[500px] md:w-[48%] flex justify-center"
      >
        <img
          src={mobile}
          alt="Multi-chain mobile wallet security shield illustration"
          loading="lazy"
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </motion.div>

      <motion.div
        variants={fadeIn("left", "tween", 0.15, 0.8)}
        className="flex-1 flex flex-col items-center md:items-start"
      >
        <h2 className={`${styles.heading2} text-center md:text-start`}>
          Protecting investor with high security
        </h2>
        <p className={`${styles.paragraph} max-w-[600px] mt-6 text-center md:text-start`}>
          Using blockchain technology for investment can offer investors an increased level of
          security and protection. The decentralized nature of blockchain ensures that there is no
          single point of failure or control, making it more difficult for bad actors to manipulate
          the system.
        </p>
      </motion.div>
    </motion.div>
  </section>
);

export default Protect;
