import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import Desc from "../components/sections/Desc";
import Download from "../components/sections/Download";
import Future from "../components/sections/Future";
import Hero from "../components/sections/Hero";
import MoreDetails from "../components/sections/MoreDetails";
import Partner from "../components/sections/Partner";
import Protect from "../components/sections/Protect";
import ActionModals from "../components/ui/ActionModals";
import Toast from "../components/ui/Toast";
import styles from "../styles/style";

const HomePage = () => (
  <div className="bg-primary w-full min-h-screen overflow-x-clip">
    {/* Header / Navigation */}
    <div className={`${styles.paddingX}`}>
      <div className={styles.boxWidth}>
        <Navbar />
      </div>
    </div>

    {/* Main Content */}
    <main>
      <div className={`bg-primary ${styles.paddingX}`}>
        <div className={styles.boxWidth}>
          <Hero />
        </div>
      </div>

      <Partner />

      <div className={`bg-primary ${styles.paddingX}`}>
        <div className={styles.boxWidth}>
          <Desc />
          <Protect />
          <MoreDetails />
          <Download />
          <Future />
        </div>
      </div>
    </main>

    {/* Footer */}
    <Footer />

    {/* Global Modals & Feedback Toast */}
    <ActionModals />
    <Toast />
  </div>
);

export default HomePage;
