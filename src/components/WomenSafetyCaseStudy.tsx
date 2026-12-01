import React from 'react';
import { Target, ShieldCheck, Lightbulb, ChartColumnIncreasing, Search, ClipboardCheck, MapPin, MessageSquare, PackageCheck, Star, Home, Package, Shield, Bell, CheckCircle, Flag, User, Send, Headphones, MessageCircle } from 'lucide-react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { useScrollToTop } from '../hooks/useScrollToTop';
import '../styles/women-safety-case-study.css';

export const WomenSafetyCaseStudy: React.FC = () => {
  useScrollToTop();
  
  return (
    <div className="women-safety-case-study">
      <div className="women-safety-nav-wrapper">
        <Navigation />
      </div>

      {/* Section 1: Hero */}
      <WomenSafetyHeroSection />

      {/* Section 2: Project Overview */}
      <WomenSafetyOverview />

      {/* Section 3: User Ecosystem */}
      <WomenSafetyEcosystem />

      {/* Section 4: Assumptions and Hypotheses */}
      <WomenSafetyHypotheses />

      {/* Section 5: Customer Journey Map */}
      <WomenSafetyJourneyMap />

      {/* Section 6: Discovery Framework */}
      <WomenSafetyDiscoveryFramework />

      {/* Section 7: Solution Strategy */}
      <WomenSafetySolutionStrategy />

      {/* Section 8: Risks and Trade-offs */}
      <WomenSafetyRisksTradeoffs />

      {/* Section 9: Success Measurement */}
      <WomenSafetyMetrics />

      {/* Section 10: Future State Roadmap */}
      <WomenSafetyRoadmap />

      {/* Section 11: User Flow and Wireframes */}
      <WomenSafetyWireframes />

      {/* Section 12: Future Vision */}
      <WomenSafetyFutureVision />

      {/* Section 13: Conclusion */}
      <WomenSafetyConclusion />

      <Footer />
    </div>
  );
};

// Section 1: Hero
const WomenSafetyHeroSection: React.FC = () => (
  <section className="women-safety-hero-fullwidth">
    {/* Background image is applied via CSS background-image */}
    
    {/* Gradient overlay for text contrast */}
    <div className="women-safety-hero-overlay"></div>

    {/* Content wrapper - positioned absolutely over background */}
    <div className="women-safety-hero-wrapper">
      <div className="women-safety-hero-content">
        {/* Case Study Label */}
        <span className="women-safety-hero-label">CASE STUDY 02</span>

        {/* Main Heading */}
        <h1 className="women-safety-hero-heading">
          <span>Making Food Delivery</span>
          <span className="women-safety-hero-highlight">Safer for Women</span>
        </h1>

        {/* Description */}
        <p className="women-safety-hero-description">
          Designing a safer, more transparent and supportive food delivery experience across the entire delivery ecosystem.
        </p>

        {/* Project Metadata */}
        <div className="women-safety-hero-metadata">
          <div className="women-safety-metadata-item">
            <span className="women-safety-metadata-label">Domain</span>
            <span className="women-safety-metadata-value">FoodTech</span>
          </div>
          <div className="women-safety-metadata-separator"></div>
          <div className="women-safety-metadata-item">
            <span className="women-safety-metadata-label">Project</span>
            <span className="women-safety-metadata-value">Product Improvement</span>
          </div>
          <div className="women-safety-metadata-separator"></div>
          <div className="women-safety-metadata-item">
            <span className="women-safety-metadata-label">Focus</span>
            <span className="women-safety-metadata-value">Women's Safety</span>
          </div>
          <div className="women-safety-metadata-separator"></div>
          <div className="women-safety-metadata-item">
            <span className="women-safety-metadata-label">Approach</span>
            <span className="women-safety-metadata-value">Discovery, Strategy, UX</span>
          </div>
          <div className="women-safety-metadata-separator"></div>
          <div className="women-safety-metadata-item">
            <span className="women-safety-metadata-label">Users</span>
            <span className="women-safety-metadata-value">Customers, Partners, Staff</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Section 2: Project Overview
const WomenSafetyOverview: React.FC = () => (
  <section className="women-safety-section women-safety-overview">
    <div className="women-safety-container">
      <h2 className="women-safety-section-title">Project Overview</h2>

      <div className="women-safety-overview-grid">
        <div className="women-safety-overview-card">
          <div className="women-safety-overview-icon-container">
            <Target className="women-safety-overview-icon" />
          </div>
          <h3 className="women-safety-overview-heading">Objective</h3>
          <p>
            The goal is to make food delivery safer for women by identifying key safety concerns across the ordering and delivery journey.
          </p>
          <p>
            The solution focuses on practical safety features that protect women customers and delivery partners while maintaining a smooth delivery experience.
          </p>
        </div>

        <div className="women-safety-overview-card">
          <div className="women-safety-overview-icon-container">
            <ShieldCheck className="women-safety-overview-icon" />
          </div>
          <h3 className="women-safety-overview-heading">Problem Statement</h3>
          <p>
            Women face unique safety concerns during food delivery, including privacy risks, uncertainty about driver identity, and limited support options when uncomfortable situations arise.
          </p>
        </div>

        <div className="women-safety-overview-card">
          <div className="women-safety-overview-icon-container">
            <Lightbulb className="women-safety-overview-icon" />
          </div>
          <h3 className="women-safety-overview-heading">Opportunity</h3>
          <p>
            Implement practical, context-aware safety features that provide women with preventive protection, reliable assistance, and transparent reporting mechanisms throughout the delivery journey.
          </p>
        </div>

        <div className="women-safety-overview-card">
          <div className="women-safety-overview-icon-container">
            <ChartColumnIncreasing className="women-safety-overview-icon" />
          </div>
          <h3 className="women-safety-overview-heading">Impact</h3>
          <p className="women-safety-impact-text">
            <strong>Customer Impact:</strong> Increased trust and confidence in using the platform.
            <br /><br />
            <strong>Business Impact:</strong> Higher retention, reduced churn, and market differentiation.
          </p>
        </div>
      </div>
    </div>
  </section>
);

// Section 3: User Ecosystem
const WomenSafetyEcosystem: React.FC = () => {
  const personas = [
    {
      title: 'Woman Customer',
      goal: 'Order food safely and receive it without concerns',
      concerns: 'Driver identity, delivery timing, isolated locations',
      needs: 'Identity verification, tracking, emergency support',
    },
    {
      title: 'Woman Delivery Partner',
      goal: 'Earn income safely while making deliveries',
      concerns: 'Customer behavior, dangerous areas, payment safety',
      needs: 'Customer verification, safe routes, support system',
    },
    {
      title: 'Woman Restaurant Owner / Manager',
      goal: 'Run operations efficiently with safe staff',
      concerns: 'Staff wellbeing, delivery safety, reputation',
      needs: 'Staff management tools, incident tracking',
    },
    {
      title: 'Woman Cook / Kitchen Staff',
      goal: 'Work in a safe environment',
      concerns: 'Workplace safety, incident response',
      needs: 'Support resources, incident reporting',
    },
    {
      title: 'Woman Restaurant Staff',
      goal: 'Support customers and drivers safely',
      concerns: 'Difficult interactions, escalation procedures',
      needs: 'Training, escalation tools, support protocols',
    },
  ];

  return (
    <section className="women-safety-section women-safety-ecosystem">
      <div className="women-safety-container">
        <h2 className="women-safety-section-title">User Ecosystem</h2>
        <p className="women-safety-section-intro">
          Safety concerns span across five key user groups in the food delivery ecosystem. Each group has distinct needs and safety priorities.
        </p>

        <div className="women-safety-personas-grid">
          {personas.map((persona, idx) => (
            <div key={idx} className="women-safety-persona-card">
              <h3 className="women-safety-persona-title">{persona.title}</h3>
              <div className="women-safety-persona-item">
                <span className="women-safety-persona-label">Goal</span>
                <p>{persona.goal}</p>
              </div>
              <div className="women-safety-persona-item">
                <span className="women-safety-persona-label">Safety Concerns</span>
                <p>{persona.concerns}</p>
              </div>
              <div className="women-safety-persona-item">
                <span className="women-safety-persona-label">Safety Needs</span>
                <p>{persona.needs}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Section 4: Assumptions and Hypotheses
const WomenSafetyHypotheses: React.FC = () => {
  const hypotheses = [
    {
      title: 'Easy-to-access safety tools will improve users\' sense of safety.',
      validation: ['User interviews', 'Usability testing', 'Prototype feedback'],
    },
    {
      title: 'Context-aware safety support can help users during risky situations.',
      validation: ['Scenario-based testing', 'User interviews', 'Journey mapping'],
    },
    {
      title: 'A simple reporting flow will increase safety-incident reporting.',
      validation: ['Prototype testing', 'Usability testing', 'User feedback'],
    },
    {
      title: 'Safety should be provided at different stages of the food-delivery journey, not just during an emergency.',
      validation: ['Journey mapping', 'User interviews', 'Scenario testing'],
    },
  ];

  return (
    <section className="women-safety-section women-safety-hypotheses">
      <div className="women-safety-container">
        <h2 className="women-safety-section-title">Assumptions & Hypotheses</h2>
        <p className="women-safety-section-intro">
          Our approach is grounded in four core hypotheses about how to make food delivery safer for women. Each hypothesis guides our solution design and validation strategy.
        </p>

        <div className="women-safety-hypotheses-grid">
          {hypotheses.map((h, idx) => (
            <div key={idx} className="women-safety-hypothesis-card">
              <h3 className="women-safety-hypothesis-title">{h.title}</h3>
              <div className="women-safety-hypothesis-validation">
                <span className="women-safety-validation-label">VALIDATION APPROACHES:</span>
                <ul className="women-safety-validation-list">
                  {h.validation.map((v, i) => (
                    <li key={i}>{v}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Section 5: Customer Journey Map
const WomenSafetyJourneyMap: React.FC = () => {
  const stages = [
    { 
      title: 'Discover & Explore', 
      description: 'Users browse restaurants and place orders with initial safety considerations.',
      icon: Search 
    },
    { 
      title: 'Order Confirmation', 
      description: 'Order placed and confirmed with delivery details and driver assignment.',
      icon: ClipboardCheck 
    },
    { 
      title: 'Order Tracking', 
      description: 'Real-time tracking provides visibility into driver location and estimated arrival.',
      icon: MapPin 
    },
    { 
      title: 'Delivery Interaction', 
      description: 'Critical moment when customer and delivery partner interact at the destination.',
      icon: MessageSquare 
    },
    { 
      title: 'Delivery Completion', 
      description: 'Order handed over and delivery marked complete.',
      icon: PackageCheck 
    },
    { 
      title: 'Post-Delivery', 
      description: 'Feedback collection and optional incident reporting mechanisms.',
      icon: Star 
    },
  ];

  return (
    <section className="women-safety-section women-safety-journey-map">
      <div className="women-safety-container">
        <h2 className="women-safety-section-title">Customer Journey Map</h2>
        <p className="women-safety-section-intro">
          The original customer journey map shows how safety considerations evolve across six key stages of the delivery experience: discovery, order confirmation, tracking, delivery interaction, completion, and post-delivery.
        </p>

        <div className="women-safety-image-container">
          <img
            src="/images/case-studies/womansafety/image1.png"
            alt="Customer Journey Map showing six stages: Discover & Explore, Order Confirmation, Order Tracking, Delivery Interaction, Delivery Completion, Post-Delivery"
            className="women-safety-diagram-image"
          />
        </div>

        <div className="women-safety-journey-stages">
          {stages.map((stage, idx) => {
            const IconComponent = stage.icon;
            return (
              <div key={idx} className="women-safety-stage">
                <div className="women-safety-stage-icon-container">
                  <IconComponent className="women-safety-stage-icon" />
                </div>
                <h4 className="women-safety-stage-title">{stage.title}</h4>
                <p>{stage.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Section 6: Discovery Framework
const WomenSafetyDiscoveryFramework: React.FC = () => {
  const phases = [
    {
      stage: 'Before Delivery',
      phase: '1. Before Delivery',
      currentState: 'User places order with minimal safety context',
      emotion: 'Cautious, hopeful',
      insight: 'First opportunity to establish trust through transparency',
      assumption: 'Users want to verify driver details before delivery',
      hypothesis: 'Early verification will reduce anxiety',
      approach: 'Display verified driver profile with ratings and history',
      metrics: 'Driver profile view rate, verification confidence score',
      outcome: '+15% delivery confidence',
      stageGroup: 'before',
      isFirstInGroup: true,
    },
    {
      stage: 'Before Delivery',
      phase: '2. During Delivery',
      currentState: 'User waiting for driver with limited tracking transparency',
      emotion: 'Uncertain, alert',
      insight: 'Real-time information reduces anxiety and empowers decision-making',
      assumption: 'Live location tracking improves sense of control',
      hypothesis: 'Live tracking will increase in-delivery confidence',
      approach: 'Live tracking with estimated arrival, driver photo, vehicle details',
      metrics: 'Live tracking engagement rate, real-time updates viewed',
      outcome: '+20% safety perception',
      stageGroup: 'during',
      isFirstInGroup: true,
    },
    {
      stage: 'During Delivery',
      phase: '3. Delivery Interaction',
      currentState: 'Direct interaction without built-in safety mechanisms',
      emotion: 'Alert, cautious',
      insight: 'Interaction point requires pre-established communication protocols',
      assumption: 'Masked calls prevent unwanted contact escalation',
      hypothesis: 'Communication masking will enable safer interactions',
      approach: 'Masked calls, in-app messaging, photo confirmation',
      metrics: 'Masked call usage rate, escalation incident reduction',
      outcome: '+18% interaction comfort',
      stageGroup: 'during',
      isFirstInGroup: false,
    },
    {
      stage: 'During Delivery',
      phase: '4. Delivery Completion',
      currentState: 'Order handover with no safety confirmation mechanism',
      emotion: 'Alert, cautious',
      insight: 'Handover confirmation creates accountability',
      assumption: 'Photo-based handover ensures transparency',
      hypothesis: 'Photo confirmation will reduce disputes',
      approach: 'Photo timestamp-based delivery confirmation',
      metrics: 'Completion rate with safety summary',
      outcome: '+25% overall trust',
      stageGroup: 'during',
      isFirstInGroup: false,
    },
    {
      stage: 'After Delivery',
      phase: '5. Post-Delivery',
      currentState: 'No immediate reporting mechanism for concerning incidents',
      emotion: 'Reflective, potentially distressed',
      insight: 'Post-delivery support allows users to report and get help',
      assumption: 'Easy reporting increases incident documentation',
      hypothesis: 'Confidential reporting will improve safety data',
      approach: 'Simple reporting flow, support options, incident tracking',
      metrics: 'Report initiation rate, incident documentation',
      outcome: '+25% incident reporting',
      stageGroup: 'after',
      isFirstInGroup: true,
    },
    {
      stage: 'After Delivery',
      phase: '6. Restaurant Pickup',
      currentState: 'Restaurant staff may not have safety protocols for verification',
      emotion: 'Professional, cautious',
      insight: 'Verification at pickup ensures only authorized drivers collect orders',
      assumption: 'Restaurant staff need tools to verify drivers',
      hypothesis: 'Driver verification at pickup prevents order misdelivery',
      approach: 'QR code verification, driver ID display, staff training',
      metrics: 'Verification compliance rate, misdelivery incidents',
      outcome: '+30% verification compliance',
      stageGroup: 'after',
      isFirstInGroup: false,
    },
    {
      stage: 'After Delivery',
      phase: '7. Delivery Partner Experience',
      currentState: 'Limited tools for personal safety during deliveries',
      emotion: 'Professional, alert',
      insight: 'Delivery partners need protection and support mechanisms',
      assumption: 'SOS and emergency features protect delivery partners',
      hypothesis: 'Emergency tools will empower delivery partner safety',
      approach: 'SOS button, emergency contact, incident reporting',
      metrics: 'SOS activation rate, emergency response time',
      outcome: '+22% partner safety confidence',
      stageGroup: 'after',
      isFirstInGroup: false,
    },
    {
      stage: 'After Delivery',
      phase: '8. After Delivery',
      currentState: 'No follow-up on safety or feedback',
      emotion: 'Calm, reflective',
      insight: 'Post-delivery feedback closes the safety loop',
      assumption: 'Users will share safety feedback if prompted',
      hypothesis: 'Feedback after delivery improves safety over time',
      approach: 'Feedback after delivery, improve safety over time',
      metrics: 'Feedback response rate, repeat usage',
      outcome: '+18% actionable feedback',
      stageGroup: 'after',
      isFirstInGroup: false,
    },
  ];

  return (
    <section className="women-safety-section women-safety-discovery">
      <div className="women-safety-container">
        <h2 className="women-safety-section-title">Discovery Framework</h2>
        <p className="women-safety-section-intro">
          Our discovery identified eight critical phases in the safety journey. Each phase has distinct safety concerns, opportunities, and proposed improvements.
        </p>

        <div className="women-safety-discovery-table-wrapper">
          <table className="women-safety-discovery-table">
            <thead>
              <tr>
                <th>Phase</th>
                <th>Current State</th>
                <th>Emotion</th>
                <th>Product Insight</th>
                <th>Key Assumption</th>
                <th>Hypothesis</th>
                <th>Proposed Approach</th>
                <th>Validation Metrics</th>
                <th>Expected Outcome</th>
              </tr>
            </thead>
            <tbody>
              {phases.map((phase, idx) => (
                <tr 
                  key={idx} 
                  className={`women-safety-discovery-row women-safety-row-${phase.stageGroup} ${phase.isFirstInGroup ? 'women-safety-first-in-group' : ''}`}
                >
                  <td className="women-safety-phase-cell">{phase.phase}</td>
                  <td>{phase.currentState}</td>
                  <td>{phase.emotion}</td>
                  <td>{phase.insight}</td>
                  <td>{phase.assumption}</td>
                  <td>{phase.hypothesis}</td>
                  <td>{phase.approach}</td>
                  <td>{phase.metrics}</td>
                  <td className="women-safety-outcome">{phase.outcome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="women-safety-discovery-note">
          <p>
            <strong>Note:</strong> Expected outcomes represent proposed improvements based on the discovery and research. These are not measured results from an existing implementation.
          </p>
        </div>
      </div>
    </section>
  );
};

// Section 7: Solution Strategy
const WomenSafetySolutionStrategy: React.FC = () => {
  const capabilities = [
    {
      title: 'Verified Delivery Partners',
      description: 'Identity verification, background checks, and driver ratings provide transparency and build trust.',
    },
    {
      title: 'Masked Calls and In-App Chat',
      description: 'Communication masking prevents unwanted contact while maintaining emergency accessibility.',
    },
    {
      title: 'Live Tracking and Safe Handover',
      description: 'Real-time location visibility and confirmation-based handover reduce uncertainty and disputes.',
    },
    {
      title: 'SOS and Emergency Help',
      description: 'One-tap emergency access to support and emergency contacts in critical situations.',
    },
    {
      title: 'Easy and Confidential Reporting',
      description: 'Simple, non-judgmental incident reporting with privacy protection and support options.',
    },
    {
      title: 'Continuous Monitoring and Action',
      description: 'Proactive incident tracking, pattern detection, and timely support interventions.',
    },
  ];

  return (
    <section className="women-safety-section women-safety-solution">
      <div className="women-safety-container">
        <h2 className="women-safety-section-title">Solution Strategy</h2>
        <p className="women-safety-section-intro">
          The solution is built on six core safety capabilities that work together to provide preventive protection, reliable assistance, and transparent reporting throughout the delivery experience.
        </p>

        <div className="women-safety-capabilities-grid">
          {capabilities.map((cap, idx) => (
            <div key={idx} className="women-safety-capability-card">
              <div className="women-safety-capability-number">{String(idx + 1).padStart(2, '0')}</div>
              <h3 className="women-safety-capability-title">{cap.title}</h3>
              <p>{cap.description}</p>
            </div>
          ))}
        </div>

        <div className="women-safety-solution-highlight">
          <h3>Contextual Safety Support: The Quick-Win</h3>
          <p>
            Implementing contextual safety features—like safety tips, emergency contact reminders, and instant support access—as a foundation for broader safety improvements. This quick-win provides immediate value while paving the way for comprehensive safety features.
          </p>
        </div>
      </div>
    </section>
  );
};

// Section 8: Risks and Trade-offs
const WomenSafetyRisksTradeoffs: React.FC = () => {
  const tradeoffs = [
    {
      no: '01',
      title: 'False Safety Reports',
      impact: 'False reports can waste resources and reduce credibility of safety mechanisms.',
      mitigation: 'Verification processes, pattern detection, and user education to distinguish legitimate concerns from frivolous reports.',
    },
    {
      no: '02',
      title: 'Privacy Concerns',
      impact: 'Tracking and data collection may raise privacy concerns among users.',
      mitigation: 'Data minimization, clear consent, and transparent privacy controls with easy data management options.',
    },
    {
      no: '03',
      title: 'Emergency Feature Misuse',
      impact: 'SOS features could be misused for non-emergency situations or as an attack tool.',
      mitigation: 'Multi-step confirmation, misuse detection, and account action for repeated abuse.',
    },
    {
      no: '04',
      title: 'Driver–Customer Friction',
      impact: 'Excessive safety measures might create friction and slow down the delivery flow.',
      mitigation: 'Design a balanced verification and handover flow that prioritizes safety without adding unnecessary steps.',
    },
    {
      no: '05',
      title: 'Low Feature Awareness',
      impact: 'Users might not discover or use available safety features, reducing their impact.',
      mitigation: 'In-app education, contextual prompts, and onboarding highlights for key safety features.',
    },
    {
      no: '06',
      title: 'Delayed Support Response',
      impact: 'Slow support response times during critical situations can lower user trust.',
      mitigation: 'Priority handling for SOS cases, auto-escalation, and clear response time SLAs.',
    },
    {
      no: '07',
      title: 'Higher Operational Cost',
      impact: 'Additional verification, monitoring, and support can increase platform operational costs.',
      mitigation: 'Use automation, risk-based checks, and scalable support processes to keep costs efficient.',
    },
    {
      no: '08',
      title: 'Impact on Delivery Efficiency',
      impact: 'Extra safety steps may increase delivery time and affect operational efficiency.',
      mitigation: 'Keep safety checks lightweight, optimize the flow, and continuously monitor impact on delivery timelines.',
    },
  ];

  return (
    <section className="women-safety-section women-safety-risks">
      <div className="women-safety-container">
        <h2 className="women-safety-section-title">Risks & Trade-offs</h2>
        <p className="women-safety-section-intro">
          Implementing comprehensive safety features introduces potential risks and trade-offs. Our mitigation strategies address each concern while maintaining platform usability.
        </p>

        <div className="women-safety-risks-table-wrapper">
          <table className="women-safety-risks-table">
            <thead>
              <tr>
                <th>No.</th>
                <th>Trade-off</th>
                <th>Impact</th>
                <th>Mitigation</th>
              </tr>
            </thead>
            <tbody>
              {tradeoffs.map((tradeoff, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'women-safety-risks-row-even' : 'women-safety-risks-row-odd'}>
                  <td className="women-safety-risks-no">
                    <span className="women-safety-risks-badge">{tradeoff.no}</span>
                  </td>
                  <td className="women-safety-risks-title">{tradeoff.title}</td>
                  <td>{tradeoff.impact}</td>
                  <td>{tradeoff.mitigation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

// Section 9: Success Measurement
const WomenSafetyMetrics: React.FC = () => {
  const metrics = [
    'Reduction in reported safety incidents',
    'Average safety response time',
    'Safety concern reporting completion rate',
    'Safety complaint resolution rate',
    'Safety feature usage rate',
    'Safety alert engagement rate',
    'Repeat safety complaint reduction',
    'Post-incident safety confidence score',
  ];

  return (
    <section className="women-safety-section women-safety-metrics">
      <div className="women-safety-container">
        <h2 className="women-safety-section-title">Success Measurement</h2>

        <div className="women-safety-north-star">
          <h3 className="women-safety-north-star-label">North Star Metric</h3>
          <div className="women-safety-north-star-card">
            <p className="women-safety-north-star-title">Safety Complaint Resolution Rate</p>
            <p className="women-safety-north-star-definition">
              Percentage of reported safety complaints resolved within the defined service-level timeframe.
            </p>
          </div>
        </div>

        <div className="women-safety-supporting-metrics">
          <h3 className="women-safety-metrics-title">Supporting Metrics</h3>
          <div className="women-safety-metrics-grid">
            {metrics.map((metric, idx) => (
              <div key={idx} className="women-safety-metric-item">
                <span className="women-safety-metric-number">{String(idx + 1).padStart(2, '0')}</span>
                <p>{metric}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="women-safety-metrics-note">
          <p>
            <strong>Note:</strong> These metrics represent proposed measurement approaches. Actual performance data will be collected after implementation.
          </p>
        </div>
      </div>
    </section>
  );
};

// Section 10: Future State Roadmap
const WomenSafetyRoadmap: React.FC = () => {
  const roadmap = [
    {
      title: 'Short-Term',
      timeframe: '(0–6 Months)',
      items: ['Verified details', 'SOS', 'Masked calls'],
    },
    {
      title: 'Mid-Term',
      timeframe: '(6–12 Months)',
      items: ['Live tracking', 'Reporting', 'Escalation'],
    },
    {
      title: 'Long-Term',
      timeframe: '(12+ Months)',
      items: ['Risk detection', 'Safety analytics', 'Proactive safety'],
    },
  ];

  return (
    <section className="women-safety-section women-safety-roadmap">
      <div className="women-safety-container">
        <h2 className="women-safety-section-title">Future State Roadmap</h2>
        <p className="women-safety-section-intro">
          Our roadmap is structured across three horizons to progressively build safety capabilities from foundational features to advanced intelligence systems.
        </p>

        <div className="women-safety-roadmap-timeline">
          {roadmap.map((phase, idx) => (
            <div key={idx} className="women-safety-roadmap-card">
              <h3 className="women-safety-roadmap-title">
                {phase.title}
              </h3>
              <p className="women-safety-roadmap-timeframe">{phase.timeframe}</p>
              <div className="women-safety-roadmap-divider"></div>
              <ul className="women-safety-roadmap-items">
                {phase.items.map((item, i) => (
                  <li key={i}>
                    <span className="women-safety-roadmap-checkmark">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Section 11: User Flow and Wireframes
const WomenSafetyWireframes: React.FC = () => {
  const flowStages = [
    'Browse & Place Order',
    'Order Confirmed',
    'Track Delivery',
    'Open Safety Corner',
    'Use SOS / Emergency Help OR Report a Safety Issue',
    'Track Report Status & Get Support',
    'Delivery Completed & Share Feedback',
  ];

  return (
    <section className="women-safety-section women-safety-wireframes">
      <div className="women-safety-container">
        <h2 className="women-safety-section-title">User Flow & Wireframes</h2>
        <p className="women-safety-section-intro">
          The original user flow demonstrates how safety features integrate into the core delivery experience. The 12 wireframe screens show the key touchpoints where safety is prioritized.
        </p>

        <div className="women-safety-user-flow">
          {flowStages.map((stage, idx) => (
            <div key={idx} className="women-safety-flow-item">
              <div className={idx === 4 ? 'women-safety-flow-step women-safety-flow-step-highlighted' : 'women-safety-flow-step'}>
                {stage}
              </div>
              {idx < flowStages.length - 1 && (
                <div className="women-safety-flow-arrow">→</div>
              )}
            </div>
          ))}
        </div>

        <div className="women-safety-image-container">
          <img
            src="/images/case-studies/womansafety/image2.png"
            alt="User Flow and Wireframes showing 12 key screens: Home, Order Confirmed, Out for Delivery, Safety Corner, SOS/Emergency Help, SOS Confirmation, Report a Safety Issue, Add Details, Report Submitted, Support Status, In-App Chat Support, Delivery Completed"
            className="women-safety-diagram-image"
          />
        </div>

        <div className="women-safety-wireframes-legend">
          <h3 className="women-safety-key-screens-title">Key Screens</h3>
          <p className="women-safety-key-screens-description">A set of 12 core screens that bring together ordering, real-time safety, emergency help and support in one seamless experience.</p>
          <div className="women-safety-key-screens-grid">
            {[
              { num: '1', title: 'Home', icon: 'Home' },
              { num: '2', title: 'Order Confirmed', icon: 'Package' },
              { num: '3', title: 'Out for Delivery', icon: 'MapPin' },
              { num: '4', title: 'Safety Corner', icon: 'Shield' },
              { num: '5', title: 'SOS / Emergency Help', icon: 'Bell' },
              { num: '6', title: 'SOS Confirmation', icon: 'CheckCircle' },
              { num: '7', title: 'Report a Safety Issue', icon: 'Flag' },
              { num: '8', title: 'Add Details', icon: 'User' },
              { num: '9', title: 'Report Submitted', icon: 'Send' },
              { num: '10', title: 'Support Status', icon: 'Headphones' },
              { num: '11', title: 'In-App Chat Support', icon: 'MessageCircle' },
              { num: '12', title: 'Delivery Completed', icon: 'Home' },
            ].map((screen) => (
              <div key={screen.num} className="women-safety-key-screen-card">
                <div className="women-safety-key-screen-icon-container">
                  {screen.icon === 'Home' && <Home size={32} />}
                  {screen.icon === 'Package' && <Package size={32} />}
                  {screen.icon === 'MapPin' && <MapPin size={32} />}
                  {screen.icon === 'Shield' && <Shield size={32} />}
                  {screen.icon === 'Bell' && <Bell size={32} />}
                  {screen.icon === 'CheckCircle' && <CheckCircle size={32} />}
                  {screen.icon === 'Flag' && <Flag size={32} />}
                  {screen.icon === 'User' && <User size={32} />}
                  {screen.icon === 'Send' && <Send size={32} />}
                  {screen.icon === 'Headphones' && <Headphones size={32} />}
                  {screen.icon === 'MessageCircle' && <MessageCircle size={32} />}
                </div>
                <h4 className="women-safety-key-screen-number">{screen.num}</h4>
                <p className="women-safety-key-screen-name">{screen.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Section 12: Future Vision
const WomenSafetyFutureVision: React.FC = () => {
  const futureCapabilities = [
    {
      title: 'Personalized Safety Guidance',
      description: 'AI-driven recommendations tailored to individual user preferences and delivery context.',
    },
    {
      title: 'Contextual Safety Actions',
      description: 'Smart prompts and interventions triggered by delivery conditions and user behavior patterns.',
    },
    {
      title: 'Proactive Safety Alerts',
      description: 'Predictive alerts that identify potential safety concerns before they escalate.',
    },
    {
      title: 'Intelligent Support Escalation',
      description: 'Automated escalation to specialized teams based on incident severity and category.',
    },
    {
      title: 'Continuous Improvement',
      description: 'Machine learning models that evolve safety strategies based on incident data and outcomes.',
    },
  ];

  return (
    <section className="women-safety-section women-safety-future-vision">
      <div className="women-safety-container">
        <h2 className="women-safety-section-title">Future Vision: AI-Assisted Safety Support</h2>
        <p className="women-safety-section-intro women-safety-future-vision-intro">
          As the platform matures, artificial intelligence and machine learning can enhance safety capabilities with personalized guidance, proactive detection, and intelligent support systems. This vision represents a future-state concept, not an implemented feature.
        </p>

        <div className="women-safety-future-capabilities-grid">
          {futureCapabilities.map((cap, idx) => (
            <div key={idx} className="women-safety-future-capability-card">
              <h3 className="women-safety-future-capability-title">{cap.title}</h3>
              <div className="women-safety-future-capability-divider"></div>
              <p>{cap.description}</p>
            </div>
          ))}
        </div>

        <div className="women-safety-future-vision-note">
          <p>
            <strong>Concept Status:</strong> This future vision represents aspirational capabilities under consideration for long-term development. These features are not currently implemented.
          </p>
        </div>
      </div>
    </section>
  );
};

// Section 13: Conclusion
const WomenSafetyConclusion: React.FC = () => (
  <section className="women-safety-section women-safety-conclusion">
    <div className="women-safety-container">
      <h2 className="women-safety-section-title">Conclusion</h2>

      <div className="women-safety-conclusion-content">
        <p>
          <strong>The Core Problem:</strong> The challenge is not simply the lack of safety features, but the uncertainty, privacy concerns, and difficulty accessing support that women may experience during food delivery.
        </p>

        <p>
          <strong>The Opportunity:</strong> We have the opportunity to transform the delivery experience into a customer-centric safety system that provides preventive protection, reliable assistance, and transparent reporting.
        </p>

        <p>
          By implementing practical safety capabilities—from verified delivery partners to emergency support—we can create an ecosystem where women feel secure, supported, and in control throughout their delivery experience.
        </p>

        <div className="women-safety-conclusion-takeaway">
          <p>
            <strong>Product Management Takeaway:</strong> Effective safety features are not about adding more tools; they're about understanding the emotional and practical needs of users, designing for preventive protection, and building trust through transparency and responsive support. The goal is to make safety invisible—so integrated into the experience that users feel naturally protected.
          </p>
        </div>
      </div>

      <div className="women-safety-deliverables">
        <h3 className="women-safety-deliverables-title">Project Deliverables</h3>
        <div className="women-safety-deliverables-grid">
          <a href="/images/case-studies/WomenSafety.pdf" download className="women-safety-deliverable-card">
            <div className="women-safety-deliverable-icon">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 4C10.9 4 10 4.9 10 6V42C10 43.1 10.9 44 12 44H36C37.1 44 38 43.1 38 42V14L28 4H12Z" fill="#ff6b35" stroke="#ff6b35" strokeWidth="1"/>
                <path d="M28 4V14H38" stroke="#ff6b35" strokeWidth="1" fill="none"/>
                <line x1="16" y1="24" x2="32" y2="24" stroke="white" strokeWidth="2"/>
                <line x1="16" y1="30" x2="32" y2="30" stroke="white" strokeWidth="2"/>
                <line x1="16" y1="36" x2="28" y2="36" stroke="white" strokeWidth="2"/>
              </svg>
            </div>
            <h4>Women Safety Case Study</h4>
            <p>Complete product strategy, research insights, safety framework, and implementation roadmap</p>
            <span className="women-safety-deliverable-cta">Download PDF →</span>
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default WomenSafetyCaseStudy;
