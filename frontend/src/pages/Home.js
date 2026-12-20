import React, { useEffect, useState } from 'react';
import ItemCard from '../components/ItemCard';
import { getAllItems } from '../services/api';
import { Link } from 'react-router-dom';

function Home() {

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchItems = async () => {
            try {
                const response = await getAllItems();
                setItems(response.data.slice(0, 3));
            } catch (error) {
                console.error("Error fetching items:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchItems();

    }, []);

    return (

        <div className="container mt-5">

            <div className="text-center mb-5">

                <h1>
                    Welcome to FindIt
                </h1>

                <p className="text-muted">
                    Lost something? Found something?
                    Let us help you reconnect.
                </p>

                <div className="mt-4">

                    <Link
                        to="/FoundItems"
                        className="btn btn-primary me-3"
                    >
                        Explore Found Items
                    </Link>

                    <Link
                        to="/ReportItem"
                        className="btn btn-outline-primary"
                    >
                        Report an Item
                    </Link>

                </div>

            </div>

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h3>Recently Reported Items</h3>

                <Link to="/FoundItems">
                    Explore all
                </Link>

            </div>

            <div className="items-grid">

                {loading ? (

                    <p>Loading items...</p>

                ) : items.length > 0 ? (

                    items.map((item) => (
                        <ItemCard
                            key={item._id}
                            item={item}
                        />
                    ))

                ) : (

                    <p className="text-muted">
                        No items have been reported yet.
                    </p>

                )}

            </div>

        </div>

    );
}

export default Home;