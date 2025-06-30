import React, { useEffect } from "react";
import "../App.css";
import MiddleSection from "../components/MiddleSection/MiddleSection";
import Card from "../components/card/Card";
import Footer from "../components/footer/Footer";
export default function Home() {
     useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <MiddleSection />
      <Card />
      <Footer />
    </>
  );
}
