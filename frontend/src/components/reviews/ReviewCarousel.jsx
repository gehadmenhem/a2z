import React, { useState } from "react";
import "./reviews.css"
function ReviewCarousel({ reviews }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!reviews || reviews.length === 0) {
    return <p>No reviews yet.</p>;
  }

  const { name, rating, comment, date } = reviews[currentIndex];

  const stars = "⭐".repeat(rating) + "☆".repeat(5 - rating);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="review-carousel">
      <h3>Customer Reviews</h3>
      <div className="review-card">
        <h4>{name}</h4>
        <p className="review-rating">{stars}</p>
        <p className="review-comment">"{comment}"</p>
        {date && <small className="review-date">{date}</small>}
      </div>

      <div className="review-controls">
        <button onClick={prevReview}>Previous</button>
        <span>
          {currentIndex + 1} / {reviews.length}
        </span>
        <button onClick={nextReview}>Next</button>
      </div>
    </div>
  );
}

export default ReviewCarousel;
