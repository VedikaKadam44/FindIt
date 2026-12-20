
import React, { useState, useEffect } from 'react';
import ItemCard from '../components/ItemCard';
import { getFoundItems } from '../services/api';

function FoundItems() {
    const [items, setItems] = useState([]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [location, setLocation] = useState('All');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await getFoundItems();
                setItems(response.data);
            } catch (err) {
                setError('Unable to load found items.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchItems();
    }, []);

    const locations = [
        ...new Set(
            items.map(item => item.location).filter(Boolean)
        )
    ];

    const filteredItems = items.filter(item => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            (item.name || '').toLowerCase().includes(searchText) ||
            (item.location || '').toLowerCase().includes(searchText) ||
            (item.description || '').toLowerCase().includes(searchText);

        const matchesCategory =
            category === 'All' || item.category === category;

        const matchesLocation =
            location === 'All' || item.location === location;

        return matchesSearch && matchesCategory && matchesLocation;
    });

    const clearFilters = () => {
        setSearch('');
        setCategory('All');
        setLocation('All');
    };

    if (loading) {
        return <div className="container mt-5">Loading found items...</div>;
    }

    if (error) {
        return <div className="container mt-5 alert alert-danger">{error}</div>;
    }

    return (
        <div className="container mt-5">
            <h2>Explore Found Items</h2>

            <p className="text-muted">
                Browse items reported by other people.
            </p>

            <div className="filter-section my-4">
                <div className="row g-3">
                    <div className="col-md-5">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search name, description or location..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="col-md-3">
                        <select
                            className="form-select"
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                        >
                            <option value="All">All Categories</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Accessories">Accessories</option>
                            <option value="Documents">Documents</option>
                            <option value="Clothing">Clothing</option>
                            <option value="Others">Others</option>
                        </select>
                    </div>

                    <div className="col-md-3">
                        <select
                            className="form-select"
                            value={location}
                            onChange={e => setLocation(e.target.value)}
                        >
                            <option value="All">All Locations</option>
                            {locations.map((place, index) => (
                                <option key={index} value={place}>
                                    {place}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="col-md-1">
                        <button
                            className="clear-filter-btn"
                            onClick={clearFilters}
                        >
                            Clear
                        </button>
                    </div>
                </div>
            </div>

            <div className="results-heading">
                <h5>Found Items ({filteredItems.length})</h5>
            </div>

            <div className="items-grid">
                {filteredItems.length > 0 ? (
                    filteredItems.map(item => (
                        <ItemCard key={item._id} item={item} />
                    ))
                ) : (
                    <div className="text-center py-5">
                        <h5>No found items available.</h5>
                        <p className="text-muted">
                            Try changing your search or filters.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default FoundItems;
