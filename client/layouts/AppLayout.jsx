import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import ToastContainer from '../components/ToastContainer.jsx';
import WeatherBackground from '../components/WeatherBackground.jsx';

export default function AppLayout() {
  return (
    <>
      <WeatherBackground />
      <div className="app-layout-wrapper min-h-screen w-full max-w-full overflow-x-hidden px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-6">
        <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-6xl flex-col">
          <Navbar />
          <motion.main
            className="mt-4 sm:mt-6 flex-1 w-full max-w-full"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.main>
          <Footer />
        </div>
        <ToastContainer />
      </div>
    </>
  );
}
