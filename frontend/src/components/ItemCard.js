
import React from 'react';

function ItemCard({ item }) {
    const formattedDate = item.date
        ? new Date(item.date).toLocaleDateString('en-IN')
        : 'Date unavailable';

    return (
        <div className="item-card-wrapper">
            <div className="card h-100 shadow-sm item-card">
                <img
                    src={
                        item.image ||
                        'https://placehold.co/600x400?text=No+Image'
                    }
                    className="card-img-top item-image"
                    alt={item.name}
                />

                <div className="card-body">
                    <span className={`badge ${
                        item.status === 'Found' ? 'bg-success' : 'bg-danger'
                    }`}>
                        {item.status}
                    </span>

                    <h5 className="card-title mt-3">{item.name}</h5>

                    <p className="card-text text-muted">
                        {item.description}
                    </p>

                    <p className="mb-1">
                        <strong>Category:</strong> {item.category}
                    </p>

                    <p className="mb-1">
                        <strong>Location:</strong> {item.location}
                    </p>

                    <small className="text-muted">{formattedDate}</small>
                </div>
            </div>
        </div>
    );
}

export default ItemCard;
