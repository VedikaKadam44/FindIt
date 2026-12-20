
import React, { useEffect, useState } from 'react';
import {
    getMyItems,
    deleteItem,
    getItemMatches,
    resolveItem
} from '../services/api';

import ItemCard from '../components/ItemCard';

function MyReports() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [deletingId, setDeletingId] = useState(null);

    const [matches, setMatches] = useState({});
    const [matchingId, setMatchingId] = useState(null);
    const [matchErrors, setMatchErrors] = useState({});

    const [resolvingId, setResolvingId] = useState(null);

    const fetchMyItems = async () => {
        try {
            const response = await getMyItems();
            setItems(response.data.items);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to load your reports.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyItems();
    }, []);

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this report?'
        );

        if (!confirmed) return;

        try {
            setDeletingId(id);
            await deleteItem(id);

            setItems(prevItems =>
                prevItems.filter(item => item._id !== id)
            );

            setMatches(prev => {
                const updated = { ...prev };
                delete updated[id];
                return updated;
            });
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to delete this item.'
            );
        } finally {
            setDeletingId(null);
        }
    };

    const handleResolve = async (id) => {
        const confirmed = window.confirm(
            'Have you recovered this item? Mark it as resolved?'
        );

        if (!confirmed) return;

        try {
            setResolvingId(id);

            await resolveItem(id);

            setItems(prevItems =>
                prevItems.map(item =>
                    item._id === id
                        ? { ...item, status: 'Resolved' }
                        : item
                )
            );

            alert('Item marked as resolved successfully!');

        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to resolve this item.'
            );
        } finally {
            setResolvingId(null);
        }
    };

    const handleFindMatches = async (id) => {
        try {
            setMatchingId(id);

            setMatchErrors(prev => ({
                ...prev,
                [id]: ''
            }));

            const response = await getItemMatches(id);

            setMatches(prev => ({
                ...prev,
                [id]: response.data.matches
            }));

        } catch (error) {
            setMatchErrors(prev => ({
                ...prev,
                [id]:
                    error.response?.data?.message ||
                    'Unable to find matching items.'
            }));
        } finally {
            setMatchingId(null);
        }
    };

    if (loading) {
        return (
            <div className="my-reports-message">
                Loading your reports...
            </div>
        );
    }

    if (error) {
        return (
            <div className="my-reports-message error">
                {error}
            </div>
        );
    }

    return (
        <div className="my-reports-container">

            <div className="my-reports-heading">
                <h1>My Reports</h1>
                <p>Manage all the items you have reported.</p>
            </div>

            <div className="my-reports-summary">

                <div className="summary-card">
                    <h3>{items.length}</h3>
                    <p>Total Reports</p>
                </div>

                <div className="summary-card">
                    <h3>
                        {items.filter(
                            item => item.status === 'Lost'
                        ).length}
                    </h3>
                    <p>Lost Items</p>
                </div>

                <div className="summary-card">
                    <h3>
                        {items.filter(
                            item => item.status === 'Found'
                        ).length}
                    </h3>
                    <p>Found Items</p>
                </div>

            </div>

            {items.length === 0 ? (
                <div className="empty-reports">
                    <h3>No reports yet!</h3>
                    <p>Items you report will appear here.</p>
                </div>
            ) : (

                <div className="my-reports-grid">

                    {items.map(item => (
                        <div
                            className="my-report-item"
                            key={item._id}
                        >

                            <ItemCard item={item} />

                            {item.status === 'Lost' && (
                                <div className="match-section">

                                    <button
                                        className="find-matches-btn"
                                        onClick={() =>
                                            handleFindMatches(item._id)
                                        }
                                        disabled={matchingId === item._id}
                                    >
                                        {matchingId === item._id
                                            ? 'Finding Matches...'
                                            : 'Find Matches'}
                                    </button>

                                    {matchErrors[item._id] && (
                                        <p className="match-error">
                                            {matchErrors[item._id]}
                                        </p>
                                    )}

                                    {matches[item._id] && (
                                        <div className="match-results">

                                            <h4>
                                                Matching Found Items
                                            </h4>

                                            {matches[item._id].length === 0 ? (
                                                <p>
                                                    No matching items found yet.
                                                </p>
                                            ) : (
                                                matches[item._id].map(
                                                    match => (
                                                        <div className="match-result-card" key={match.item._id}>
                                                            <ItemCard item={match.item} />

                                                            <p className="match-score">
                                                                Similarity Score: {match.matchScore}%
                                                            </p>

                                                            {match.finder ? (
                                                                <div className="finder-details">
                                                                    <p>
                                                                        <strong>Found by:</strong> {match.finder.name}
                                                                    </p>

                                                                    <a
                                                                        className="contact-finder-btn"
                                                                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                                                                            match.finder.email
                                                                        )}&su=${encodeURIComponent(
                                                                            'Possible Match Found on FindIt'
                                                                        )}&body=${encodeURIComponent(
                                                                            `Hello ${match.finder.name},

I believe the item you reported on FindIt might be my lost item.

Could you please confirm some identifying details and let me know how we can arrange its return?

Thank you!`
                                                                        )}`}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                    >
                                                                        <i className="bi bi-envelope"></i>
                                                                        Contact Finder
                                                                    </a>
                                                                </div>
                                                            ) : (
                                                                <p className="match-error">
                                                                    Finder contact details are unavailable.
                                                                </p>
                                                            )}
                                                        </div>
                                                    )
                                                )
                                            )}

                                        </div>
                                    )}

                                </div>
                            )}
                            {item.status === 'Lost' && (
    <button
        className="resolve-report-btn"
        onClick={() => handleResolve(item._id)}
        disabled={resolvingId === item._id}
    >
        {resolvingId === item._id
            ? 'Updating...'
            : 'Mark as Resolved'}
    </button>
)}

                            <button
                                className="delete-report-btn"
                                onClick={() =>
                                    handleDelete(item._id)
                                }
                                disabled={deletingId === item._id}
                            >
                                {deletingId === item._id
                                    ? 'Deleting...'
                                    : 'Delete Report'}
                            </button>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default MyReports;
