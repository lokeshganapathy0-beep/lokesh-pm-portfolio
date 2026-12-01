import React from 'react';

export const Skills: React.FC = () => {
  const productManagementSkills = [
    'Product Strategy & Roadmapping',
    'Product Discovery & User Research',
    'Customer & User Insights',
    'PRDs & Product Requirements',
    'User Stories & Backlog Management',
    'Prioritization & Trade-offs',
    'Acceptance Criteria',
    'Agile & Scrum',
    '0→1 Product Development',
    'Product Analytics & KPIs',
    'Experimentation & Growth',
    'Product Lifecycle & Retention',
    'Monetization & Revenue',
    'Go-to-Market (GTM)',
    'B2B & B2C Products',
    'AI & LLM Products',
    'CRM',
  ];

  const toolsAndTech = {
    'AI & Product Development Tools': [
      'Kiro',
      'GitHub',
      'Gamma',
      'Midjourney',
      'Vercel',
      'Lovable',
      'LLMs',
      'AI-assisted Workflows',
      'Prompt Engineering',
      'AI-powered Prototyping',
      'Uizard',
    ],
    'Analytics & Marketing': [
      'Google Analytics (Fundamentals)',
      'Conversion Analysis',
      'Funnel Analysis',
      'Cohort Analysis',
      'Retention Metrics',
      'Meta Business Suite',
      'Campaign Performance Analysis',
      'Customer Acquisition',
    ],
    'Project Management & Collaboration': [
      'Jira',
      'Notion',
      'Confluence',
      'Microsoft Office',
      'Google Workspace',
    ],
    'Design & UX': [
      'Figma',
      'FigJam',
      'Miro',
      'Wireframing',
      'Prototyping',
      'User Flows',
      'Information Architecture',
      'Customer Journey Mapping',
      'Usability Testing',
      'Interaction Design',
      'Design Systems',
      'Visual Design',
      'Illustration',
      'Branding',
      'Adobe Photoshop',
      'Adobe Illustrator',
      'Adobe InDesign',
      'Canva',
    ],
    'Domains': [
      'E-commerce',
      'SaaS',
      'Digital Products',
      'Consumer Products',
      'EdTech',
      'Healthcare',
      'Food & Beverage',
      'Marketing & Branding',
    ],
  };

  return (
    <section id="skills" className="py-8 md:py-12 px-4 md:px-8 lg:px-16 bg-deep-black">
      {/* Section Header */}
      <div className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-start md:gap-8">
        <div className="section-number md:flex-shrink-0">/05</div>
        <div className="flex-1 mt-4 md:mt-0">
          <h2 className="font-bold mb-3 md:mb-4">
            SKILLS
          </h2>
          <p className="text-gray-400 text-sm md:text-base mb-4 md:mb-0">
            Product management expertise and professional toolkit.
          </p>
        </div>
      </div>

      {/* Skills Cards Grid - Single column vertical layout */}
      <div className="grid grid-cols-1 gap-6 md:gap-8">
        {/* CARD 1: Product Management Expertise */}
        <div
          style={{
            background: '#17100D',
            border: '1px solid rgba(255, 90, 36, 0.3)',
            borderRadius: '12px',
            padding: '32px',
            position: 'relative',
            overflow: 'hidden',
            transition: 'all 0.3s ease',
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
          {/* Timeline Accent */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: '3px',
              background: 'linear-gradient(to bottom, #FF5A24, transparent)',
            }}
          />

          {/* Card Heading */}
          <h3
            style={{
              fontSize: '1.1rem',
              fontWeight: 700,
              color: '#F5F0EB',
              marginBottom: '24px',
              marginLeft: '12px',
              fontFamily: "'Playfair Display', serif",
            }}
          >
            Product Management Expertise
          </h3>

          {/* Skills Tags Grid */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
              marginLeft: '12px',
            }}
          >
            {productManagementSkills.map((skill, index) => (
              <span
                key={index}
                style={{
                  display: 'inline-block',
                  padding: '8px 14px',
                  backgroundColor: 'rgba(255, 90, 36, 0.08)',
                  border: '1px solid rgba(255, 90, 36, 0.4)',
                  borderRadius: '20px',
                  color: '#E8E1DB',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  transition: 'all 0.3s ease',
                  cursor: 'default',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 90, 36, 0.7)';
                  e.currentTarget.style.backgroundColor = 'rgba(255, 90, 36, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 90, 36, 0.4)';
                  e.currentTarget.style.backgroundColor = 'rgba(255, 90, 36, 0.08)';
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* CARD 2: Tools, Technologies & Domain */}
        <div
          style={{
            background: '#17100D',
            border: '1px solid rgba(255, 90, 36, 0.3)',
            borderRadius: '12px',
            padding: '32px',
            position: 'relative',
            overflow: 'hidden',
            transition: 'all 0.3s ease',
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
          {/* Timeline Accent */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: '3px',
              background: 'linear-gradient(to bottom, #FF5A24, transparent)',
            }}
          />

          {/* Card Heading */}
          <h3
            style={{
              fontSize: '1.1rem',
              fontWeight: 700,
              color: '#F5F0EB',
              marginBottom: '28px',
              marginLeft: '12px',
              fontFamily: "'Playfair Display', serif",
            }}
          >
            Tools, Technologies & Domain
          </h3>

          {/* Categories */}
          <div style={{ marginLeft: '12px' }}>
            {Object.entries(toolsAndTech).map(([category, skills], categoryIndex) => (
              <div
                key={categoryIndex}
                style={{
                  marginBottom: categoryIndex === Object.entries(toolsAndTech).length - 1 ? 0 : '28px',
                }}
              >
                {/* Category Heading */}
                <h4
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    color: '#FF5A24',
                    textTransform: 'uppercase',
                    marginBottom: '12px',
                  }}
                >
                  {category}
                </h4>

                {/* Category Skills Tags */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                  }}
                >
                  {skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      style={{
                        display: 'inline-block',
                        padding: '6px 12px',
                        backgroundColor: 'rgba(255, 90, 36, 0.08)',
                        border: '1px solid rgba(255, 90, 36, 0.4)',
                        borderRadius: '16px',
                        color: '#E8E1DB',
                        fontSize: '0.8rem',
                        fontWeight: 500,
                        transition: 'all 0.3s ease',
                        cursor: 'default',
                        whiteSpace: 'nowrap',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255, 90, 36, 0.7)';
                        e.currentTarget.style.backgroundColor = 'rgba(255, 90, 36, 0.15)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255, 90, 36, 0.4)';
                        e.currentTarget.style.backgroundColor = 'rgba(255, 90, 36, 0.08)';
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
