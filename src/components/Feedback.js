import React from "react";
import "../Design/Feedback.css";
import feedbackImg from "../assets/feedback.jpg";
export default function Feedback() {
  return (
    <section className="feedback-section">
      <h2>Client Feedback</h2>

      <div className="feedback-card">
        <img src={feedbackImg} alt="Client" className="feedback-img" />

        <div className="feedback-content">
          <h3>Review from Cayo Coco, Cuba</h3>

          <p className="feedback-text">
            Lorem Ipsum is simply dummy text of the printing and type setting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>

          <p className="feedback-author">Dr. Nishriya</p>
          <p className="feedback-role">Beautist</p>
        </div>
      </div>
    </section>
  );
}
