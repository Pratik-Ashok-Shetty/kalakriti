import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="home-page">
            <header className="hero">
                <h1>Welcome to KalaKriti</h1>
                <p>Your Integrated Digital Art Ecosystem</p>
                <div className="hero-buttons">
                    <Link to="/marketplace" className="btn btn-primary">Explore Art</Link>
                    <Link to="/register" className="btn btn-secondary">Join as Artist</Link>
                </div>
            </header>

            <section className="features">
                <div className="feature-card">
                    <h3>For Artists</h3>
                    <p>Showcase your portfolio, sell artworks, and connect with a global audience.</p>
                </div>
                <div className="feature-card">
                    <h3>For Collectors</h3>
                    <p>Discover unique digital art, commission custom pieces, and support creators.</p>
                </div>
                <div className="feature-card">
                    <h3>Community</h3>
                    <p>Engage in discussions, share ideas, and be part of a vibrant creative hub.</p>
                </div>
            </section>
        </div>
    );
};

export default Home;
