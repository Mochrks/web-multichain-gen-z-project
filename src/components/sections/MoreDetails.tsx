import { motion } from "framer-motion";
import { useAppDispatch } from "../../store/hooks";
import { openModal } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, VIEWPORT_CONFIG } from "../../utils/motion";
import SplitOutlineButton from "../ui/SplitOutlineButton";

const MoreDetails = () => {
  const dispatch = useAppDispatch();

  return (
    <section
      id="more-details"
      className={`${styles.flexCenter} ${styles.paddingY} flex-col relative`}
    >
      <motion.div
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="w-full flex flex-col items-center relative z-[5]"
      >
        <motion.h2
          variants={fadeIn("down", "tween", 0.1, 0.7)}
          className={`${styles.heading2} text-center`}
        >
          Get More Details.
        </motion.h2>

        <motion.p
          variants={fadeIn("up", "tween", 0.15, 0.7)}
          className={`${styles.paragraph} max-w-[700px] mt-6 text-center`}
        >
          Another important aspect of blockchain is its transparency. Because all transactions are
          recorded on the blockchain, anyone can view the transaction history of a particular
          address or wallet.
        </motion.p>

        <motion.div variants={fadeIn("up", "tween", 0.2, 0.7)} className="mt-10">
          <SplitOutlineButton
            label="See More."
            onClick={() => dispatch(openModal({ modal: "details" }))}
          />
        </motion.div>
      </motion.div>

      {/* Ambient decorative gradient */}
      <div className="pointer-events-none absolute z-[0] w-[30%] h-[50%] left-[1%] top-1/2 -translate-y-1/2 rounded-full gradient-02-3 opacity-60" />
    </section>
  );
};

export default MoreDetails;
