import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted!");
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Contact Us</h2>

      <form onSubmit={handleSubmit} className="text-center">
        <div className="mb-3">
          <input
            className="form-control"
            name="name"
            placeholder="Name"
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <input
            className="form-control"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />
        </div>

        <button className="btn btn-success" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}

export default Contact;
