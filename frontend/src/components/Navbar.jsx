
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

function Navbar() {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <h2>Sweety</h2>

            <div className="nav-links">
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/add-reading">Add Reading</Link>
                <Link to="/history">History</Link>
                <Link to="/reports">Reports</Link>

                <button onClick={logout}>Logout</button>
            </div>
        </nav>
    );
}

export default Navbar;
