import React from 'react';

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  imageUrl?: string;
  pdfUrl?: string;
  available: boolean;
}

export const EducationCertifications: React.FC = () => {
  // Certificate preview modal temporarily deactivated
  // const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  // const [isModalOpen, setIsModalOpen] = useState(false);

  const certifications: Certificate[] = [
    {
      id: 'pm-course',
      title: 'Product Management Course',
      issuer: 'Vellinfo Tech',
      date: '2026',
      available: false,
    },
    {
      id: 'personal-branding',
      title: 'Introduction to Personal Branding',
      issuer: 'University of Virginia',
      date: '2026',
      available: false,
    },
    {
      id: 'ux-design',
      title: 'UI/UX Design',
      issuer: 'OVI Design Academy',
      date: 'December 2022 – April 2023',
      available: false,
    },
    {
      id: 'graphic-design',
      title: 'Diploma in Graphic Design',
      issuer: 'G-TEC Education',
      date: '2024',
      available: false,
    },
    {
      id: 'mascot-recognition',
      title: 'Mascot Visionary Recognition Certificate',
      issuer: 'Creykid Toys & Games Pvt. Ltd.',
      date: '2026',
      available: false,
    },
  ];

  // Certificate preview modal temporarily deactivated
  // const handleCertClick = (cert: Certificate) => {
  //   setSelectedCert(cert);
  //   setIsModalOpen(true);
  // };

  // const handleCloseModal = () => {
  //   setIsModalOpen(false);
  //   setSelectedCert(null);
  // };

  // const handleEscapeKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
  //   if (e.key === 'Escape') {
  //     handleCloseModal();
  //   }
  // };

  return (
    <section id="education" className="py-8 md:py-12 px-4 md:px-8 lg:px-16 bg-deep-black">
      {/* Section Header */}
      <div className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-start md:gap-8">
        <div className="section-number md:flex-shrink-0">/06</div>
        <div className="flex-1 mt-4 md:mt-0">
          <h2 className="font-bold mb-3 md:mb-4">
            EDUCATION &<br />CERTIFICATIONS
          </h2>
          <p className="text-gray-400 text-sm md:text-base mb-4 md:mb-0">
            Academic qualifications and professional credentials.
          </p>
        </div>
      </div>

      {/* EDUCATION Subsection */}
      <div className="mb-16">
        <h3
          style={{
            fontSize: '0.9rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            color: '#FF5A24',
            textTransform: 'uppercase',
            marginBottom: '24px',
          }}
        >
          Education
        </h3>

        {/* Education Card */}
        <div
          style={{
            background: '#17100D',
            border: '1px solid rgba(255, 90, 36, 0.3)',
            borderRadius: '12px',
            padding: '28px',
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

          {/* Content */}
          <div style={{ marginLeft: '12px' }}>
            <h4
              style={{
                fontSize: '1rem',
                fontWeight: 700,
                color: '#F5F0EB',
                marginBottom: '8px',
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Bachelor of Engineering (Computer Science and Engineering)
            </h4>
            <p
              style={{
                fontSize: '0.9rem',
                color: '#B9AAA0',
                marginBottom: '12px',
              }}
            >
              Saveetha Engineering College
            </p>
            <p
              style={{
                fontSize: '0.85rem',
                color: '#FF5A24',
                fontWeight: 600,
              }}
            >
              2018 – 2022
            </p>
          </div>
        </div>
      </div>

      {/* CERTIFICATIONS Subsection */}
      <div>
        <h3
          style={{
            fontSize: '0.9rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            color: '#FF5A24',
            textTransform: 'uppercase',
            marginBottom: '24px',
          }}
        >
          Certifications
        </h3>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              style={{
                background: '#17100D',
                border: '1px solid rgba(255, 90, 36, 0.3)',
                borderRadius: '12px',
                padding: '24px',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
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

              {/* Content */}
              <div style={{ marginLeft: '12px' }}>
                <h4
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    color: '#F5F0EB',
                    marginBottom: '8px',
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  {cert.title}
                </h4>
                <p
                  style={{
                    fontSize: '0.85rem',
                    color: '#B9AAA0',
                    marginBottom: '12px',
                  }}
                >
                  {cert.issuer}
                </p>
                <p
                  style={{
                    fontSize: '0.8rem',
                    color: '#FF5A24',
                    fontWeight: 600,
                  }}
                >
                  {cert.date}
                </p>

                {/* Availability Indicator */}
                {!cert.available && (
                  <p
                    style={{
                      fontSize: '0.75rem',
                      color: '#888',
                      marginTop: '12px',
                      fontStyle: 'italic',
                    }}
                  >
                    Preview not yet available
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for Certificate Preview - Temporarily Deactivated */}
      {/* {isModalOpen && selectedCert && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
          }}
          onClick={handleCloseModal}
          onKeyDown={handleEscapeKey}
          tabIndex={0}
        >
          {/* Modal Content */}
      {/*  <div
            style={{
              backgroundColor: '#17100D',
              borderRadius: '16px',
              border: '1px solid rgba(255, 90, 36, 0.4)',
              padding: '32px',
              maxWidth: '600px',
              maxHeight: '80vh',
              overflowY: 'auto',
              position: 'relative',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
      {/*    <button
              onClick={handleCloseModal}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'rgba(255, 90, 36, 0.2)',
                border: '1px solid rgba(255, 90, 36, 0.4)',
                borderRadius: '8px',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                color: '#FF5A24',
                fontSize: '24px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 90, 36, 0.3)';
                e.currentTarget.style.borderColor = 'rgba(255, 90, 36, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 90, 36, 0.2)';
                e.currentTarget.style.borderColor = 'rgba(255, 90, 36, 0.4)';
              }}
            >
              ✕
            </button>

            {/* Modal Header */}
      {/*    <h3
              style={{
                fontSize: '1.3rem',
                fontWeight: 700,
                color: '#F5F0EB',
                marginBottom: '12px',
                marginRight: '40px',
                fontFamily: "'Playfair Display', serif",
              }}
            >
              {selectedCert.title}
            </h3>

            {/* Issuer and Date */}
      {/*    <div style={{ marginBottom: '24px' }}>
              <p
                style={{
                  fontSize: '0.9rem',
                  color: '#B9AAA0',
                  marginBottom: '4px',
                }}
              >
                {selectedCert.issuer}
              </p>
              <p
                style={{
                  fontSize: '0.85rem',
                  color: '#FF5A24',
                  fontWeight: 600,
                }}
              >
                {selectedCert.date}
              </p>
            </div>

            {/* Certificate Preview or Placeholder */}
      {/*    {selectedCert.available && (selectedCert.imageUrl || selectedCert.pdfUrl) ? (
              <div style={{ marginBottom: '24px' }}>
                {selectedCert.imageUrl && (
                  <img
                    src={selectedCert.imageUrl}
                    alt={selectedCert.title}
                    style={{
                      width: '100%',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 90, 36, 0.3)',
                    }}
                  />
                )}
                {selectedCert.pdfUrl && !selectedCert.imageUrl && (
                  <div
                    style={{
                      padding: '32px',
                      textAlign: 'center',
                      backgroundColor: 'rgba(255, 90, 36, 0.05)',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 90, 36, 0.2)',
                    }}
                  >
                    <p style={{ color: '#B9AAA0', marginBottom: '16px' }}>
                      PDF Certificate
                    </p>
                    <a
                      href={selectedCert.pdfUrl}
                      download
                      style={{
                        display: 'inline-block',
                        padding: '10px 20px',
                        backgroundColor: '#FF5A24',
                        color: '#0B0908',
                        borderRadius: '6px',
                        textDecoration: 'none',
                        fontWeight: 600,
                        fontSize: '0.9rem',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#FF7A44';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#FF5A24';
                      }}
                    >
                      Download PDF
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <div
                style={{
                  padding: '48px 32px',
                  textAlign: 'center',
                  backgroundColor: 'rgba(255, 90, 36, 0.05)',
                  borderRadius: '8px',
                  border: '1px solid rgba(255, 90, 36, 0.2)',
                  marginBottom: '24px',
                }}
              >
                <p style={{ color: '#888', fontSize: '0.95rem' }}>
                  Certificate preview not yet available
                </p>
                <p
                  style={{
                    color: '#666',
                    fontSize: '0.85rem',
                    marginTop: '8px',
                  }}
                >
                  Certificate files will be available soon
                </p>
              </div>
            )}

            {/* Close Button (Bottom) */}
      {/*    <button
              onClick={handleCloseModal}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: 'rgba(255, 90, 36, 0.1)',
                border: '1px solid rgba(255, 90, 36, 0.3)',
                borderRadius: '8px',
                color: '#FF5A24',
                fontWeight: 600,
                fontSize: '0.95rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 90, 36, 0.15)';
                e.currentTarget.style.borderColor = 'rgba(255, 90, 36, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 90, 36, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(255, 90, 36, 0.3)';
              }}
            >
              Close
            </button>
          </div>
        </div>
      )} */}
    </section>
  );
};
