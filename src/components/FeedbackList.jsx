import axios from "axios";
import "./FeedbackList.css";

export default function FeedbackList({ feedbacks, onDelete }) {
    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/feedback/${id}`);
            onDelete();
        } catch (error) {
            console.error("Delete failed:", error);
        }
    };

    return (
        <div className="feedback-list">
            {feedbacks.length === 0 ? (
                <p className="empty">No feedback available</p>
            ) : (
                feedbacks.map((fb) => (
                    <div className="feedback-card" key={fb._id}>
                        <div className="feedback-header">
                            <strong>{fb.name}</strong>
                            <span className="rating">⭐ {fb.rating}</span>
                        </div>

                        <p className="message">{fb.message}</p>

                        <button
                            className="delete-btn"
                            onClick={() => handleDelete(fb._id)}
                        >
                            Delete
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}