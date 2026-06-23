import { Outlet } from 'react-router';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

const MainLayout = () => {
  return (
    <div
      className="d-flex flex-column min-vh-100"
      style={{ backgroundColor: '#80a0d6' }}
    >
      <Header />

      <main className="flex-grow-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;