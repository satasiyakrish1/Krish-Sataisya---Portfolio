import React from 'react';
import PageHero from '../components/PageHero';
import './InfoPage.css';

const EXPERIENCES = [
  {
    role: 'Jr. UI/UX - Product Designer & Engineer',
    company: 'Wan Buffer Company',
    website: 'https://wanbuffer.com/',
    type: 'Full-Time',
    location: 'On-Site',
    period: 'Dec 2026 – Present',
    description: 'Designing user-centric interfaces and engineering responsive frontend experiences on-site at Wan Buffer.',
    stack: ['UI/UX', 'Figma', 'React', 'Frontend'],
    achievements: [
      'Designing intuitive UI/UX workflows and interactive prototypes',
      'Engineering responsive, production-ready frontend components',
    ],
    logo: '/assets/logos/WanBuffer.png',
  },
  {
    role: 'Tech Event Coordinator',
    company: 'Laracon India',
    type: 'Internship',
    location: 'On-Site',
    period: 'Jan 2026 – Jan 2026',
    description: 'Led event operations and technical execution for Laracon, managing on-ground coordination, volunteer teams, and smooth event flow. Contributed to social media handling, graphic design, and development support to ensure seamless digital and offline experiences.',
    stack: ['Event Management', 'Social Media', 'Graphic Design', 'Dev Support'],
    achievements: [
      'Managed on-ground coordination and volunteer teams for full event flow',
      'Handled social media publishing and live event digital coverage',
      'Provided graphic design and development support for event assets',
    ],
    logo: '/assets/logos/Laracon.png',
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'Kaizenith Technologies',
    type: 'Internship',
    location: 'Remote',
    period: 'Sep 2025 – Dec 2025',
    description: 'Worked on full-stack development projects, implementing CI/CD pipelines and managing workflows via GitHub to streamline deployment and collaboration.',
    stack: ['React', 'Node.js', 'GitHub', 'CI/CD', 'MongoDB'],
    achievements: [
      'Implemented CI/CD pipelines to automate deployment workflows',
      'Managed GitHub-based collaboration across cross-functional dev teams',
      'Built and shipped full-stack features for production-level applications',
    ],
    logo: '/assets/logos/Kaizenith.png',
  },
  {
    role: 'Graphic Designer Intern',
    company: 'Ridhivam™',
    type: 'Internship',
    location: 'Remote',
    period: 'July 2025 – Sep 2025',
    description: 'Designed elegant and eye-catching posters and banners for Ridhivam Jewellery as part of an internship, contributing to enhanced brand appeal and promotional outreach.',
    stack: ['Photoshop', 'Illustrator', 'Canva', 'Brand Design'],
    achievements: [
      'Designed premium posters and banners for jewellery brand campaigns',
      'Elevated brand visual identity through cohesive design language',
      'Delivered print-ready and digital assets for promotional outreach',
    ],
    logo: '/assets/logos/ridhivam 1.png',
  },
  {
    role: 'Jr. Graphic Designer',
    company: 'WCOOPEF',
    type: 'Part-Time',
    location: 'Remote',
    period: 'Jan 2025 – July 2025',
    description: 'Developed engaging visuals and promotional materials to elevate WCOOPEF\'s event branding and outreach.',
    stack: ['Figma', 'Photoshop', 'Event Branding', 'Social Media'],
    achievements: [
      'Created event branding visuals and promotional graphics',
      'Designed social media assets aligned with brand outreach strategy',
      'Delivered high-impact visual content for event campaigns',
    ],
    logo: '/assets/logos/Wcoopef 1.png',
  },
];

export default function Experience() {
  return (
    <div className="ip-root">
      <div className="ip-bg-accent" />
      <PageHero
        eyebrow="Professional Experience"
        title="Experience"
        description="Hands-on experience across startups, tech firms, and live events — building production systems, designing brand assets, and coordinating technical operations."
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2400&auto=format&fit=crop"
        alt="Experience"
      />

      <div className="container ip-wrap" style={{ paddingTop: 0 }}>
        {/* Experience Cards */}
        <section className="ip-section">
          <div className="exp-section-header">
            <span className="exp-section-header__label font-mono">Work History</span>
            <span className="exp-section-header__count font-mono">{EXPERIENCES.length} Roles</span>
          </div>
          <div className="exp-list">
            {EXPERIENCES.map((exp, idx) => (
              <div key={idx} className="exp-card">
                <div className="exp-card__left">
                  <div className="exp-card__logo" style={{ overflow: 'hidden', padding: exp.logo ? '8px' : '0' }}>
                    {exp.logo ? (
                      <img src={exp.logo} alt={exp.company} style={{ width: '100%', height: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }} />
                    ) : (
                      <span className="exp-card__logo-letter font-display">
                        {exp.company.charAt(0)}
                      </span>
                    )}
                  </div>

                  <div className="exp-card__meta">
                    <span className="exp-card__type font-mono">{exp.type}</span>
                    <span className="exp-card__period font-mono">{exp.period}</span>
                    <span className="exp-card__loc font-mono">{exp.location}</span>
                  </div>
                </div>

                <div className="exp-card__right">
                  <div className="exp-card__header">
                    <h2 className="exp-card__role font-display">{exp.role}</h2>
                    {exp.website ? (
                      <a
                        href={exp.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="exp-card__company font-display hover:underline"
                      >
                        @{exp.company}
                      </a>
                    ) : (
                      <span className="exp-card__company font-display">@{exp.company}</span>
                    )}
                  </div>
                  <p className="exp-card__desc">{exp.description}</p>
                  <ul className="exp-achievements">
                    {exp.achievements.map((a, i) => (
                      <li key={i} className="exp-achievement font-body">
                        <span className="exp-achievement__dot" />
                        {a}
                      </li>
                    ))}
                  </ul>
                  <div className="exp-card__stack">
                    {exp.stack.map(s => (
                      <span key={s} className="edu-tag font-mono">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
