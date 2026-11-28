import { AnimatePresence, motion } from "framer-motion";
import { nft } from "../../assets";
import { showcaseSlides } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { nextSlide, prevSlide, setSlide } from "../../store/slices/showcaseSlice";
import { openModal } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, textVariant, VIEWPORT_CONFIG } from "../../utils/motion";
import CircleArrowButton from "../ui/CircleArrowButton";
import SplitOutlineButton from "../ui/SplitOutlineButton";

const Hero = () => {
  const dispatch = useAppDispatch();
  const activeSlide = useAppSelector((state) => state.showcase.activeSlide);
  const currentSlide = showcaseSlides[activeSlide] ?? showcaseSlides[0];

  return (
    <section
      id="index"
      className="flex md:flex-row flex-col items-center sm:py-8 py-6 gap-10 relative"
    >
      {/* Left Hero Column */}
      <motion.div
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className={`flex-1 ${styles.flexStart} flex-col relative z-[5] w-full`}
      >
        <motion.h1
          variants={textVariant(0.15)}
          className="font-poppins font-semibold ss:text-[68px] text-[46px] text-white ss:leading-[88px] leading-[58px] w-full"
        >
          Multi Chain <br className="sm:block hidden" />
          <span className="text-white">Gen Z</span>{" "}
          <span className="block ss:text-[66px] text-[46px] text-white">Platform.</span>
        </motion.h1>

        <motion.p
          variants={fadeIn("right", "tween", 0.2, 0.8)}
          className={`${styles.paragraph} max-w-[600px] mt-6`}
        >
          A blockchain web application is built on a decentralized architecture, which means that it
          is not controlled by a central authority or server. Instead, it operates through a network
          of computers or nodes, where each node has a copy of the blockchain ledger.
        </motion.p>

        <motion.div variants={fadeIn("up", "tween", 0.3, 0.7)} className="mt-8">
          <SplitOutlineButton
            label="Get started."
            onClick={() => dispatch(openModal({ modal: "get-started" }))}
          />
        </motion.div>
      </motion.div>

      {/* Right Hero Visual + Interactive Showcase Carousel */}
      <div className={`flex-1 ${styles.flexCenter} flex-col w-full relative`}>
        <motion.div
          variants={fadeIn("left", "tween", 0.2, 0.9)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          className="relative z-[2] w-full max-w-[540px] flex flex-col items-center"
        >
          <img
            src={nft}
            alt="Multi-Chain Gen Z 3D digital asset visualization"
            fetchPriority="high"
            decoding="async"
            className="w-full h-auto object-contain relative z-[2]"
          />

          {/* Interactive Slide Telemetry Card */}
          <div className="w-full mt-4 rounded-2xl bg-[#1d0c30]/80 backdrop-blur-md border border-white/15 px-5 py-4 shadow-xl relative z-[5]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col gap-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12px] font-medium uppercase tracking-wider text-secondary">
                    {currentSlide.badge}
                  </span>
                  <span className="text-[12px] px-2.5 py-0.5 rounded-full bg-p1nk/20 border border-p1nk/40 text-white font-medium">
                    {currentSlide.chain}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-poppins font-semibold text-[16px] sm:text-[18px] text-white">
                    {currentSlide.title}
                  </h2>
                  <div className="text-right shrink-0">
                    <span className="font-poppins font-bold text-[18px] text-gradient">
                      {currentSlide.metric}
                    </span>
                    <span className="block text-[11px] text-dimWhite">
                      {currentSlide.metricLabel}
                    </span>
                  </div>
                </div>

                <p className="font-poppins text-[13px] text-dimWhite leading-relaxed">
                  {currentSlide.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Controls Row */}
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2" role="tablist" aria-label="Showcase slides">
                {showcaseSlides.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View slide ${idx + 1}: ${slide.title}`}
                      onClick={() => dispatch(setSlide(idx))}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                        isActive ? "w-8 bg-secondary" : "w-2.5 bg-white/30 hover:bg-white/60"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <CircleArrowButton
                  direction="left"
                  variant="outline"
                  onClick={() => dispatch(prevSlide())}
                  ariaLabel="Previous showcase highlight"
                />
                <CircleArrowButton
                  direction="right"
                  variant="solid"
                  onClick={() => dispatch(nextSlide())}
                  ariaLabel="Next showcase highlight"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Ambient Decorative Gradients */}
        <div className="pointer-events-none absolute z-[0] w-[140%] h-[95%] -right-[75%] top-0 rounded-full gradient-01-1" />
        <div className="pointer-events-none absolute z-[1] w-[25%] h-[60%] rounded-full white__gradient bottom-24" />
        <div className="pointer-events-none absolute z-[0] w-[70%] h-[70%] -left-[120%] gradient-02-2 bottom-28" />
      </div>
    </section>
  );
};

export default Hero;
