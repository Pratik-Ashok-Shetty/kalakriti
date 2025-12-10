import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">KalaKriti</Link>
            </div>
            <ul className="navbar-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/marketplace">Marketplace</Link></li>
                <li><Link to="/dashboard">Dashboard</Link></li>
                <li><Link to="/login" className="btn btn-login">Login</Link></li>
                <li><Link to="/register" className="btn btn-register">Register</Link></li>
            </ul>
        </nav>
    );
};

export default Navbar;
