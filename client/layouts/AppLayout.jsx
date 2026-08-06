import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import ToastContainer from '../components/ToastContainer.jsx';

export default function AppLayout() {
  return (
    <div className="min-h-screen px-4 py-4 md:px-6 md:py-6">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-6xl flex-col">
        <Navbar />
        <main className="mt-6 flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
      <ToastContainer />
    </div>
  );
}
