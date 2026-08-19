import { Send } from "lucide-react";
import { useState } from "react";
import { createEnquiry } from "../services/api.js";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  serviceType: "function-lawn",
  date: "",
  quantity: "",
  budget: "",
  message: ""
};

function EnquiryForm() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("");
    setIsLoading(true);

    try {
      await createEnquiry(formData);
      setStatus("success");
      setFormData(initialForm);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Full Name
          <input name="name" value={formData.name} onChange={handleChange} required />
        </label>

        <label>
          Phone Number
          <input name="phone" value={formData.phone} onChange={handleChange} required />
        </label>

        <label>
          Email
          <input name="email" type="email" value={formData.email} onChange={handleChange} />
        </label>

        <label>
          Requirement
          <select name="serviceType" value={formData.serviceType} onChange={handleChange}>
            <option value="function-lawn">Function Lawn</option>
            <option value="hotel">Hotel Room</option>
            <option value="brick-supply">Brick Supply</option>
          </select>
        </label>

        <label>
          Date
          <input name="date" type="date" value={formData.date} onChange={handleChange} />
        </label>

        <label>
          Quantity / Guests / Rooms
          <input
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="Example: 300 guests, 4 rooms, 5000 bricks"
          />
        </label>

        <label>
          Budget
          <input
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            placeholder="Example: Rs. 50,000"
          />
        </label>
      </div>

      <label>
        Message
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="4"
          placeholder="Tell us about your requirement"
        />
      </label>

      <button className="primary-button" type="submit" disabled={isLoading}>
        <Send size={18} />
        <span>{isLoading ? "Sending..." : "Submit Enquiry"}</span>
      </button>

      {status === "success" && <p className="success-message">Enquiry submitted successfully.</p>}
      {status && status !== "success" && <p className="error-message">{status}</p>}
    </form>
  );
}

export default EnquiryForm;
