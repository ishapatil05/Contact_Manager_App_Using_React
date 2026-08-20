import React from "react";
import { Link } from "react-router-dom";

function ContactCard({ contact, onDeleteContact, onToggleFavorite }) {
  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${contact.name}?`,
    );

    if (confirmed) {
      onDeleteContact(contact.id);
      //here you delete contact actually
    }
  };

  const handleFavorite = () => {
    onToggleFavorite(contact.id);
  };

  return (
    <div className="contact-card">
      <h2>
        {contact.name}{" "}
        <button onClick={handleFavorite}>{contact.favorite ? "★" : "☆"}</button>
      </h2>
      <p>Email:{contact.email}</p>
      <p>Phone:{contact.phone}</p>
      <Link to={`/contact/${contact.id}`}>View Details</Link>{" "}
      <Link to={`/contact/${contact.id}/edit`}>Edit</Link>{" "}
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default ContactCard;
