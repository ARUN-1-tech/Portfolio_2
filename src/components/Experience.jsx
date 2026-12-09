import React from 'react';
import { Briefcase, Sparkles, Trophy, GraduationCap, BookOpen } from 'lucide-react';

export default function Experience() {
  const milestones = [
    {
      date: 'May 2026',
      title: 'Full Stack Developer Intern',
      subtitle: 'EliteCrows InfoTech, Gobichettipalayam',
      summary: 'Built responsive web interfaces and connected RESTful backend endpoints.',
      icon: <Briefcase size={16} />,
    },
    {
      date: 'Present',
      title: 'Full-Stack & AI Builder',
      subtitle: 'Self-Directed Engineering',
      summary: 'Architecting Django, Spring Boot & React apps powered by AI & Computer Vision.',
      icon: <Sparkles size={16} />,
    },
    {
      date: '2025 — 2026',
      title: 'Hackathon Winner',
      subtitle: 'BIT (1st Prize) & Attendance Hackathon (3rd)',
      summary: 'Shipped & deployed production-ready prototypes on Vercel and Render.',
      icon: <Trophy size={16} />,
    },
    {
      date: '2024 — 2028',
      title: 'B.E. Computer Science & Eng.',
      subtitle: 'Dr. NGP Institute of Technology • CGPA 8.4',
      summary: 'Core focus on algorithms, backend systems, and full-stack software design.',
      icon: <GraduationCap size={16} />,
    },
    {
      date: '2022 — 2024',
      title: 'Higher Secondary (90%)',
      subtitle: 'BAVN Higher Secondary School, Sathy',
      summary: 'Strong analytical foundation in mathematics and computer science.',
      icon: <BookOpen size={16} />,
    },
    {
      date: '2012 — 2022',
      title: 'Secondary Schooling (91%)',
      subtitle: 'Best Matriculation School, Kallippatti',
      summary: 'Built core problem-solving skills and early interest in technology.',
      icon: <BookOpen size={16} />,
    },
  ];

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="experience" className="section container">
      <div className="section-header reveal">
        <h2>Journey &amp; Milestones</h2>
        <p>A minimal zigzag timeline of my experience, wins, and education</p>
      </div>

      <div className="zigzag-timeline">
        <div className="zigzag-spine" aria-hidden="true" />
        {milestones.map((milestone, idx) => {
          const isLeft = idx % 2 === 0;
          return (
            <div
              key={idx}
              className={`zigzag-item ${isLeft ? 'zigzag-left' : 'zigzag-right'} reveal ${
                isLeft ? 'reveal-left' : 'reveal-right'
              }`}
            >
              <div className="zigzag-node" aria-hidden="true">
                {milestone.icon}
              </div>
              <div className="zigzag-connector" aria-hidden="true" />
              <div className="glass-card zigzag-card" onMouseMove={handleMouseMove}>
                <span className="zigzag-date">{milestone.date}</span>
                <h3 className="zigzag-title">{milestone.title}</h3>
                <p className="zigzag-subtitle">{milestone.subtitle}</p>
                <p className="zigzag-summary">{milestone.summary}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
