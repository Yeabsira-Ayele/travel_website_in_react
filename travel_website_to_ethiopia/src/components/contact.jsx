import React, { useState } from "react";

function Contact({ closeContact }) {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  };

  return (
    <div className="contact-overlay" onClick={closeContact}>
      <div
        className="contact-main-container"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="contact-header-container">
          <button
            type="button"
            className="close-contact"
            onClick={closeContact}
          >
            ✕
          </button>

          <h4>Plan Your Journey</h4>
          <p>Tell us about your dream Ethiopian adventure</p>
        </div>

        <div className="contact-form-container-at">
          <form className="contact-form-container">
            <div className="pair-f">
              <div className="contact-form-container-each">
                <label>Full Name:</label>
                <br />
                <input required type="text" placeholder="John Doe" />
              </div>

              <div className="contact-form-container-each">
                <label>Email Address:</label>
                <br />
                <input required type="email" placeholder="john@example.com" />
              </div>
            </div>

            <div className="pair-f">
              <div className="contact-form-container-each">
                <label>Phone Number:</label>
                <br />
                <input required type="text" placeholder="+1 (555) 000-0000" />
              </div>

              <div className="contact-form-container-each">
                <label>Preferred Travel Dates:</label>
                <br />
                <input type="text" placeholder="e.g., March 2026" />
              </div>
            </div>
          </form>

          <form className="contact-form-container-checkbox">
            <p>What interests you? (Select all that apply)</p>

            <div className="pair">
              <div className="pair-each">
                <input type="checkbox" />
                <label>Cultural Heritage Sites</label>
              </div>

              <div className="pair-each">
                <input type="checkbox" />
                <label>Natural Wonders & Wildlife</label>
              </div>
            </div>

            <div className="pair">
              <div className="pair-each">
                <input type="checkbox" />
                <label>Trekking & Adventure</label>
              </div>

              <div className="pair-each">
                <input type="checkbox" />
                <label>Photography Tours</label>
              </div>
            </div>

            <div className="pair">
              <div className="pair-each">
                <input type="checkbox" />
                <label>Religious Sites</label>
              </div>

              <div className="pair-each">
                <input type="checkbox" />
                <label>Custom Itinerary</label>
              </div>
            </div>
          </form>

          <form className="contact-form-container-textarea">
            <label>Additional Information</label>
            <br />
            <textarea
              placeholder="Tell us about your travel preferences, group size, budget range, or any special requirements..."
              rows={5}
            ></textarea>
          </form>

          <div className="contact-btn">
            <button
              type="button"
              className="btn1"
              onClick={handleSend}
              disabled={loading || sent}
            >
              {loading ? "Sending..." : sent ? "Sent ✔" : "Send Inquiry"}
            </button>

            <button
              type="button"
              className="btn2"
              onClick={closeContact}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
