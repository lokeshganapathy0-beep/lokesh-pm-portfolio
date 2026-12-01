import React from 'react';

export const Experience: React.FC = () => {
  const experiences = [
    {
      date: 'MARCH 2026 – PRESENT',
      position: 'Freelance Product Designer',
      company: 'Chennai Freelancers Club',
      responsibilities: [
        'Partner with clients to identify customer pain points, analyse business requirements and translate product challenges into actionable design solutions.',
        'Conduct product discovery and map user journeys to uncover usability gaps and improvement opportunities.',
        'Develop user flows, wireframes and interactive prototypes to validate design decisions.',
        'Collaborate with clients and development teams to clarify requirements, prioritize tasks and align solutions with business objectives.',
      ],
    },
    {
      date: 'APRIL 2025 – MARCH 2026',
      position: 'Senior Graphic Designer',
      company: 'Creykid Toys & Games Pvt. Ltd.',
      responsibilities: [
        'Coordinated product execution from planning through delivery, aligning requirements and priorities with business objectives.',
        'Managed task allocation, monitored task-level KPIs and resolved workflow bottlenecks.',
        'Conducted market research and customer interviews to validate user needs and guide product improvements.',
        'Collaborated with engineering teams on Shopify improvements, payment gateway integration, marketing features and customer loyalty initiatives.',
        'Supported quick-commerce expansion for eight products and contributed to initiatives targeting an estimated 10–15% improvement in customer acquisition and conversion.',
        'Created a product mascot that received a company-issued certificate of appreciation.',
      ],
    },
    {
      date: 'DECEMBER 2024 – APRIL 2025',
      position: 'Graphic Designer — Contract',
      company: 'Indian Maritime University',
      responsibilities: [
        'Owned marketing creative design and digital communication for the Public Relations Department, supporting six university campuses across India.',
        'Collaborated with the Deputy Registrar and university teams on marketing campaigns, website content and social media campaigns.',
        'Managed social media campaigns using Meta Business Suite.',
        'Coordinated design priorities and contributed to branding and promotional materials for a major university inauguration event in Kochi.',
      ],
    },
    {
      date: 'MARCH 2024 – NOVEMBER 2024',
      position: 'Freelance UI/UX & Graphic Designer',
      company: 'Freelancing',
      responsibilities: [
        'Managed end-to-end design projects, conducting user research and requirement analysis to identify usability gaps.',
        'Collaborated with clients across different industries, including Raymish and SRS Siddha Clinic.',
        'Translated customer pain points and business requirements into user-centred design solutions.',
        'Developed user flows, information architecture, wireframes, interactive prototypes and visual designs.',
        'Prioritized improvements based on user needs, business value and project constraints.',
      ],
    },
    {
      date: 'MAY 2023 – FEBRUARY 2024',
      position: 'UX Analyst',
      company: 'AlongX Software',
      responsibilities: [
        'Owned end-to-end product design for MOLI, a US-based court interpreter application.',
        'Collaborated with US clients on product discovery, requirements and user interviews.',
        'Translated research insights into user journeys, wireframes and prototypes.',
        'Partnered with engineering and cross-functional teams to clarify requirements and resolve design dependencies.',
        'Took on Scrum Master responsibilities, supporting sprint planning, task tracking, backlog follow-up and team coordination.',
      ],
    },
  ];

  return (
    <section className="py-8 md:py-12 px-4 md:px-8 lg:px-16 bg-deep-black">
      {/* Section Header */}
      <div className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-start md:gap-8">
        <div className="section-number md:flex-shrink-0">/04</div>
        <div className="flex-1 mt-4 md:mt-0">
          <h2 className="font-bold mb-3 md:mb-4">
            EXPERIENCE
          </h2>
          <p className="text-gray-400 text-sm md:text-base mb-4 md:mb-0">
            Career journey and professional roles.
          </p>
        </div>
      </div>

      {/* Experience Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="experience-card group transition-all duration-300"
            style={{
              background: '#17100D',
              border: '1px solid rgba(255, 90, 36, 0.3)',
              borderRadius: '12px',
              padding: '24px',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 90, 36, 0.6)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(255, 90, 36, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 90, 36, 0.3)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Timeline Accent Marker */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: '3px',
                background: 'linear-gradient(to bottom, #FF5A24, transparent)',
                borderRadius: '0px',
              }}
            />

            {/* Date Label */}
            <p
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                color: '#FF5A24',
                textTransform: 'uppercase',
                marginBottom: '12px',
                marginLeft: '12px',
              }}
            >
              {exp.date}
            </p>

            {/* Position */}
            <h3
              style={{
                fontSize: '1.1rem',
                fontWeight: 700,
                color: '#F5F0EB',
                marginBottom: '4px',
                marginLeft: '12px',
                fontFamily: "'Playfair Display', serif",
              }}
            >
              {exp.position}
            </h3>

            {/* Company Name */}
            <p
              style={{
                fontSize: '0.9rem',
                color: '#B9AAA0',
                marginBottom: '16px',
                marginLeft: '12px',
              }}
            >
              {exp.company}
            </p>

            {/* Responsibilities */}
            <ul
              style={{
                listStyle: 'none',
                margin: 0,
                padding: 0,
                marginLeft: '12px',
              }}
            >
              {exp.responsibilities.map((responsibility, respIndex) => (
                <li
                  key={respIndex}
                  style={{
                    fontSize: '0.9rem',
                    color: '#E8E1DB',
                    lineHeight: '1.6',
                    marginBottom: '10px',
                    paddingLeft: '0',
                    display: 'flex',
                    gap: '10px',
                  }}
                >
                  <span
                    style={{
                      color: '#FF5A24',
                      fontWeight: 700,
                      flexShrink: 0,
                      marginTop: '2px',
                    }}
                  >
                    •
                  </span>
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
