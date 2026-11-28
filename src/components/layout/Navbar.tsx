import { useEffect } from "react";
import { motion } from "framer-motion";
import { akun, close, menu } from "../../assets";
import { navLinks } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  openModal,
  setActiveSection,
  setMobileMenuOpen,
  toggleMobileMenu,
} from "../../store/slices/uiSlice";
import { navVariants } from "../../utils/motion";

const formatShortAddress = (address: string) => `${address.slice(0, 5)}...${address.slice(-4)}`;

const Navbar = () => {
  const dispatch = useAppDispatch();
  const { activeSection, isMobileMenuOpen } = useAppSelector((state) => state.ui);
  const { wallet } = useAppSelector((state) => state.session);

  // Scrollspy to keep active nav link in sync with visible section
  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          dispatch(setActiveSection(visible[0].target.id));
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [dispatch]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dispatch(setMobileMenuOpen(false));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen, dispatch]);

  const handleNavClick = (sectionId: string) => {
    dispatch(setActiveSection(sectionId));
    dispatch(setMobileMenuOpen(false));
  };

  return (
    <header className="relative z-50 w-full">
      <motion.nav
        variants={navVariants}
        initial="hidden"
        animate="show"
        aria-label="Main navigation"
        className="w-full flex py-6 justify-between items-center relative"
      >
        {/* Brand */}
        <a
          href="#index"
          onClick={() => handleNavClick("index")}
          className="font-poppins font-semibold ss:text-[22px] text-[22px] text-white leading-[36px] tracking-tight hover:text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
        >
          Mochrks
        </a>

        {/* Desktop Nav Links */}
        <ul className="list-none sm:flex hidden justify-end items-center flex-1">
          {navLinks.map((nav, index) => {
            const isActive = activeSection === nav.id;
            return (
              <li key={nav.id} className={`${index === navLinks.length - 1 ? "mr-0" : "mr-10"}`}>
                <a
                  href={`#${nav.id}`}
                  onClick={() => handleNavClick(nav.id)}
                  className={`font-poppins text-[16px] transition-colors duration-200 pb-1 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm ${
                    isActive
                      ? "text-white font-medium border-secondary"
                      : "text-dimWhite font-normal border-transparent hover:text-white"
                  }`}
                >
                  {nav.title}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Wallet Button & Mobile Toggle */}
        <div className="flex items-center gap-3 sm:ml-10">
          <button
            type="button"
            onClick={() => dispatch(openModal({ modal: "wallet" }))}
            aria-label={
              wallet.isConnected
                ? `Wallet connected on ${wallet.network}. Open wallet controls`
                : "Connect multi-chain wallet"
            }
            className={`relative inline-flex items-center gap-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer ${
              wallet.isConnected
                ? "px-3.5 py-1.5 bg-secondary/15 border border-secondary/50 hover:bg-secondary/25 text-white"
                : "p-1.5 hover:bg-white/10 border border-transparent hover:border-secondary/40"
            }`}
          >
            <img
              src={akun}
              alt=""
              aria-hidden="true"
              className={wallet.isConnected ? "w-7 h-7 object-contain" : "w-9 h-9 object-contain"}
            />
            {wallet.isConnected && wallet.address && (
              <>
                <span className="hidden xs:inline font-mono text-[13px] text-white">
                  {formatShortAddress(wallet.address)}
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full bg-secondary shadow-[0_0_8px_#00f6ff]"
                  title={`Connected to ${wallet.network}`}
                />
              </>
            )}
          </button>

          {/* Mobile Hamburger Button */}
          <div className="sm:hidden flex items-center">
            <button
              type="button"
              onClick={() => dispatch(toggleMobileMenu())}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-menu"
              className="p-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
            >
              <img
                src={isMobileMenuOpen ? close : menu}
                alt=""
                aria-hidden="true"
                className="w-[26px] h-[26px] object-contain"
              />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div
            id="mobile-nav-menu"
            className="sm:hidden flex flex-col p-6 bg-[#1d0c30]/95 backdrop-blur-xl border border-secondary/30 shadow-[0_20px_60px_rgba(0,0,0,0.65)] absolute top-[76px] right-0 left-0 rounded-2xl sidebar z-50"
          >
            <ul className="list-none flex flex-col gap-4">
              {navLinks.map((nav) => {
                const isActive = activeSection === nav.id;
                return (
                  <li key={nav.id}>
                    <a
                      href={`#${nav.id}`}
                      onClick={() => handleNavClick(nav.id)}
                      className={`block py-2 px-3 rounded-lg font-poppins text-[18px] transition-colors ${
                        isActive
                          ? "bg-secondary/15 text-secondary font-semibold"
                          : "text-white/90 hover:bg-white/10 hover:text-white font-medium"
                      }`}
                    >
                      {nav.title}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 pt-4 border-t border-white/15">
              <button
                type="button"
                onClick={() => dispatch(openModal({ modal: "wallet" }))}
                className="w-full py-3 px-4 rounded-xl bg-blue-gradient text-primary font-poppins font-semibold text-[15px] text-center cursor-pointer"
              >
                {wallet.isConnected && wallet.address
                  ? `${wallet.network} • ${formatShortAddress(wallet.address)}`
                  : "Connect Wallet"}
              </button>
            </div>
          </div>
        )}
      </motion.nav>
    </header>
  );
};

export default Navbar;
