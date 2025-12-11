import React from "react";
import "../Design/Blogs.css";

import blog1 from "../assets/Blog.png";
import blog2 from "../assets/Blog2.png";
import blog3 from "../assets/Blog3.png";
import blog4 from "../assets/Blog4.png";

function LatestBlogs() {
  const blogs = [
    {
      img: blog1,
      category: "Beauty / Skin Care",
      date: "August 22, 2023",
      title: "Working together, to create something unique",
    },
    {
      img: blog2,
      category: "Makeup Trends",
      date: "September 10, 2023",
      title: "Top Makeup Trends Taking Over This Season",
    },
    {
      img: blog3,
      category: "Lifestyle",
      date: "October 05, 2023",
      title: "How to Build a Confident Daily Routine",
    },
    {
      img: blog4,
      category: "Beauty Tips",
      date: "November 12, 2023",
      title: "Best Tips for a Long-Lasting Makeup Look",
    },
  ];

  return (
    <section className="blogs-section">
      <h2 className="blogs-title">Latest News & Blogs</h2>

      <div className="blogs-grid">
        {blogs.map((blog, index) => (
          <div className="blog-card" key={index}>
            <img src={blog.img} alt={blog.title} />

            <div className="blog-info">
              <p className="blog-meta">
                <span>{blog.category}</span> — {blog.date}
              </p>

              <h3 className="blog-heading">{blog.title}</h3>

              <a href="/blog" className="blog-link">
                View Detailed →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default LatestBlogs;
