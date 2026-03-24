import { Outlet } from 'react-router-dom';
import NavigationBar from './Navbar';
import Footer from './Footer';

const Layout = () => {
    return (
        <div className="d-flex flex-column min-vh-100">
            <NavigationBar />
            <main className="flex-grow-1">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
