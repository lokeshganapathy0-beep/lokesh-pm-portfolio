import React from 'react';
import { Link } from 'react-router-dom';

export const ProductManagement: React.FC = () => {
  const caseStudies = [
    {
      number: '01',
      title: 'Susa',
      subtitle: 'Healthy Regional Food Subscription Platform',
      tags: ['Product Strategy', 'PRD', 'MVP'],
      image: '/images/susa card.png',
    },
    {
      number: '02',
      title: 'Women Safety',
      subtitle: 'Making Food Delivery Safer for Women',
      tags: ['Problem Discovery', 'Solution', 'Impact'],
      image: '/images/woman safty card.png',
    },
    {
      number: '03',
      title: 'Food Delivery',
      subtitle: 'Improving Repeat Orders & Customer Retention',
      tags: ['User Research', 'Metrics', 'Growth'],
      image: '/images/Food Delivery card.png',
    },
    {
      number: '04',
      title: 'Onboarding Flow',
      subtitle: 'Simplifying the E-commerce Onboarding Experience',
      tags: ['UX Research', 'Flows', 'Conversion'],
      image: '/images/Onboarding card.png',
    },
  ];

  return (
    <section id="work" className="py-8 md:py-12 px-4 md:px-8 lg:px-16 bg-deep-black" data-section="case-studies">
      {/* Section Header */}
      <div className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-start md:gap-8">
        <div className="section-number md:flex-shrink-0">/02</div>
        <div className="flex-1 mt-4 md:mt-0">
          <h2 className="font-bold mb-3 md:mb-4">
            PRODUCT<br />MANAGEMENT
          </h2>
          <p className="text-gray-400 text-sm md:text-base mb-4 md:mb-0">
            Real product problems. Structured thinking.<br />Measurable outcomes.
          </p>
        </div>
      </div>

      {/* Case Study Grid - Responsive */}
      <div className="case-study-grid-wrapper">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {caseStudies.map((study, index) => {
            // Use Link component for SUSA and Women Safety
            const cardContent = (
              <div
                className="case-study-card-background"
                style={{
                  backgroundImage: `url('${study.image}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                {/* Dark overlay gradient */}
                <div className="case-study-card-overlay"></div>

                {/* Content wrapper */}
                <div className="case-study-card-content">
                  <div className="case-study-card-header">
                    <p className="case-study-number">
                      CASE STUDY {study.number}
                    </p>
                    <h3 className="case-study-title">{study.title}</h3>
                    <p className="case-study-subtitle">{study.subtitle}</p>
                  </div>

                  <div className="case-study-card-footer">
                    <div className="case-study-tags">
                      {study.tags.map((tag, i) => (
                        <span key={i} className="case-study-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="case-study-action-icon">
                      <span className="case-study-action-text">View</span>
                      <span className="case-study-action-arrow">↗</span>
                    </div>
                  </div>
                </div>
              </div>
            );

            if (study.title === 'Susa') {
              return (
                <Link key={index} to="/work/susa" className="case-study-card-link">
                  {cardContent}
                </Link>
              );
            } else if (study.title === 'Women Safety') {
              return (
                <Link key={index} to="/work/women-safety" className="case-study-card-link">
                  {cardContent}
                </Link>
              );
            } else if (study.title === 'Food Delivery') {
              return (
                <Link key={index} to="/work/food-delivery" className="case-study-card-link">
                  {cardContent}
                </Link>
              );
            } else if (study.title === 'Onboarding Flow') {
              return (
                <Link key={index} to="/work/onboarding" className="case-study-card-link">
                  {cardContent}
                </Link>
              );
            } else {
              return (
                <a key={index} href="#" className="case-study-card-link">
                  {cardContent}
                </a>
              );
            }
          })}
        </div>
      </div>
    </section>
  );
};
