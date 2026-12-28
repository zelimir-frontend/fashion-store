import React from 'react';
import '../css/AboutUs.css';

const TEAM_MEMBERS = [
  { name: 'Elena Markovic', role: 'Creative Director', initials: 'EM', color: '#4f46e5' },
  { name: 'Nikola Jovanovic', role: 'Head of Merchandising', initials: 'NJ', color: '#0ea5e9' },
  { name: 'Milica Petrovic', role: 'Customer Experience Lead', initials: 'MP', color: '#10b981' }
];

const Team = () => {
  return (
    <section className="team-section">
      <h2>Meet Our Team</h2>
      <div className="team-grid">
        {TEAM_MEMBERS.map((member) => (
          <div key={member.name} className="team-card">
            <div
              style={{
                width: '110px',
                height: '110px',
                borderRadius: '50%',
                backgroundColor: member.color,
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                fontWeight: 'bold',
                margin: '0 auto 12px'
              }}
            >
              {member.initials}
            </div>
            <h4>{member.name}</h4>
            <p>{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;