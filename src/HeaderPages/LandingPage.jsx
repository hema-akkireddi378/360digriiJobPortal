
import React, { useState } from 'react';

const App = () => {
  const [selectedYear, setSelectedYear] = useState(2025);

  const years = Array.from({ length: 11 }, (_, i) => 2015 + i);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const contactList = [
    {
      name: 'Ravi Kumar',
      role: 'Admin - Hyderabad',
      phone: '+91 98765 43210',
      email: 'ravi@institute.com',
      image: 'https://via.placeholder.com/100'
    },
    {
      name: 'Sneha Reddy',
      role: 'Admin - Bangalore',
      phone: '+91 91234 56789',
      email: 'sneha@institute.com',
      image: 'https://via.placeholder.com/100'
    },
    {
      name: 'Amit Verma',
      role: 'Admin - Chennai',
      phone: '+91 99887 76655',
      email: 'amit@institute.com',
      image: 'https://via.placeholder.com/100'
    }
  ];

  return (
    <div className="app">
      <header className="header">
        <div className="logo-container">
          <img
            src="https://360digrii.com/public/assets/img/logo.png"
            alt="Institute Logo"
            className="logo"
          />
        </div>
        <h1>Institute Achievements</h1>
      </header>

      <section className="year-selector">
        <h2>Select Year</h2>
        <div className="buttons">
          {years.map((year) => (
            <button
              key={year}
              className={`year-btn ${selectedYear === year ? 'active' : ''}`}
              onClick={() => setSelectedYear(year)}
            >
              {year}
            </button>
          ))}
        </div>
      </section>

      <section className="grid-gallery">
        {months.map((month, index) => (
          <div className="grid-item" key={index}>
            <img
              src={`https://via.placeholder.com/150?text=${month}`}
              alt={`${month} ${selectedYear}`}
              className="month-image"
            />
            <h4>{month}</h4>
            <p>Success highlight for {month}, {selectedYear}</p>
          </div>
        ))}
      </section>

      <footer className="contact-footer">
        <h2>Contact Our Team</h2>
        <div className="contact-grid">
          {contactList.map((person, idx) => (
            <div className="contact-card" key={idx}>
              <img src={person.image} alt={person.name} className="contact-img" />
              <h3>{person.name}</h3>
              <p className="contact-role">{person.role}</p>
              <p><strong>Phone:</strong> {person.phone}</p>
              <p><strong>Email:</strong> {person.email}</p>
            </div>
          ))}
        </div>

        <div className="social-media">
          <h3>Follow Us</h3>
          <div className="icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <img src="https://cdn-icons-png.flaticon.com/512/124/124010.png" alt="Facebook" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" alt="Twitter" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
