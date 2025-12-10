import { useState, useEffect } from 'react';
import axios from 'axios';

const Marketplace = () => {
    const [artworks, setArtworks] = useState([]);

    useEffect(() => {
        fetchArtworks();
    }, []);

    const fetchArtworks = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/artworks`);
            setArtworks(res.data);
        } catch (err) {
            console.error('Error fetching artworks:', err);
        }
    };

    return (
        <div className="marketplace-container">
            <h2>Art Marketplace</h2>
            <div className="artwork-grid">
                {artworks.map(art => (
                    <div key={art._id} className="artwork-card">
                        <div className="artwork-image" style={{ backgroundColor: '#ddd', height: '200px' }}>
                            {/* Placeholder for image if no URL */}
                            {art.imageUrl && <img src={art.imageUrl} alt={art.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                        </div>
                        <div className="artwork-info">
                            <h3>{art.title}</h3>
                            <p>By {art.artist?.username || 'Unknown'}</p>
                            <p className="price">${art.price}</p>
                            <button className="btn btn-sm">Buy Now</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Marketplace;
