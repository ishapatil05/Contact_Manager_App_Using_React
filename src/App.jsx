import "./App.css";
import React from "react";
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import ContactList from "./Pages/ContactList";
import ContactForm from "./Pages/ContactForm";
import ContactDetail from "./Pages/ContactDetail";
import Navbar from "./Pages/Navbar";
import ContactCard from "./Pages/ContactCard";

function App() {
  const [contacts, setContacts] = useState([
    {
      id: 1,
      name: "Aarav Shah",
      email: "aarav@mail.com",
      phone: "9876543210",
      city: "Pune",
      favorite: true,
    },
    {
      id: 2,
      name: "Priya Sharma",
      email: "priya@mail.com",
      phone: "9876543211",
      city: "Mumbai",
      favorite: false,
    },
    {
      id: 3,
      name: "Rahul Patel",
      email: "rahul@mail.com",
      phone: "9876543212",
      city: "Delhi",
      favorite: false,
    },
    {
      id: 4,
      name: "Neha Verma",
      email: "neha@mail.com",
      phone: "9876543213",
      city: "Bangalore",
      favorite: false,
    },
  ]);

  const addContact = (newContact) => {
    setContacts((previousContacts) => [...previousContacts, newContact]);
  };

  const updateContact = (updatedcontact) => {
    setContacts((previousContacts) =>
      previousContacts.map((contact) =>
        contact.id === updatedcontact.id ? updatedcontact : contact,
      ),
    );
  };

  const deleteContact = (id) => {
    setContacts((previousContacts) =>
      previousContacts.filter((contact) => contact.id !== id),
    );
  };

  const toggleFavorite = (id) => {
    setContacts((previousContacts) =>
      previousContacts.map((contact) =>
        contact.id === id
          ? { ...contact, favorite: !contact.favorite }
          : contact,
      ),
    );
  };

  return (
    <div>
      <Navbar />
      <Routes>
        <Route
          path="/home"
          element={
            <ContactList
              contacts={contacts}
              onDeleteContact={deleteContact}
              onToggleFavorite={toggleFavorite}
            />
          }
        ></Route>
        <Route
          path="/"
          element={
            <ContactList
              contacts={contacts}
              onDeleteContact={deleteContact}
              onToggleFavorite={toggleFavorite}
            />
          }
        ></Route>
        <Route
          path="/add"
          element={
            <ContactForm
              contacts={contacts}
              onAddContact={addContact}
              onUpdateContact={updateContact}
            />
          }
        ></Route>
        <Route
          path="/contact/:id"
          element={<ContactDetail contacts={contacts} />}
        ></Route>
        <Route
          path="/contact/:id/edit"
          element={
            <ContactForm
              contacts={contacts}
              onAddContact={addContact}
              onUpdateContact={updateContact}
            />
          }
        ></Route>
      </Routes>
    </div>
  );
}

export default App;
