import React from 'react';

const Employee = ({ name, role, description, image }) => {
  return (
    <div className="employee-card">
      <img src={image} alt={name} onError={(e) => { e.target.src = "../images/placeholder.png"; }} />
      <h3>{name}</h3>
      <p className="employee-role">{role}</p>
      <p className="employee-desc">{description}</p>
      <button className="contact-btn">Contact</button>
    </div>
  );
};

export default Employee;