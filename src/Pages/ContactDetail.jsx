import React from "react";
import { useNavigate, useParams } from "react-router-dom";

function ContactDetail({ contacts }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const contact = contacts.find((contact) => contact.id === Number(id));

  if (!contact) {
    return (
      <div>
        <h2>Contact Not Found</h2>
        <button onClick={() => navigate("/home")}>Back to home</button>
      </div>
    );
  }
  //find will find the one contact from contacts array then we map it with condition if id=2 then print all detail of contact 2 and used Number bcz in url its give always strignvalue so it conver tit foirst into NUmber then 2===2 is true
  return (
    <div>
      <h1>Contact Details {id}</h1>
      {/* <p>ID:{id}</p> */}
      <p>{contact.name}</p>
      <p>Email:{contact.email}</p>
      <p>Phone:{contact.phone}</p>
      <p>City:{contact.city}</p>

      <button onClick={() => navigate("/")}>Back</button>
    </div>
  );
}

export default ContactDetail;
