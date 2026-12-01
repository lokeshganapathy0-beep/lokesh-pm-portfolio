import React from 'react';

export const AboutMe: React.FC = () => {
  const capabilities = [
    'Product Strategy',
    'Roadmapping',
    'User Research',
    'Agile & Scrum',
    'PRDs & User Stories',
    'Product Metrics',
    'Prioritization',
    'GTM & Growth',
    'Stakeholder Management',
    'Product Analytics & Experimentation',
  ];

  return (
    <section id="about" className="py-8 md:py-12 px-4 md:px-8 lg:px-16 bg-deep-black">
      {/* Section Header */}
      <div className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-start md:gap-8">
        <div className="section-number md:flex-shrink-0">/03</div>
        <h2 className="font-bold mt-4 md:mt-0">ABOUT ME</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 items-start">
        {/* Profile Image */}
        <div className="flex justify-center lg:justify-start">
          <div className="about-me-portrait">
            <img
              src="/images/About me.png"
              alt="Lokesh Ganapathi"
              className="about-me-portrait-img"
            />
          </div>
        </div>

        {/* Bio and Capabilities */}
        <div className="lg:col-span-2">
          <p className="text-sm md:text-base text-gray-300 mb-6 md:mb-8 leading-relaxed">
            I transform complex user and business problems into meaningful product opportunities. I bring together user empathy, strategic thinking, and creative problem-solving to uncover insights and drive impact. I enjoy discovering opportunities, challenging assumptions, and turning innovative ideas into practical solutions. My goal is to build intuitive, impactful products that create measurable value for both users and businesses.
          </p>

          {/* Professional Experience Highlight */}
          <p className="text-base md:text-lg text-neon-orange font-semibold mb-6 md:mb-10">
            3+ Years of Professional Experience
          </p>

          {/* Core Capabilities */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-4">CORE CAPABILITIES</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              {capabilities.map((capability, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-neon-orange mt-1 flex-shrink-0">✓</span>
                  <span className="text-gray-200 text-sm md:text-base">{capability}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
