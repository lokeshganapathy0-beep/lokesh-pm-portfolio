import React from 'react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { useScrollToTop } from '../hooks/useScrollToTop';
import '../styles/onboarding-case-study.css';

export const OnboardingCaseStudy: React.FC = () => {
  useScrollToTop();

  return (
    <div className="onboarding-case-study">
      <div className="onboarding-nav-wrapper">
        <Navigation />
      </div>

      {/* Section 1: Hero */}
      <OnboardingHero />

      {/* Section 2: Executive Summary */}
      <OnboardingExecutiveSummary />

      {/* Section 3: Problem Statement */}
      <OnboardingProblemStatement />

      {/* Section 4: Opportunity Statement */}
      <OnboardingOpportunityStatement />

      {/* Section 5: Impact of Not Solving */}
      <OnboardingImpactAnalysis />

      {/* Section 6: Behavioral Personas */}
      <OnboardingPersonas />

      {/* Section 7: Assumptions and Hypotheses */}
      <OnboardingHypotheses />

      {/* Section 8: Customer Journey Map */}
      <OnboardingJourneyMap />

      {/* Section 9: Discovery Framework */}
      <OnboardingDiscoveryFramework />

      {/* Section 10: Risks and Trade-offs */}
      <OnboardingRisks />

      {/* Section 11: Success Measurement */}
      <OnboardingSuccessMeasurement />

      {/* Section 12: Wireframes */}
      <OnboardingWireframes />

      {/* Section 13: Product Roadmap */}
      <OnboardingRoadmap />

      {/* Section 14: Benefits */}
      <OnboardingBenefits />

      {/* Section 15: Conclusion */}
      <OnboardingConclusion />

      {/* Section 16: Deliverables */}
      <OnboardingDeliverables />

      <Footer />
    </div>
  );
};

// Section 1: Hero
const OnboardingHero: React.FC = () => (
  <section className="onboarding-hero">
    {/* Left side: Text content and role cards */}
    <div className="onboarding-hero-left">
      <span className="onboarding-hero-label">PRODUCT MANAGEMENT CASE STUDY</span>
      <h1 className="onboarding-hero-title">
        <span>E-commerce Onboarding</span>
        <span className="onboarding-hero-experience">Experience</span>
      </h1>
      <p className="onboarding-hero-subtitle">
        Designing a simple, role-based onboarding experience for buyers, sellers, and delivery partners.
      </p>

      {/* Three role cards in horizontal row */}
      <div className="onboarding-hero-roles">
        <div className="onboarding-role">
          <span className="onboarding-role-title">Buyer</span>
          <p>Discover and purchase products quickly</p>
        </div>
        <div className="onboarding-role">
          <span className="onboarding-role-title">Seller</span>
          <p>List and manage products</p>
        </div>
        <div className="onboarding-role">
          <span className="onboarding-role-title">Delivery Partner</span>
          <p>Accept and complete delivery orders</p>
        </div>
      </div>
    </div>
  </section>
);

// Section 2: Executive Summary
const OnboardingExecutiveSummary: React.FC = () => (
  <section className="onboarding-section onboarding-executive-summary">
    <div className="onboarding-container">
      <h2 className="onboarding-section-title">Executive Summary</h2>
      
      <div className="onboarding-summary-content">
        <p>
          The ShopEasy e-commerce application serves three distinct user types: buyers who want to purchase products, sellers who want to list and sell items, and delivery partners who want to accept and complete delivery orders.
        </p>

        <p>
          Each user type has different onboarding requirements and goals. The challenge is to create a simple, role-based onboarding experience that reduces friction, minimizes unnecessary information collection, and guides users toward their first meaningful activity.
        </p>

        <p>
          This case study explores how to redesign the onboarding process from a generic registration flow into a user-centric experience that addresses the specific needs of each user type while maintaining a cohesive product experience.
        </p>
      </div>
    </div>
  </section>
);

// Section 3: Problem Statement
const OnboardingProblemStatement: React.FC = () => (
  <section className="onboarding-section onboarding-problem-statement">
    <div className="onboarding-container">
      <h2 className="onboarding-section-title">Problem Statement</h2>
      
      <div className="onboarding-problem-content">
        <p>
          The e-commerce application needs a simple and efficient onboarding flow that addresses the basic needs of buyers, sellers, and delivery partners.
        </p>

        <div className="onboarding-core-problem">
          <h3>Core Questions</h3>
          <ul>
            <li>Who are the users we need to onboard?</li>
            <li>What basic information does each user need to get started?</li>
            <li>How can we make the onboarding simple and frictionless for each user?</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

// Section 4: Opportunity Statement
const OnboardingOpportunityStatement: React.FC = () => (
  <section className="onboarding-section onboarding-opportunity">
    <div className="onboarding-container">
      <h2 className="onboarding-section-title">Opportunity Statement</h2>
      
      <div className="onboarding-opportunity-content">
        <ul className="onboarding-opportunity-list">
          <li>
            There is an opportunity to create a simple, role-based onboarding experience that helps buyers, sellers, and delivery partners get started quickly with only the information they need.
          </li>

          <li>
            By designing a tailored onboarding experience for each user type, the application can reduce friction, improve completion rates, and accelerate users toward their first meaningful product activity—whether that's completing a purchase, listing a product, or accepting a delivery order.
          </li>
        </ul>
      </div>
    </div>
  </section>
);

// Section 5: Impact of Not Solving
const OnboardingImpactAnalysis: React.FC = () => (
  <section className="onboarding-section onboarding-impact-analysis">
    <div className="onboarding-container">
      <h2 className="onboarding-section-title">Impact of NOT Solving This</h2>
      
      <div className="onboarding-impact-grid">
        <div className="onboarding-impact-column">
          <h3>Customer Impact</h3>
          <ul>
            <li>Users may find the onboarding confusing or time-consuming</li>
            <li>Users may be asked for unnecessary information</li>
            <li>Buyers may leave before exploring products</li>
            <li>Sellers may abandon registration before listing products</li>
            <li>Delivery partners may not complete registration</li>
          </ul>
        </div>

        <div className="onboarding-impact-column">
          <h3>Business Impact</h3>
          <ul>
            <li>Higher onboarding drop-off</li>
            <li>Lower user activation</li>
            <li>Lower potential conversions</li>
            <li>Fewer active sellers and products</li>
            <li>Fewer available delivery partners</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

// Section 6: Behavioral Personas
const OnboardingPersonas: React.FC = () => {
  const personas = [
    {
      name: 'Buyer',
      goal: 'Discover and purchase products',
      need: 'Basic personal details + email/phone verification',
      description: 'Wants to quickly access the e-commerce app and start browsing products. Prefers a simple sign-up process and is likely to leave if asked for too much information before using the app.'
    },
    {
      name: 'Seller',
      goal: 'List and sell products',
      need: 'Basic personal/business details + email/phone verification',
      description: 'Wants to quickly create an account and access the seller dashboard. Prefers a straightforward onboarding process and wants to provide detailed business/product information later when it becomes necessary.'
    },
    {
      name: 'Delivery Partner',
      goal: 'Pick up and deliver orders',
      need: 'Personal details + verification + required location access',
      description: 'Wants to complete registration quickly and start receiving delivery opportunities. Is willing to provide the required personal and verification details but expects the process to be clear and easy to follow.'
    }
  ];

  return (
    <section className="onboarding-section onboarding-personas">
      <div className="onboarding-container">
        <h2 className="onboarding-section-title">Behavioral User Personas</h2>
        
        <div className="onboarding-personas-grid">
          {personas.map((persona, idx) => (
            <div key={idx} className="onboarding-persona-card">
              <h3 className="onboarding-persona-name">{persona.name}</h3>
              
              <div className="onboarding-persona-section">
                <h4>Primary Goal</h4>
                <p>{persona.goal}</p>
              </div>

              <div className="onboarding-persona-section">
                <h4>Onboarding Need</h4>
                <p>{persona.need}</p>
              </div>

              <div className="onboarding-persona-section">
                <h4>Description</h4>
                <p>{persona.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="onboarding-personas-table">
          <h3>Persona Comparison</h3>
          <div className="onboarding-table-wrapper">
            <table className="onboarding-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Primary Goal</th>
                  <th>Onboarding Need</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Buyer</td>
                  <td>Discover and purchase products</td>
                  <td>Basic personal details + email/phone verification</td>
                </tr>
                <tr>
                  <td>Seller</td>
                  <td>List and sell products</td>
                  <td>Basic personal/business details + email/phone verification</td>
                </tr>
                <tr>
                  <td>Delivery Member</td>
                  <td>Pick up and deliver orders</td>
                  <td>Personal details + verification + required location access</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

// Section 7: Hypotheses
const OnboardingHypotheses: React.FC = () => {
  const hypotheses = [
    {
      num: '1',
      system: 'Basic sign-up is available',
      assumption: 'Users may need to enter multiple details during sign-up',
      keyAssumption: 'Users prefer a quick sign-up',
      hypothesis: 'Simplifying sign-up will reduce drop-offs',
      validation: 'A/B test simplified sign-up',
      success: 'Higher sign-up completion'
    },
    {
      num: '2',
      system: 'Users select their role during onboarding',
      assumption: 'Role selection may not be clearly explained',
      keyAssumption: 'Users can identify their role',
      hypothesis: 'Clear role selection will reduce confusion',
      validation: 'Usability testing',
      success: 'Fewer users exit at role selection'
    },
    {
      num: '3',
      system: 'Basic profile information is collected',
      assumption: 'Some fields may not be essential at this stage',
      keyAssumption: 'Users should provide only necessary information',
      hypothesis: 'Reducing fields will improve completion',
      validation: 'Compare completion before/after reducing fields',
      success: 'Higher profile completion'
    },
    {
      num: '4',
      system: 'Verification is required',
      assumption: 'Verification may create friction',
      keyAssumption: 'Users accept verification when the purpose is clear',
      hypothesis: 'Clear verification instructions will reduce abandonment',
      validation: 'Track verification flow',
      success: 'Higher verification completion'
    },
    {
      num: '5',
      system: 'Profile setup follows sign-up',
      assumption: 'All required setup may occur in a single session',
      keyAssumption: 'Users benefit from progressive steps',
      hypothesis: 'Progressive onboarding will reduce onboarding effort',
      validation: 'Compare session duration and step-by-step completion',
      success: 'Shorter average onboarding time'
    },
    {
      num: '6',
      system: 'User is guided to next action',
      assumption: 'Users may not know what to do next',
      keyAssumption: 'Clear call-to-action improves activation',
      hypothesis: 'A role-specific CTA will improve activation',
      validation: 'Track activation rate and first user action',
      success: 'Higher activation and faster first user action'
    }
  ];

  return (
    <section className="onboarding-section onboarding-hypotheses">
      <div className="onboarding-container">
        <h2 className="onboarding-section-title">Assumptions and Hypotheses</h2>
        
        <p className="onboarding-section-intro">
          The following assumptions and hypotheses guide the onboarding strategy. These are based on typical onboarding best practices and require validation through testing and measurement.
        </p>

        <div className="onboarding-hypotheses-table-wrapper">
          <table className="onboarding-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Current System</th>
                <th>Assumptions</th>
                <th>Key Assumption</th>
                <th>Hypothesis</th>
                <th>Validation Approach</th>
                <th>Success Signal</th>
              </tr>
            </thead>
            <tbody>
              {hypotheses.map((h, idx) => (
                <tr key={idx}>
                  <td className="onboarding-table-num">
                    <span className="onboarding-hypothesis-badge">{h.num}</span>
                  </td>
                  <td>{h.system}</td>
                  <td>{h.assumption}</td>
                  <td>{h.keyAssumption}</td>
                  <td>{h.hypothesis}</td>
                  <td>{h.validation}</td>
                  <td>{h.success}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

// Section 8: Customer Journey Map
const OnboardingJourneyMap: React.FC = () => (
  <section className="onboarding-section onboarding-journey-map">
    <div className="onboarding-container">
      <h2 className="onboarding-section-title">Customer Journey Map</h2>
      
      <p className="onboarding-section-intro">
        The customer journey spans three distinct paths—one for each user type. Each journey contains multiple stages, customer emotions, pain points, and opportunities.
      </p>

      <div className="onboarding-journey-image-container">
        <img
          src="/images/case-studies/Onboarding/image1.png"
          alt="Customer Journey Map showing three journeys: Buyer (8 stages), Seller (7 stages), and Delivery Partner (8 stages)"
          className="onboarding-journey-image"
        />
      </div>

      <div className="onboarding-journey-stages">
        <h3>Journey Stages Overview</h3>
        
        <div className="journey-overview-container">
          <div className="journey-column">
            <div className="journey-header">
              <div className="journey-badge">01</div>
              <div className="journey-title-group">
                <h4 className="journey-title">Buyer Journey</h4>
                <p className="journey-stage-count">(8 stages)</p>
              </div>
            </div>
            <div className="journey-divider"></div>
            <ul className="journey-stages-list">
              <li>Sign Up</li>
              <li>OTP</li>
              <li>Verification</li>
              <li>Create Password</li>
              <li>Login</li>
              <li>Home Page</li>
              <li>Delivery Address</li>
              <li>Cart & Payment</li>
              <li>Order Success</li>
            </ul>
          </div>

          <div className="journey-column">
            <div className="journey-header">
              <div className="journey-badge">02</div>
              <div className="journey-title-group">
                <h4 className="journey-title">Seller Journey</h4>
                <p className="journey-stage-count">(7 stages)</p>
              </div>
            </div>
            <div className="journey-divider"></div>
            <ul className="journey-stages-list">
              <li>Business Sign-in</li>
              <li>Select Seller Role</li>
              <li>Business Verification</li>
              <li>Review & Submit</li>
              <li>Verification in Progress</li>
              <li>Business Approved</li>
              <li>Seller Dashboard</li>
            </ul>
          </div>

          <div className="journey-column">
            <div className="journey-header">
              <div className="journey-badge">03</div>
              <div className="journey-title-group">
                <h4 className="journey-title">Delivery Partner Journey</h4>
                <p className="journey-stage-count">(8 stages)</p>
              </div>
            </div>
            <div className="journey-divider"></div>
            <ul className="journey-stages-list">
              <li>Business Sign-in</li>
              <li>Select Partner Type</li>
              <li>Partner Sign-in / Registration</li>
              <li>Upload Documents</li>
              <li>Review & Submit</li>
              <li>Verification in Progress</li>
              <li>Partner Approved</li>
              <li>Delivery Dashboard</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Section 9: Discovery Framework
const OnboardingDiscoveryFramework: React.FC = () => {
  const phases = [
    {
      num: '1',
      name: 'Sign Up',
      currentState: 'User enters email/phone and password',
      emotion: 'Interested',
      insight: 'Users want quick entry without barriers',
      assumption: 'Sign-up should be minimal',
      hypothesis: 'Simplified sign-up increases completion',
      approach: 'Collect only email/phone and password',
      uplift: '+15%',
      validation: 'Track completion rate',
      successMetric: 'Sign-up completion rate',
      futureState: 'Users quickly create an account'
    },
    {
      num: '2',
      name: 'Role Selection',
      currentState: 'User selects their role (Buyer/Seller/Delivery Partner)',
      emotion: 'Curious → Engaged',
      insight: 'Role selection determines entire onboarding path',
      assumption: 'Clear role options guide users',
      hypothesis: 'Clear role selection reduces abandonment',
      approach: 'Display three distinct role options with descriptions',
      uplift: '+10%',
      validation: 'Track selection completion',
      successMetric: 'Role selection completion rate',
      futureState: 'Users understand their role and proceed confidently'
    },
    {
      num: '3',
      name: 'Basic Profile',
      currentState: 'User enters name, location, and other essential details',
      emotion: 'Engaged → Cautious',
      insight: 'Users provide info when they see clear purpose',
      assumption: 'Only essential fields should be required',
      hypothesis: 'Reducing fields improves completion',
      approach: 'Collect only necessary information for each role',
      uplift: '+10%',
      validation: 'Compare completion with/without additional fields',
      successMetric: 'Profile completion rate',
      futureState: 'Users complete profile with minimal friction'
    },
    {
      num: '4',
      name: 'Verification',
      currentState: 'User verifies identity via OTP or document upload',
      emotion: 'Engaged → Cautious',
      insight: 'Verification is essential but can create friction',
      assumption: 'Clear process reduces abandonment',
      hypothesis: 'Transparent verification improves completion',
      approach: 'Display clear steps, expected timeline, and next actions',
      uplift: '+10%',
      validation: 'Track verification flow completion',
      successMetric: 'Verification completion rate',
      futureState: 'Users understand verification and complete it'
    },
    {
      num: '5',
      name: 'Role-Specific Setup',
      currentState: 'User completes role-specific requirements',
      emotion: 'Engaged → Motivated',
      insight: 'Different roles need different setup',
      assumption: 'Role-specific guidance improves activation',
      hypothesis: 'Progressive setup improves user readiness',
      approach: 'Display role-specific features and next steps',
      uplift: '+15%',
      validation: 'Track role-specific setup completion',
      successMetric: 'Setup completion rate by role',
      futureState: 'Users are prepared for their first action'
    },
    {
      num: '6',
      name: 'Onboarding Complete',
      currentState: 'User reaches dashboard or home screen',
      emotion: 'Motivated → Ready',
      insight: 'Clear next action drives first user activity',
      assumption: 'Role-specific CTAs increase activation',
      hypothesis: 'Clear CTA improves first action',
      approach: 'Display role-specific call-to-action and guidance',
      uplift: '+15%',
      validation: 'Track first user action within 24 hours',
      successMetric: 'First action activation rate',
      futureState: 'Users take immediate action in the app'
    }
  ];

  return (
    <section className="onboarding-section onboarding-discovery-framework">
      <div className="onboarding-container">
        <h2 className="onboarding-section-title">Customer Journey Discovery Framework</h2>
        
        <p className="onboarding-section-intro">
          The onboarding process is broken into six key phases, each with specific goals, customer emotions, pain points, and opportunities.
        </p>

        <div className="onboarding-framework-note">
          <p>
            <strong>Note on Expected Uplifts:</strong> The expected improvements listed below (+10% to +15%) represent hypothetical targets based on typical onboarding improvements. These are not achieved results, but rather goals to validate through testing. Actual outcomes will depend on implementation and user behavior.
          </p>
        </div>

        <div className="onboarding-phases-list">
          {phases.map((phase) => (
            <div key={phase.num} className="onboarding-phase-card">
              <div className="onboarding-phase-header">
                <span className="onboarding-phase-number">{phase.num}</span>
                <h3 className="onboarding-phase-name">{phase.name}</h3>
              </div>

              <div className="onboarding-phase-content">
                <div className="onboarding-phase-row">
                  <span className="onboarding-phase-label">Current State:</span>
                  <span className="onboarding-phase-text">{phase.currentState}</span>
                </div>

                <div className="onboarding-phase-row">
                  <span className="onboarding-phase-label">Customer Emotion:</span>
                  <span className="onboarding-phase-text">{phase.emotion}</span>
                </div>

                <div className="onboarding-phase-row">
                  <span className="onboarding-phase-label">Product Insight:</span>
                  <span className="onboarding-phase-text">{phase.insight}</span>
                </div>

                <div className="onboarding-phase-row">
                  <span className="onboarding-phase-label">Key Assumption:</span>
                  <span className="onboarding-phase-text">{phase.assumption}</span>
                </div>

                <div className="onboarding-phase-row">
                  <span className="onboarding-phase-label">Hypothesis:</span>
                  <span className="onboarding-phase-text">{phase.hypothesis}</span>
                </div>

                <div className="onboarding-phase-row">
                  <span className="onboarding-phase-label">Proposed Approach:</span>
                  <span className="onboarding-phase-text">{phase.approach}</span>
                </div>

                <div className="onboarding-phase-row">
                  <span className="onboarding-phase-label">Expected Uplift:</span>
                  <span className="onboarding-phase-text onboarding-uplift">{phase.uplift}</span>
                </div>

                <div className="onboarding-phase-row">
                  <span className="onboarding-phase-label">Validation Metrics:</span>
                  <span className="onboarding-phase-text">{phase.validation}</span>
                </div>

                <div className="onboarding-phase-row">
                  <span className="onboarding-phase-label">Success Metric:</span>
                  <span className="onboarding-phase-text">{phase.successMetric}</span>
                </div>

                <div className="onboarding-phase-row">
                  <span className="onboarding-phase-label">Future State:</span>
                  <span className="onboarding-phase-text">{phase.futureState}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Section 10: Risks and Trade-offs
const OnboardingRisks: React.FC = () => {
  const risks = [
    {
      num: '1',
      title: 'Too many onboarding steps',
      description: 'If the onboarding process is too long, users may abandon it before completing.',
      mitigation: 'Prioritize only essential steps. Test with users to identify and remove unnecessary steps.'
    },
    {
      num: '2',
      title: 'Asking for optional details early',
      description: 'Requesting optional information during onboarding can increase friction and drop-offs.',
      mitigation: 'Clearly mark optional fields. Consider collecting optional details later when users are more engaged.'
    },
    {
      num: '3',
      title: 'Skipping important verification',
      description: 'Reducing verification requirements may expose the app to fraud or unqualified users.',
      mitigation: 'Maintain verification standards while making the process clear and transparent to users.'
    },
    {
      num: '4',
      title: 'Same onboarding for all users',
      description: 'Generic onboarding that does not account for different user types may confuse buyers, sellers, and delivery partners.',
      mitigation: 'Create role-specific onboarding experiences tailored to each user type\'s needs.'
    },
    {
      num: '5',
      title: 'Location permission too early',
      description: 'Requesting location permission early in onboarding may trigger privacy concerns and increase drop-offs.',
      mitigation: 'Request location permission only when needed (delivery address for buyers, service area for delivery partners).'
    },
    {
      num: '6',
      title: 'Limited information during signup',
      description: 'Collecting too little information during onboarding may require additional follow-up steps or compromise user safety.',
      mitigation: 'Balance minimal collection with essential information needs. Plan follow-up data collection for less critical details.'
    },
    {
      num: '7',
      title: 'Faster onboarding vs. data collection',
      description: 'Speeding up onboarding may reduce data collection quality or user commitment to the platform.',
      mitigation: 'Collect essential data at signup; offer progressive profiling to gather additional details over time.'
    }
  ];

  return (
    <section className="onboarding-section onboarding-risks">
      <div className="onboarding-container">
        <h2 className="onboarding-section-title">Risks and Trade-offs</h2>
        
        <p className="onboarding-section-intro">
          The following risks and trade-offs must be carefully managed during onboarding redesign.
        </p>

        <div className="risks-cards-grid">
          {risks.map((risk) => (
            <div key={risk.num} className="risks-card">
              <div className="risks-card-header">
                <div className="risks-badge">{risk.num.padStart(2, '0')}</div>
                <h3 className="risks-card-title">{risk.title}</h3>
              </div>
              
              <div className="risks-card-body">
                <p><strong>Description:</strong> {risk.description}</p>
                <p><strong>Mitigation:</strong> {risk.mitigation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Section 11: Success Measurement
const OnboardingSuccessMeasurement: React.FC = () => {
  const metrics = [
    {
      num: '1',
      name: 'Onboarding Completion Rate',
      definition: '% of users who complete the entire onboarding flow',
      purpose: 'Tracks overall onboarding effectiveness'
    },
    {
      num: '2',
      name: 'Average Onboarding Completion Time',
      definition: 'Average time from sign-up to onboarding completion',
      purpose: 'Identifies friction points and flow efficiency'
    },
    {
      num: '3',
      name: 'First-Time User Activation Rate',
      definition: '% of users who perform their first meaningful action after onboarding',
      purpose: 'Measures whether onboarding prepares users for action'
    },
    {
      num: '4',
      name: 'User Profile Completion Rate',
      definition: '% of users who complete their profile information',
      purpose: 'Tracks data quality and user engagement during onboarding'
    },
    {
      num: '5',
      name: 'Valid Information Submission Rate',
      definition: '% of users who provide valid, verified information',
      purpose: 'Ensures data quality and reduces fraud risk'
    },
    {
      num: '6',
      name: 'Onboarding Abandonment Rate',
      definition: '% of users who start but do not complete onboarding',
      purpose: 'Identifies drop-off points and areas for improvement'
    },
    {
      num: '7',
      name: 'Key Onboarding Feature Adoption Rate',
      definition: '% of users who engage with onboarding features',
      purpose: 'Measures feature effectiveness'
    },
    {
      num: '8',
      name: 'Onboarding Satisfaction Score',
      definition: 'User feedback rating on onboarding ease and clarity',
      purpose: 'Captures qualitative user experience'
    },
    {
      num: '9',
      name: 'First Purchase Conversion Rate',
      definition: '% of buyers who complete a purchase within 7 days of onboarding',
      purpose: 'Measures bottom-line impact on buyers'
    },
    {
      num: '10',
      name: '7-Day New-User Retention Rate',
      definition: '% of new users active 7 days after onboarding',
      purpose: 'Tracks user stickiness and long-term value'
    }
  ];

  return (
    <section className="onboarding-section onboarding-success-measurement">
      <div className="onboarding-container">
        <h2 className="onboarding-section-title">Success Measurement</h2>
        
        <div className="north-star-metric-card">
          <div className="north-star-icon-section">
            <div className="north-star-icon-container">
              <svg className="north-star-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2L15.6 9H23L17.4 13.5L19.9 20.5L13 16L6.1 20.5L8.6 13.5L3 9H10.4L13 2Z" fill="#FF5A1F"/>
              </svg>
            </div>
          </div>
          
          <div className="north-star-divider"></div>
          
          <div className="north-star-content-section">
            <div className="north-star-badge">
              <span className="north-star-badge-icon">★</span>
              <span className="north-star-badge-text">North Star</span>
            </div>
            
            <h3 className="north-star-heading">North Star Metric</h3>
            
            <p className="north-star-metric-name">Successful Onboarding Activation Rate</p>
            
            <p className="north-star-description">
              Percentage of users who complete onboarding and perform their first meaningful action based on their role.
            </p>
            
            <p className="north-star-rationale">
              This metric measures whether the onboarding experience successfully prepares users to take action. It goes beyond completion to measure real engagement and activation.
            </p>
          </div>
        </div>

        <div className="onboarding-supporting-metrics">
          <h3>Supporting Metrics</h3>
          
          <p className="onboarding-metrics-intro">
            The following metrics provide context and depth to understand onboarding performance across different user types and stages.
          </p>

          <div className="metrics-cards-grid">
            {metrics.map((metric) => (
              <div key={metric.num} className="metrics-card">
                <div className="metrics-card-badge-section">
                  <div className="metrics-badge">{metric.num.padStart(2, '0')}</div>
                </div>
                
                <div className="metrics-card-content-section">
                  <h4 className="metrics-card-title">{metric.name}</h4>
                  <p className="metrics-card-def"><strong>Definition:</strong> {metric.definition}</p>
                  <p className="metrics-card-purpose"><strong>Purpose:</strong> {metric.purpose}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="metrics-principle">
            <p>
              <strong>Measurement Principle:</strong> Compare results against the existing baseline and, where feasible, use controlled experiments to validate whether onboarding improvements drive measurable gains. Expected improvements should be treated as hypotheses until supported by data.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Section 12: Wireframes
const OnboardingWireframes: React.FC = () => (
  <section className="onboarding-section onboarding-wireframes">
    <div className="onboarding-container">
      <h2 className="onboarding-section-title">Wireframes</h2>
      
      <p className="onboarding-section-intro">
        The following wireframes represent the proposed onboarding screens for buyers, sellers, and delivery partners.
      </p>

      <div className="onboarding-wireframes-image-container">
        <img
          src="/images/case-studies/Onboarding/image2.png"
          alt="Onboarding Wireframes showing Sign-up, Role Selection, Buyer Journey, Seller Journey, and Delivery Partner Journey screens"
          className="onboarding-wireframes-image"
        />
      </div>
    </div>
  </section>
);

// Section 13: Product Roadmap
const OnboardingRoadmap: React.FC = () => (
  <section className="onboarding-section onboarding-roadmap">
    <div className="onboarding-container">
      <h2 className="onboarding-section-title">Product Roadmap</h2>
      
      <p className="onboarding-section-intro">
        The roadmap is organized into two timelines: short-term improvements to reduce friction, and long-term enhancements to personalize and scale the experience.
      </p>

      <div className="roadmap-cards-grid">
        <div className="roadmap-card">
          <div className="roadmap-card-label">
            <svg className="roadmap-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 4h-2V2h-2v2h-6V2H7v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z" fill="#FF5A1F"/>
            </svg>
            <span className="roadmap-timeline">Short Term (0–6 Months)</span>
          </div>

          <h3 className="roadmap-card-title">Short Term</h3>
          <p className="roadmap-card-description">Focus on reducing onboarding friction and improving completion.</p>
          
          <div className="roadmap-card-divider"></div>

          <ul className="roadmap-objectives">
            <li className="roadmap-objective">
              <span className="roadmap-check">✓</span>
              <span>Simplified Sign-up and Login</span>
            </li>
            <li className="roadmap-objective">
              <span className="roadmap-check">✓</span>
              <span>Clear Role Selection</span>
            </li>
            <li className="roadmap-objective">
              <span className="roadmap-check">✓</span>
              <span>Essential Information Collection</span>
            </li>
            <li className="roadmap-objective">
              <span className="roadmap-check">✓</span>
              <span>Transparent Verification</span>
            </li>
            <li className="roadmap-objective">
              <span className="roadmap-check">✓</span>
              <span>Clear Next Steps</span>
            </li>
          </ul>
        </div>

        <div className="roadmap-card">
          <div className="roadmap-card-label">
            <svg className="roadmap-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 1C6.48 1 2 5.48 2 11c0 3.54 1.94 6.61 4.83 8.26-.27.69-.64 1.33-1.09 1.91-.37.52.04 1.25.75 1.26.33.01 2.47.06 4.51-1.26 1.03.21 2.1.33 3.2.33 5.52 0 10-4.48 10-10S17.52 1 12 1m0 18c-1 0-1.97-.1-2.92-.28 1.59-1.56 3.56-3.9 4.61-6.72h2.31v-2h-2.47c-.29-1.07-.74-2.07-1.33-2.95h3.8v-2h-4.52C10.59 4.09 11.23 3 12 3c4.41 0 8 3.59 8 8s-3.59 8-8 8z" fill="#FF5A1F"/>
            </svg>
            <span className="roadmap-timeline">Long Term (12+ Months)</span>
          </div>

          <h3 className="roadmap-card-title">Long Term</h3>
          <p className="roadmap-card-description">Focus on personalization, scalability, and sustained engagement.</p>
          
          <div className="roadmap-card-divider"></div>

          <ul className="roadmap-objectives">
            <li className="roadmap-objective">
              <span className="roadmap-check">✓</span>
              <span>Personalized Onboarding</span>
            </li>
            <li className="roadmap-objective">
              <span className="roadmap-check">✓</span>
              <span>Progressive Profiling</span>
            </li>
            <li className="roadmap-objective">
              <span className="roadmap-check">✓</span>
              <span>Scalable Onboarding Framework</span>
            </li>
            <li className="roadmap-objective">
              <span className="roadmap-check">✓</span>
              <span>Continuous Optimization</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

// Section 14: Benefits
const OnboardingBenefits: React.FC = () => (
  <section className="onboarding-section onboarding-benefits">
    <div className="onboarding-container">
      <h2 className="onboarding-section-title">Benefits</h2>
      
      <div className="onboarding-benefits-table-wrapper">
        <table className="onboarding-table">
          <thead>
            <tr>
              <th>Benefit</th>
              <th>Impact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Reduced onboarding friction</strong></td>
              <td>Users complete essential steps with less effort.</td>
            </tr>
            <tr>
              <td><strong>Role-based experience</strong></td>
              <td>Each user sees relevant steps and requirements.</td>
            </tr>
            <tr>
              <td><strong>Clear verification process</strong></td>
              <td>Users understand document requirements and application status.</td>
            </tr>
            <tr>
              <td><strong>Faster activation</strong></td>
              <td>Users receive a clear next action after onboarding.</td>
            </tr>
            <tr>
              <td><strong>Measurable improvements</strong></td>
              <td>Completion, abandonment, verification, and activation can be tracked by role.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

// Section 15: Conclusion
const OnboardingConclusion: React.FC = () => (
  <section className="onboarding-section onboarding-conclusion">
    <div className="onboarding-container">
      <h2 className="onboarding-section-title">Conclusion</h2>
      
      <div className="conclusion-panel">
        <div className="conclusion-quote-section">
          <div className="conclusion-quotemark">"</div>
          <div className="conclusion-quote-text">
            <p>
              A seamless, role-based onboarding turns registration into a foundation for <span className="conclusion-highlight">long-term product engagement</span>.
            </p>
          </div>
        </div>

        <div className="conclusion-column">
          <div className="conclusion-column-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="9" stroke="#FF5722" strokeWidth="2"/>
              <circle cx="12" cy="12" r="3" stroke="#FF5722" strokeWidth="2" fill="none"/>
            </svg>
          </div>
          <h3 className="conclusion-column-heading">Problem</h3>
          <p className="conclusion-column-text">Friction, confusion, and uncertainty in onboarding.</p>
        </div>

        <div className="conclusion-column">
          <div className="conclusion-column-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="6" cy="6" r="2" stroke="#FF5722" strokeWidth="2" fill="none"/>
              <circle cx="18" cy="6" r="2" stroke="#FF5722" strokeWidth="2" fill="none"/>
              <circle cx="12" cy="18" r="2" stroke="#FF5722" strokeWidth="2" fill="none"/>
              <path d="M8 6H16" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6 8V16" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M18 8V16" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M8 16H10M14 16H16" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h3 className="conclusion-column-heading">Approach</h3>
          <p className="conclusion-column-text">Simplified sign-up, clear roles, transparent verification, and progressive onboarding.</p>
        </div>

        <div className="conclusion-column">
          <div className="conclusion-column-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 3V21H21" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <rect x="6" y="13" width="3" height="5" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <rect x="12" y="9" width="3" height="9" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <rect x="18" y="5" width="3" height="13" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h3 className="conclusion-column-heading">Impact</h3>
          <p className="conclusion-column-text">Higher activation, reduced drop-offs, and sustained user engagement.</p>
        </div>
      </div>
    </div>
  </section>
);

// Section 16: Deliverables
const OnboardingDeliverables: React.FC = () => (
  <section className="onboarding-section onboarding-deliverables">
    <div className="onboarding-container">
      <h2 className="onboarding-section-title">Project Resources & Deliverables</h2>

      <div className="onboarding-deliverables-grid">
        <a href="/images/case-studies/Onboarding.pdf" download className="onboarding-deliverable-card">
          <div className="onboarding-deliverable-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 2H6C5.44772 2 5 2.44772 5 3V21C5 21.5523 5.44772 22 6 22H18C18.5523 22 19 21.5523 19 21V9H13V2Z" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <polyline points="13 2 13 9 19 9" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h4 className="onboarding-deliverable-title">Onboarding Case Study</h4>
          <p className="onboarding-deliverable-description">Complete product strategy, user research, journey mapping, and onboarding framework.</p>
          <span className="onboarding-deliverable-action">Download PDF →</span>
        </a>

        <div className="onboarding-deliverable-card">
          <div className="onboarding-deliverable-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 17L12 3L18 17M12 3L6 17M18 17L12 3M3 20H21" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="8" y1="13" x2="16" y2="13" stroke="#FF5722" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <h4 className="onboarding-deliverable-title">Customer Journey Map</h4>
          <p className="onboarding-deliverable-description">Visual mapping of Buyer, Seller, and Delivery Partner journeys, including stages, emotions, pain points, and opportunities.</p>
        </div>

        <div className="onboarding-deliverable-card">
          <div className="onboarding-deliverable-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 7V12L16 14" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 14L6 18" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h4 className="onboarding-deliverable-title">Product Management Artifacts</h4>
          <p className="onboarding-deliverable-description">Key product deliverables including the PRD, product roadmap, prioritization framework, supporting metrics, and success measurement.</p>
        </div>
      </div>
    </div>
  </section>
);
