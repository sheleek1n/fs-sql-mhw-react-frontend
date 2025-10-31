import React from "react";
import "./style.css";
import mhw404 from "../assets/mhw.jpeg";

function ErrorPage() {
  return (
    <div className="error-container">
      <img src={mhw404} alt="Monster Hunter 404" className="error-image" />
      <p className="error-text">Quest Failed. Return to Base Camp.</p>
    </div>
  );
}

export default ErrorPage;
