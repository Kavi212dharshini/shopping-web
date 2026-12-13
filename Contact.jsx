
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ""
    }));

    setSuccess(false);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSuccess(true);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    }
  };

  return (
    <section className="contact-form-section section" id="contact">

      <div className="contact-form-heading">
        <span>LET'S CONNECT</span>

        <h2>
          Have a project in <span>mind?</span>
        </h2>

        <p>
          Let's discuss your ideas and create something amazing together.
        </p>
      </div>

      <div className="contact-form-container">

        <div className="contact-form-info">
          <span className="contact-small-title">
            GET IN TOUCH
          </span>

          <h3>
            Let's build something
            <span> extraordinary.</span>
          </h3>

          <p>
            Have a question or a project idea?
            Fill out the form and share your thoughts with us.
          </p>

          <div className="contact-info-item">
            <span>✉</span>
            <div>
              <small>EMAIL</small>
              <p>hello@nexora.com</p>
            </div>
          </div>

          <div className="contact-info-item">
            <span>↗</span>
            <div>
              <small>AVAILABLE FOR</small>
              <p>Creative projects & collaborations</p>
            </div>
          </div>
        </div>

        <form
          className="nexora-contact-form"
          onSubmit={handleSubmit}
          noValidate
        >

          <div className="form-field">
            <label htmlFor="contact-name">Your Name</label>

            <input
              type="text"
              id="contact-name"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />

            {errors.name && (
              <span className="form-error">{errors.name}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-email">Email Address</label>

            <input
              type="email"
              id="contact-email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />

            {errors.email && (
              <span className="form-error">{errors.email}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-subject">Subject</label>

            <input
              type="text"
              id="contact-subject"
              name="subject"
              placeholder="Project subject"
              value={formData.subject}
              onChange={handleChange}
            />

            {errors.subject && (
              <span className="form-error">{errors.subject}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">Your Message</label>

            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell us about your project..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
            />

            {errors.message && (
              <span className="form-error">{errors.message}</span>
            )}
          </div>

          <button type="submit" className="contact-submit-btn">
            Send Message <span>↗</span>
          </button>

          {success && (
            <p className="form-success" role="status">
              ✓ Your form passed validation successfully!
            </p>
          )}

        </form>
      </div>

    </section>
  );
}

export default Contact;
