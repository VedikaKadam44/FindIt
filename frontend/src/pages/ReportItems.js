import React, { useState } from 'react';
import { createItem } from '../services/api';
import { uploadImage } from '../services/cloudinary';

function ReportItem() {

    const [formData, setFormData] = useState({
        name: "",
        status: "Lost",
        category: "",
        location: "",
        date: "",
        description: ""
    });

    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        setLoading(true);

        let imageUrl = "";

        // Upload image to Cloudinary if selected
        if (image) {
            imageUrl = await uploadImage(image);
        }

        // Save item details and image URL in MongoDB
        const response = await createItem({
            ...formData,
            image: imageUrl
        });

        alert("Item reported successfully!");

        setFormData({
            name: "",
            status: "Lost",
            category: "",
            location: "",
            date: "",
            description: ""
        });

        setImage(null);
        setImagePreview("");

    } catch (error) {
        console.error("Error submitting item:", error);
        alert(
            error.response?.data?.message ||
            error.message ||
            "Something went wrong."
        );
    } finally {
        setLoading(false);
    }
};

    const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
        alert("Please select a valid image.");
        return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
        alert("Image size should be less than 5 MB.");
        return;
    }

    setImage(selectedFile);
    setImagePreview(URL.createObjectURL(selectedFile));
};

    return (
        <div className="container my-5">

            <div className="row justify-content-center">

                <div className="col-lg-7 col-md-9">

                    <div className="card shadow-sm p-4">

                        <h2 className="text-center mb-2">
                            Report an Item
                        </h2>

                        <p className="text-center text-muted mb-4">
                            Help someone find their belongings.
                        </p>

                        {message && (
                            <div className="alert alert-success">
                                {message}
                            </div>
                        )}

                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            <label className="form-label">
                                Item Status
                            </label>

                            <select
                                className="form-select mb-3"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="Lost">
                                    I Lost an Item
                                </option>

                                <option value="Found">
                                    I Found an Item
                                </option>
                            </select>

                            <label className="form-label">
                                Item Name
                            </label>

                            <input
                                type="text"
                                className="form-control mb-3"
                                name="name"
                                placeholder="Enter item name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                            <label className="form-label">
                                Category
                            </label>

                            <select
                                className="form-select mb-3"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="">
                                    Select Category
                                </option>
                                <option value="Electronics">
                                    Electronics
                                </option>
                                <option value="Accessories">
                                    Accessories
                                </option>
                                <option value="Documents">
                                    Documents
                                </option>
                                <option value="Clothing">
                                    Clothing
                                </option>
                                <option value="Others">
                                    Others
                                </option>
                            </select>

                            <label className="form-label">
                                Location
                            </label>

                            <input
                                type="text"
                                className="form-control mb-3"
                                name="location"
                                placeholder="Where was it lost or found?"
                                value={formData.location}
                                onChange={handleChange}
                                required
                            />

                            <label className="form-label">
                                Date
                            </label>

                            <input
                                type="date"
                                className="form-control mb-3"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                required
                            />

                            <label className="form-label">
                                Description
                            </label>

                            <textarea
                                className="form-control mb-3"
                                name="description"
                                rows="4"
                                placeholder="Describe the item and its identifying features..."
                                value={formData.description}
                                onChange={handleChange}
                                required
                            />

                            <div className="mb-3">
    <label className="form-label">
        Upload Item Image
    </label>

    <input
        type="file"
        className="form-control"
        accept="image/*"
        onChange={handleImageChange}
    />

    {imagePreview && (
        <div className="mt-3">
            <img
                src={imagePreview}
                alt="Selected item"
                style={{
                    width: "200px",
                    height: "150px",
                    objectFit: "cover",
                    borderRadius: "10px"
                }}
            />
        </div>
    )}
</div>

                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                                disabled={loading}
                            >
                                {loading
                                    ? "Submitting..."
                                    : "Submit Report"}
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ReportItem;