import React from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ContactForm({ onAddContact, contacts, onUpdateContact }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const editMode = Boolean(id);

  const exisitingContact = editMode
    ? contacts.find((contact) => contact.id === Number(id))
    : null;

  const [formData, setFormData] = useState({
    name: exisitingContact ? exisitingContact.name : "",
    email: exisitingContact ? exisitingContact.email : "",
    phone: exisitingContact ? exisitingContact.phone : "",
    city: exisitingContact ? exisitingContact.city : "",
  });

  const [error, setError] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    //empty object for storing error
    const newError = {};

    //name validation
    if (!formData.name.trim()) {
      newError.name = "Name is required";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    //email validation
    if (!emailPattern.test(formData.email)) {
      newError.email = "Please enter a valid email";
    }

    //phone number validation

    const phonePattern = /^\d{10}$/;
    if (!phonePattern.test(formData.phone)) {
      newError.phone = "Phone must be exactly 10 digits";
    }

    const cityPattern = /^[A-Za-z ]+$/;

    if (formData.city && !cityPattern.test(formData.city)) {
      newError.city = "City must contain only letters";
    }
    setError(newError);

    if (Object.keys(newError).length > 0) {
      return;
      //here return exit the function if any error is occur ..without running next code
    }

    if (editMode) {
      const updatedContact = {
        id: Number(id),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        city: formData.city,
      };
      onUpdateContact(updatedContact);
      navigate("/home");
      return;
    }

    const newContact = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      city: formData.city,
      favorite: formData.favorite,
    };

    onAddContact(newContact);

    setFormData({
      name: "",
      email: "",
      phone: "",
      city: "",
    });

    // navigate("/");
    navigate("/home");
  };
  return (
    <div>
      <h1>{editMode ? "Edit Contact" : "Add Contact"}</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
          />
          {error.name && <p className="error">{error.name}</p>}
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            required
            type="email"
            name="email"
            id="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
          />
          {error.email && <p className="error">{error.email}</p>}
        </div>
        <div>
          <label htmlFor="phone">Mobile No:</label>
          <input
            type="tel"
            name="phone"
            id="phone"
            placeholder="Enter phone number"
            value={formData.phone}
            onChange={handleChange}
          />
          {error.phone && <p className="error">{error.phone}</p>}
        </div>
        <div>
          <label htmlFor="city">City:</label>
          <input
            type="text"
            name="city"
            id="city"
            placeholder="Enter city"
            value={formData.city}
            onChange={handleChange}
          />
          {error.city && <p className="error">{error.city}</p>}
        </div>
        <div>
          <button type="submit">
            {editMode ? "Save Changes" : "Add Contact"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ContactForm;
