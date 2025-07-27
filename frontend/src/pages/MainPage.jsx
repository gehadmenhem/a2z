import React, { useEffect } from "react";
import "../App.css";
import MiddleSection from "../components/MiddleSection/MiddleSection";
import Card from "../components/card/Card";
import ReviewCarousel from "../components/reviews/ReviewCarousel";
import Footer from "../components/footer/Footer";
const sampleReviews = [
  {
    name: "Alice",
    rating: 5,
    comment: "Great service! Highly recommend.",
    date: "2025-06-01",
  },
  {
    name: "Bob",
    rating: 4,
    comment: "Good experience overall.",
    date: "2025-05-15",
  },
  {
    name: "Charlie",
    rating: 3,
    comment: "Average, but okay.",
    date: "2025-05-10",
  },
];
export default function Home() {
     useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <MiddleSection />
      <Card />
      <ReviewCarousel reviews={sampleReviews}/>
      <Footer />
    </>
  );
}
