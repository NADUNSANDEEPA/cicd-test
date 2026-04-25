import { useState, useEffect } from "react";
import axios from "axios";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import "./App.css";

export default function App() {
  const [feedbacks, setFeedbacks] = useState([]);

  const fetchFeedbacks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/feedback");
      setFeedbacks(res.data);
    } catch (error) {
      console.error("Error fetching feedbacks:", error);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  return (
    <div className="app-container">
      <h1 className="title">Customer Feedback System</h1>

      <div className="content">
        <div className="form-section">
          <FeedbackForm onSubmit={fetchFeedbacks} />
        </div>

        <div className="list-section">
          <FeedbackList
            feedbacks={feedbacks}
            onDelete={fetchFeedbacks}
          />
        </div>
      </div>
    </div>
  );
}