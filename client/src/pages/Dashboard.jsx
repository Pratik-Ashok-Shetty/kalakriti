import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [myArtworks, setMyArtworks] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);
    const [artworkForm, setArtworkForm] = useState({
        title: '',
        description: '',
        price: '',
        category: '',
        imageUrl: ''
    });
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/login');
        } else {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            if (parsedUser.role === 'artist') {
                fetchMyArtworks(parsedUser._id);
            }
        }
    }, [navigate]);

    const fetchMyArtworks = async (userId) => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/artworks?artist=${userId}`);
            setMyArtworks(res.data);
        } catch (err) {
            console.error('Error fetching artworks:', err);
        }
    };

    const handleChange = (e) => {
        setArtworkForm({ ...artworkForm, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await axios.put(`${import.meta.env.VITE_API_URL}/artworks/${editId}`, artworkForm);
                alert('Artwork updated successfully!');
                setIsEditing(false);
                setEditId(null);
            } else {
                await axios.post(`${import.meta.env.VITE_API_URL}/artworks`, {
                    ...artworkForm,
                    artist: user._id
                });
                alert('Artwork uploaded successfully!');
            }
            setArtworkForm({ title: '', description: '', price: '', category: '', imageUrl: '' });
            fetchMyArtworks(user._id);
        } catch (err) {
            console.error('Error saving artwork:', err);
            alert('Failed to save artwork');
        }
    };

    const handleEdit = (art) => {
        setIsEditing(true);
        setEditId(art._id);
        setArtworkForm({
            title: art.title,
            description: art.description,
            price: art.price,
            category: art.category,
            imageUrl: art.imageUrl
        });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this artwork?')) {
            try {
                await axios.delete(`${import.meta.env.VITE_API_URL}/artworks/${id}`);
                fetchMyArtworks(user._id);
            } catch (err) {
                console.error('Error deleting artwork:', err);
            }
        }
    };

    if (!user) return <div>Loading...</div>;

    return (
        <div className="dashboard-container">
            <h2>Welcome, {user.username}</h2>
            <p>Role: {user.role}</p>

            {user.role === 'artist' && (
                <>
                    <div className="artist-section">
                        <h3>{isEditing ? 'Edit Artwork' : 'Upload New Artwork'}</h3>
                        <form onSubmit={handleSubmit} className="artwork-form">
                            <div className="form-group">
                                <label>Title</label>
                                <input type="text" name="title" value={artworkForm.title} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea name="description" value={artworkForm.description} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>Price</label>
                                <input type="number" name="price" value={artworkForm.price} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>Category</label>
                                <select name="category" value={artworkForm.category} onChange={handleChange} required>
                                    <option value="">Select Category</option>
                                    <option value="Digital">Digital</option>
                                    <option value="Painting">Painting</option>
                                    <option value="Photography">Photography</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Image URL</label>
                                <input type="text" name="imageUrl" value={artworkForm.imageUrl} onChange={handleChange} required />
                            </div>
                            <button type="submit" className="btn btn-primary">
                                {isEditing ? 'Update Artwork' : 'Upload Artwork'}
                            </button>
                            {isEditing && (
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    style={{ marginLeft: '10px' }}
                                    onClick={() => {
                                        setIsEditing(false);
                                        setArtworkForm({ title: '', description: '', price: '', category: '', imageUrl: '' });
                                    }}
                                >
                                    Cancel
                                </button>
                            )}
                        </form>
                    </div>

                    <div className="my-artworks">
                        <h3>My Artworks</h3>
                        {myArtworks.length === 0 ? <p>No artworks uploaded yet.</p> : (
                            <div className="artwork-list">
                                {myArtworks.map(art => (
                                    <div key={art._id} className="artwork-item" style={{ border: '1px solid #444', padding: '1rem', marginBottom: '1rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <h4>{art.title}</h4>
                                            <p>${art.price} - {art.category}</p>
                                        </div>
                                        <div className="actions">
                                            <button className="btn btn-sm" onClick={() => handleEdit(art)} style={{ marginRight: '10px' }}>Edit</button>
                                            <button className="btn btn-sm" style={{ backgroundColor: '#ff4444' }} onClick={() => handleDelete(art._id)}>Delete</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default Dashboard;
