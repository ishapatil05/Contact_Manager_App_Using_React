import React, { use, useState } from "react";
import ContactCard from "./ContactCard";

function ContactList({ contacts, onDeleteContact, onToggleFavorite }) {
  const [search, setSearch] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);

  // Function 1: Filter contacts by search text
  const filteredBySearch = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(search.toLowerCase()) ||
      contact.email.toLowerCase().includes(search.toLowerCase()),
  );

  // Function 2: Filter contacts by favorite
  const filteredByFavorites = (contactList) => {
    return contactList.filter((contact) => contact.favorite);
  };

  //first apply search filter
  let filteredContacts = filteredBySearch;

  // Then apply favorite filter if button is ON
  if (showFavorites) {
    filteredContacts = filteredByFavorites(filteredContacts);
  }

  if (contacts.length === 0) {
    return <h2>No contacts yet</h2>;
  }

  return (
    <div>
      <h2>Contact List</h2>
      <input
        type="text"
        placeholder="Search by name or email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="contactList_input"
      />{" "}
      <button onClick={() => setShowFavorites(!showFavorites)}>
        {showFavorites ? "Show all contacts" : "Show Favorites"}
      </button>
      {filteredContacts.length === 0 ? (
        <p>No contact found</p>
      ) : (
        filteredContacts.map((contact) => (
          <ContactCard
            key={contact.id}
            contact={contact}
            onDeleteContact={onDeleteContact}
            onToggleFavorite={onToggleFavorite}
          />
        ))
      )}
    </div>
  );
}

export default ContactList;
