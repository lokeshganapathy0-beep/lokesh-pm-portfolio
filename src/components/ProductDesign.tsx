import React from 'react';

export const ProductDesign: React.FC = () => {
  const designProjects = [
    {
      title: 'Homeamigo',
      url: 'https://www.behance.net/gallery/221511005/Homeamigo',
      image: '/images/Homeamigo card update.png',
    },
    {
      title: 'Revamp Product Page',
      url: 'https://www.behance.net/gallery/221555305/Revamp-Product-page',
      image: '/images/Revamp product  card update.png',
    },
    {
      title: 'Kitchenmaster App',
      url: 'https://www.behance.net/gallery/210109509/Kitchenmaster-App',
      image: '/images/KitchenMaster  card update.png',
    },
  ];

  return (
    <section className="py-8 md:py-12 px-4 md:px-8 lg:px-16 bg-deep-black">
      {/* Section Header */}
      <div className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-start md:gap-8">
        <div className="section-number md:flex-shrink-0">/07</div>
        <div className="flex-1 mt-4 md:mt-0">
          <h2 className="font-bold mb-3 md:mb-4">
            PRODUCT<br />DESIGN
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            Selected design work that bring ideas to life.
          </p>
        </div>
      </div>

      {/* Design Grid - Responsive: 1 col mobile, 2 col tablet, 3 col desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {designProjects.map((project, index) => (
          <a
            key={index}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="design-grid-card-link"
          >
            <div
              className="design-grid-card"
              style={{
                backgroundImage: `url('${project.image}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              {/* Dark overlay gradient for readability */}
              <div className="design-grid-card-overlay"></div>

              {/* Content wrapper - title and button overlay */}
              <div className="design-grid-card-content">
                <h3 className="design-grid-card-title">{project.title}</h3>
                <div className="design-grid-card-button">
                  View Project ↗
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
