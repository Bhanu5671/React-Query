import { Link } from "react-router-dom";

function Home() {
    return (
        <>
            <section className="hero">
                <div className="hero-content">
                    <h1>Discover Your Perfect Style</h1>
                    <p>
                        Explore premium kurtis, co-ord sets and ethnic wear for every
                        occasion.
                    </p>

                    <Link to="/products" className="btn">
                        Shop Now
                    </Link>
                </div>
            </section>

            <section className="features">
                <div className="feature-card">
                    <h3>Premium Quality</h3>
                    <p>Carefully crafted fabrics for comfort and style.</p>
                </div>

                <div className="feature-card">
                    <h3>Latest Trends</h3>
                    <p>Stay fashionable with our newest arrivals.</p>
                </div>

                <div className="feature-card">
                    <h3>Fast Delivery</h3>
                    <p>Quick and secure shipping across India.</p>
                </div>
            </section>
        </>
    );
}

export default Home;