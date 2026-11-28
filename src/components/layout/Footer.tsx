import { motion } from "framer-motion";
import { footerColumns, socialMedia } from "../../data";
import { useAppDispatch } from "../../store/hooks";
import { openModal, setActiveSection } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { footerVariants, VIEWPORT_CONFIG } from "../../utils/motion";

const Footer = () => {
  const dispatch = useAppDispatch();

  return (
    <motion.footer
      variants={footerVariants}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_CONFIG}
      className={`${styles.flexCenter} ${styles.paddingY} flex-col relative overflow-hidden bg-black`}
    >
      {/* Background Decorative Gradients */}
      <div className="pointer-events-none absolute z-[0] w-[30%] h-[30%] -left-[10%] bottom-0 blue__gradient opacity-50" />
      <div className="pointer-events-none absolute z-[0] w-[20%] h-[20%] right-[10%] top-[10%] pink__gradient opacity-30" />

      <div className={`${styles.boxWidth} ${styles.paddingX} relative z-[1]`}>
        <div className="flex justify-between items-start md:flex-row flex-col mb-12 w-full gap-10">
          <div className="flex-[1] flex flex-col justify-start">
            <a
              href="#index"
              onClick={() => dispatch(setActiveSection("index"))}
              className="font-poppins font-semibold text-[24px] text-white w-fit hover:text-secondary transition-colors"
            >
              Mochrks
            </a>
            <p className={`${styles.paragraph} mt-4 max-w-[320px] leading-[28px]`}>
              Empowering the next generation of digital assets with secure, seamless multi-chain
              connectivity.
            </p>
          </div>

          <div className="flex-[1.5] w-full grid grid-cols-2 ss:grid-cols-3 gap-8">
            {footerColumns.map((column) => (
              <div key={column.title} className="flex flex-col min-w-[140px]">
                <h4 className="font-poppins font-semibold text-[18px] sm:text-[20px] leading-[27px] text-white mb-5 border-b-2 border-secondary w-fit pb-1">
                  {column.title}
                </h4>
                <ul className="list-none space-y-3.5">
                  {column.links.map((item) => (
                    <li key={item.label}>
                      {item.href ? (
                        <a
                          href={item.href}
                          onClick={() =>
                            dispatch(setActiveSection(item.href?.replace("#", "") ?? "index"))
                          }
                          className="inline-block font-poppins font-normal text-[15px] sm:text-[16px] leading-[24px] text-dimWhite hover:text-secondary transition-all duration-300 hover:translate-x-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            dispatch(
                              openModal({
                                modal: "info",
                                payload: {
                                  title: item.label,
                                  topic: item.topic,
                                  summary: item.summary,
                                },
                              })
                            )
                          }
                          className="inline-block text-left font-poppins font-normal text-[15px] sm:text-[16px] leading-[24px] text-dimWhite hover:text-secondary transition-all duration-300 hover:translate-x-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm cursor-pointer"
                        >
                          {item.label}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full flex justify-between items-center md:flex-row flex-col pt-8 border-t border-[#3F3E45] gap-6">
          <p className="font-poppins font-normal text-center md:text-left text-[15px] sm:text-[16px] leading-[27px] text-dimWhite">
            Copyright © 2026 <span className="text-secondary font-semibold">Mochrks</span>. All
            Rights Reserved.
          </p>

          <div className="flex flex-row items-center gap-4">
            {socialMedia.map((social) => (
              <a
                key={social.id}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow Mochrks on ${social.name}`}
                className="w-[44px] h-[44px] flex items-center justify-center rounded-xl bg-gray-gradient hover:bg-blue-gradient transition-all duration-300 shadow-lg group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <img
                  src={social.icon}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="w-[20px] h-[20px] object-contain transition-all duration-300 group-hover:scale-110 group-hover:brightness-0"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
