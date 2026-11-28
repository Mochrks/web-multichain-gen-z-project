import { motion } from "framer-motion";
import { marketplace } from "../../assets";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, VIEWPORT_CONFIG } from "../../utils/motion";

const Future = () => (
  <section id="future" className={`${styles.flexCenter} ${styles.paddingY} w-full`}>
    <motion.div
      variants={staggerContainer(0.1, 0.1)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_CONFIG}
      className="w-full flex md:flex-row flex-col-reverse items-center justify-between gap-10"
    >
      <motion.div
        variants={fadeIn("right", "tween", 0.1, 0.8)}
        className="flex-1 flex flex-col items-center md:items-end"
      >
        <h2 className={`${styles.heading2} text-center md:text-end`}>
          The Future Of <span className="text-gradient">Marketplace</span> Is Decentralized
        </h2>
        <p className={`${styles.paragraph} max-w-[600px] mt-6 text-center md:text-end`}>
          One of the key features of blockchain is its decentralized nature. Unlike traditional
          systems that are controlled by a central authority, blockchain is a distributed network
          that is run by multiple nodes. This ensures that the system is highly resistant to
          tampering and hacking, making it a secure and reliable platform for data storage and
          exchange.
        </p>
      </motion.div>

      <motion.div
        variants={fadeIn("left", "tween", 0.15, 0.8)}
        className="w-full max-w-[500px] md:w-[48%] flex justify-center"
      >
        <img
          src={marketplace}
          alt="Decentralized 3D multi-chain marketplace ecosystem"
          loading="lazy"
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </motion.div>
    </motion.div>
  </section>
);

export default Future;
