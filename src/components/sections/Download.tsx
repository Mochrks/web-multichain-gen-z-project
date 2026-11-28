import { motion } from "framer-motion";
import { apple, asetsdownload, google } from "../../assets";
import { useAppDispatch } from "../../store/hooks";
import { openModal } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, VIEWPORT_CONFIG } from "../../utils/motion";
import GradientButton from "../ui/GradientButton";

const Download = () => {
  const dispatch = useAppDispatch();

  return (
    <motion.section
      id="pricing"
      variants={fadeIn("up", "tween", 0.1, 0.7)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_CONFIG}
      className={`${styles.marginY} px-6 sm:px-12 py-10 sm:py-14 bg-blue-dark-gradient rounded-[20px] box-shadow overflow-hidden`}
    >
      <motion.div
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="w-full flex md:flex-row flex-col items-center justify-between gap-10"
      >
        <motion.div
          variants={fadeIn("right", "tween", 0.1, 0.7)}
          className="flex-1 flex flex-col items-center md:items-start text-center md:text-left"
        >
          <h2 className={styles.heading2}>Let’s try &amp; join now!</h2>

          <p className={`${styles.paragraph} max-w-[490px] mt-5 text-white/85`}>
            Everything you need to manage multi-chain assets, swap seamlessly across networks, and
            grow your Web3 portfolio anywhere on the planet.
          </p>

          <div className="mt-8">
            <GradientButton
              label="Get Started"
              onClick={() => dispatch(openModal({ modal: "get-started" }))}
            />
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-5 mt-8">
            <button
              type="button"
              onClick={() =>
                dispatch(openModal({ modal: "download", payload: { platform: "ios" } }))
              }
              aria-label="Download Mochrks Wallet on the App Store"
              className="rounded-lg transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <img
                src={apple}
                alt="Download on the App Store"
                loading="lazy"
                decoding="async"
                className="w-[128px] h-[42px] object-contain"
              />
            </button>

            <button
              type="button"
              onClick={() =>
                dispatch(
                  openModal({
                    modal: "download",
                    payload: { platform: "android" },
                  })
                )
              }
              aria-label="Get Mochrks Wallet on Google Play"
              className="rounded-lg transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <img
                src={google}
                alt="Get it on Google Play"
                loading="lazy"
                decoding="async"
                className="w-[144px] h-[43px] object-contain"
              />
            </button>
          </div>
        </motion.div>

        <motion.div
          variants={fadeIn("left", "tween", 0.15, 0.7)}
          className="flex-1 w-full flex items-center justify-center"
        >
          <img
            src={asetsdownload}
            alt="Mochrks mobile multi-chain wallet interface preview"
            loading="lazy"
            decoding="async"
            className="w-full max-w-[440px] h-auto object-contain"
          />
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Download;
