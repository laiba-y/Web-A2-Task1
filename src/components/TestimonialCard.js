function TestimonialCard({ testimonial }) {
  return (
    <div className="testimonial-card">
      <img 
        src={testimonial.image} 
        alt={testimonial.name}
        className="testimonial-image"
      />
      <p className="testimonial-quote">"{testimonial.quote}"</p>
      <h4 className="testimonial-author">- {testimonial.name}</h4>
    </div>
  );
}

export default TestimonialCard;