import React from 'react';

const testimonialsData = [
  {
    id: 1,
    quote: "This platform helped our teachers save hours every week.",
    author: "Principal, XYZ School",
    initial: "P"
  },
  {
    id: 2,
    quote: "Students are more engaged than ever before.",
    author: "Head of Science, ABC Academy",
    initial: "H"
  },
  {
    id: 3,
    quote: "AI adoption became simple and structured for our school.",
    author: "Director, Innovate High",
    initial: "D"
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="testimonials-title">What Schools Are Saying</h2>
        <div className="testimonials-grid">
          {testimonialsData.map((t) => (
            <div key={t.id} className="testimonial-card">
              <p className="testimonial-quote">"{t.quote}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.initial}</div>
                <span className="testimonial-name">{t.author}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
