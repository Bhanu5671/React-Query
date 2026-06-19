import { Link } from "react-router-dom";

function Header() {
    return (
        <header className="header">
            <div className="logo">FabKurti</div>

            <nav>
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/infinity">Infinity Scroll</Link>
            </nav>
        </header>
    );
}

export default Header;