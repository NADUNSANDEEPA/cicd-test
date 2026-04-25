import { useState } from "react";
import axios from "axios";
import "./FeedbackForm.css";

export default function FeedbackForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    rating: 5,
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/feedback", form);

      setForm({
        name: "",
        email: "",
        message: "",
        rating: 5,
      });

      onSubmit();
    } catch (error) {
      console.error("Error submitting feedback:", error);
    }
  };

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <h2>Feedback Form</h2>

      <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
        required
      />

      <input
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
        required
      />

      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        placeholder="Your feedback"
        required
      />

      <select
        name="rating"
        value={form.rating}
        onChange={handleChange}
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <option key={n} value={n}>
            {n} Star{n > 1 ? "s" : ""}
          </option>
        ))}
      </select>

      <button type="submit">Submit Feedback</button>
    </form>
  );
}