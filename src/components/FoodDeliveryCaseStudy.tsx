import React from 'react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { useScrollToTop } from '../hooks/useScrollToTop';
import '../styles/food-delivery-case-study.css';

export const FoodDeliveryCaseStudy: React.FC = () => {
  useScrollToTop();

  return (
    <div className="food-delivery-case-study">
      <div className="food-delivery-nav-wrapper">
        <Navigation />
      </div>

      {/* Section 1: Hero */}
      <FoodDeliveryHero />

      {/* Section 2: Executive Summary */}
      <FoodDeliveryExecutiveSummary />

      {/* Section 3: Problem Statement */}
      <FoodDeliveryProblemStatement />

      {/* Section 4: Opportunity Statement */}
      <FoodDeliveryOpportunityStatement />

      {/* Section 5: Market Opportunity */}
      <FoodDeliveryMarketOpportunity />

      {/* Section 6: Impact of Not Solving */}
      <FoodDeliveryImpactAnalysis />

      {/* Section 7: Behavioral Personas */}
      <FoodDeliveryPersonas />

      {/* Section 8: Assumptions and Hypotheses */}
      <FoodDeliveryHypotheses />

      {/* Section 9: Customer Journey Map */}
      <FoodDeliveryJourneyMap />

      {/* Section 10: Proposed Product Approach */}
      <FoodDeliveryProposedApproach />

      {/* Section 11: Product Strategy and Solutions */}
      <FoodDeliveryProductStrategy />

      {/* Section 12: Future-State Experience */}
      <FoodDeliveryFutureState />

      {/* Section 13: Success Measurement */}
      <FoodDeliverySuccessMeasurement />

      {/* Section 14: Product Roadmap */}
      <FoodDeliveryRoadmap />

      {/* Section 15: Risks and Trade-offs */}
      <FoodDeliveryRisks />

      {/* Section 16: Conclusion */}
      <FoodDeliveryConclusion />

      {/* Section 17: Deliverables */}
      <FoodDeliveryDeliverables />

      <Footer />
    </div>
  );
};

// Section 1: Hero
const FoodDeliveryHero: React.FC = () => (
  <section className="food-delivery-hero">
    <div className="food-delivery-hero-content">
      <span className="food-delivery-hero-label">PRODUCT MANAGEMENT CASE STUDY</span>
      <h1 className="food-delivery-hero-title">Food Delivery App – Declining Repeat Orders</h1>
      <p className="food-delivery-hero-subtitle">Turning First-Time Customers into Repeat Customers</p>
      
      <div className="food-delivery-hero-overview">
        <p className="food-delivery-hero-description">
          The food delivery app experienced strong customer acquisition growth, but repeat order conversion declined. This case study explores the root causes and proposes product interventions to improve 30-day second-order rates and build sustainable customer retention.
        </p>
        
        <div className="food-delivery-hero-metrics">
          <div className="food-delivery-metric">
            <span className="food-delivery-metric-label">New Customer Acquisition</span>
            <span className="food-delivery-metric-value">+25%</span>
          </div>
          <div className="food-delivery-metric">
            <span className="food-delivery-metric-label">First-Time Orders</span>
            <span className="food-delivery-metric-value">+30%</span>
          </div>
          <div className="food-delivery-metric">
            <span className="food-delivery-metric-label">30-Day Second-Order Rate</span>
            <span className="food-delivery-metric-value">42% → 34%</span>
          </div>
          <div className="food-delivery-metric">
            <span className="food-delivery-metric-label">Target</span>
            <span className="food-delivery-metric-value">Recover toward 42%</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Section 2: Executive Summary
const FoodDeliveryExecutiveSummary: React.FC = () => (
  <section className="food-delivery-section food-delivery-executive-summary">
    <div className="food-delivery-container">
      <h2 className="food-delivery-section-title">Executive Summary</h2>
      
      <div className="food-delivery-summary-content">
        <p>
          The food delivery app has experienced strong customer acquisition growth over the last six months, with new customer acquisition increasing by 25% and first-time orders increasing by 30%. However, the 30-day second-order rate has declined from 42% to 34%, indicating that acquisition growth is not translating into repeat customer behavior.
        </p>

        <p>
          The decline is particularly noticeable among customers who placed their first order using promotional discounts. At the same time, customer support has reported an increase in complaints related to delivery delays and food quality, suggesting potential gaps in the first-order experience.
        </p>

        <p>
          Although leadership has proposed introducing a loyalty or subscription program to increase repeat orders, the underlying reasons for declining retention must first be investigated. The product strategy will focus on identifying customer pain points, validating the key causes of non-repeat behavior, and prioritizing solutions that improve the customer experience and encourage sustainable repeat ordering.
        </p>

        <p className="food-delivery-summary-highlight">
          <strong>Primary Objective:</strong> Improve the 30-day second-order rate while reducing dependency on promotional discounts and building long-term customer retention.
        </p>
      </div>
    </div>
  </section>
);

// Section 3: Problem Statement
const FoodDeliveryProblemStatement: React.FC = () => (
  <section className="food-delivery-section food-delivery-problem-statement">
    <div className="food-delivery-container">
      <h2 className="food-delivery-section-title">Problem Statement</h2>
      
      <div className="food-delivery-problem-content">
        <p>
          Over the last six months, new customer acquisition has increased by 25% and first-time orders by 30%, but the 30-day second-order rate has declined from 42% to 34%. The decline is more noticeable among customers acquired through promotional discounts, alongside increasing complaints about delivery delays and food quality. The underlying reasons for declining repeat orders remain unclear, and a loyalty program may not address the root cause.
        </p>

        <div className="food-delivery-core-problem">
          <h3>Core Problem</h3>
          <p>
            The food delivery app is struggling to convert first-time customers into repeat customers within 30 days, despite strong acquisition growth.
          </p>
        </div>

        <div className="food-delivery-central-questions">
          <h3>Central Questions</h3>
          <ul>
            <li>Why are customers not placing a second order within 30 days?</li>
            <li>Is the decline driven by promotional discount dependency or a poor first-order experience?</li>
            <li>What product interventions can encourage customers to reorder and improve retention?</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

// Section 4: Opportunity Statement
const FoodDeliveryOpportunityStatement: React.FC = () => (
  <section className="food-delivery-section food-delivery-opportunity">
    <div className="food-delivery-container">
      <h2 className="food-delivery-section-title">Opportunity Statement</h2>
      
      <div className="food-delivery-opportunity-content">
        <p>
          There is an opportunity for the food delivery app to increase 30-day second-order conversion by understanding and addressing the barriers that prevent first-time customers from ordering again.
        </p>

        <p>
          By understanding why customers do not order again after their first purchase, identify the main problems and build features that encourage them to return. These problems may include delayed deliveries, inconsistent food quality, high prices without discounts, or a lack of relevant reminders and recommendations.
        </p>

        <p>
          Rather than immediately introducing a loyalty or subscription program, the app can focus on delivering a reliable first-order experience, improving perceived value, and providing relevant reasons for customers to return.
        </p>

        <div className="food-delivery-opportunity-highlight">
          <strong>Opportunity:</strong> Turn more first-time customers into repeat customers by improving the first-order experience and creating sustainable value that encourages customers to reorder without relying heavily on promotional discounts.
        </div>
      </div>
    </div>
  </section>
);

// Section 5: Market Opportunity
const FoodDeliveryMarketOpportunity: React.FC = () => (
  <section className="food-delivery-section food-delivery-market-opportunity">
    <div className="food-delivery-container">
      <h2 className="food-delivery-section-title">Market Opportunity</h2>
      
      <p className="food-delivery-section-intro">
        India's online food delivery market was approximately ₹80,000 crore in FY2025, with a projected market of ₹1.7–2.2 lakh crore by Swiggy FY2030.
      </p>

      <div className="food-delivery-market-table">
        <div className="food-delivery-market-row">
          <div className="food-delivery-market-cell-label">TAM – Total Addressable Market</div>
          <div className="food-delivery-market-cell-value">₹80,000 crore</div>
          <div className="food-delivery-market-cell-note">India's online food delivery market in FY2025</div>
        </div>
        <div className="food-delivery-market-row">
          <div className="food-delivery-market-cell-label">SAM – Serviceable Addressable Market</div>
          <div className="food-delivery-market-cell-value">₹56,000–64,000 crore</div>
          <div className="food-delivery-market-cell-note">The portion of the total Indian food delivery market the app can serve, assuming coverage across the top 60 cities</div>
        </div>
        <div className="food-delivery-market-row">
          <div className="food-delivery-market-cell-label">SOM – Serviceable Obtainable Market</div>
          <div className="food-delivery-market-cell-value">Recover the 8-percentage-point decline</div>
          <div className="food-delivery-market-cell-note">Convert existing first-time customers into repeat customers within the app's serviceable market, improving retention and repeat-order revenue</div>
        </div>
      </div>

      <div className="food-delivery-leakage-analysis">
        <h3>Estimated Preventable Repeat-Customer Leakage</h3>
        
        <div className="food-delivery-leakage-note">
          <p>
            <strong>Assumptions (Illustrative Estimates):</strong> These calculations represent potential customer leakage based on the 8-percentage-point decline in 30-day second-order rates. The actual revenue impact must be calculated using company data for first-time customer volume and average order value.
          </p>
        </div>

        <div className="food-delivery-leakage-scenarios">
          <div className="food-delivery-scenario">
            <div className="food-delivery-scenario-volume">100,000 first-time customers</div>
            <div className="food-delivery-scenario-loss">8,000 potential lost repeat customers</div>
          </div>
          <div className="food-delivery-scenario">
            <div className="food-delivery-scenario-volume">500,000 first-time customers</div>
            <div className="food-delivery-scenario-loss">40,000 potential lost repeat customers</div>
          </div>
          <div className="food-delivery-scenario">
            <div className="food-delivery-scenario-volume">1,000,000 first-time customers</div>
            <div className="food-delivery-scenario-loss">80,000 potential lost repeat customers</div>
          </div>
        </div>

        <p className="food-delivery-leakage-explanation">
          The 8-percentage-point decline represents a potential loss of repeat customers. The actual preventable revenue leakage must be calculated using the company's first-time customer volume, average order value, and subsequent ordering behavior.
        </p>
      </div>
    </div>
  </section>
);

// Section 6: Impact of Not Solving
const FoodDeliveryImpactAnalysis: React.FC = () => (
  <section className="food-delivery-section food-delivery-impact-analysis">
    <div className="food-delivery-container">
      <h2 className="food-delivery-section-title">Impact of NOT Solving This</h2>
      
      <div className="food-delivery-impact-grid">
        <div className="food-delivery-impact-column">
          <h3>Customer Impact</h3>
          <ul>
            <li>Reduced confidence in ordering again</li>
            <li>Frustration due to delivery delays and food-quality issues</li>
            <li>Continued dependence on discounts for perceived value</li>
            <li>Difficulty finding reliable, good-value meals</li>
            <li>Reduced trust in the app after a poor first order</li>
          </ul>
        </div>

        <div className="food-delivery-impact-column">
          <h3>Business Impact</h3>
          <ul>
            <li>Lower repeat-order revenue</li>
            <li>Increased customer support and complaint-handling costs</li>
            <li>Higher promotional spending and lower profitability</li>
            <li>Increased customer churn and reduced retention</li>
            <li>Lower customer lifetime value and higher customer acquisition costs</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

// Section 7: Behavioral Personas
const FoodDeliveryPersonas: React.FC = () => {
  const personas = [
    {
      name: 'The Discount-Driven Customer',
      subtitle: 'The Deal Seeker',
      icon: '🎯',
      behavior: 'Places a first order mainly to take advantage of a promotional discount and may not return when the discount expires.',
      motivation: 'Saving money',
      painPoint: '"I ordered because of the discount. Without another offer, I don\'t feel the need to order again."',
      needs: [
        'Affordable meals and transparent pricing',
        'Relevant offers based on ordering behavior',
        'Clear value without depending on discounts'
      ],
      opportunity: 'Personalized value-for-money recommendations and targeted second-order offers'
    },
    {
      name: 'The Experience-Frustrated Customer',
      subtitle: 'The Disappointed Customer',
      icon: '⚠️',
      behavior: 'Completes a first order but may hesitate to order again after delivery delays or disappointing food quality.',
      motivation: 'Reliability and trust',
      painPoint: '"If my first order was disappointing, how can I trust the app to deliver a better experience next time?"',
      needs: [
        'Reliable delivery estimates and timely updates',
        'Useful dish-level ratings and recent customer feedback',
        'Easy reporting and tracking of order issues'
      ],
      opportunity: 'More transparent delivery tracking, trustworthy food-quality signals, and an accessible in-app issue-resolution flow'
    },
    {
      name: 'The Value-Conscious Customer',
      subtitle: 'The Smart Spender',
      icon: '💰',
      behavior: 'Compares meal prices, delivery charges, and alternatives before deciding whether another order is worthwhile.',
      motivation: 'Value for money',
      painPoint: '"The total cost is too high for what I\'m getting. I can find a better option elsewhere."',
      needs: [
        'Transparent total pricing before checkout',
        'Affordable meal options and relevant combos',
        'Convenient discovery of suitable meals'
      ],
      opportunity: 'Budget-based meal discovery, clear fee breakdowns, and relevant meal recommendations'
    },
    {
      name: 'The Potential Repeat Customer',
      subtitle: 'The Habit-Ready Customer',
      icon: '⭐',
      behavior: 'Has a positive first-order experience but has not yet developed a habit of ordering through the app.',
      motivation: 'Convenience',
      painPoint: '"I liked my first order, but I don\'t have a strong reason to come back to this app."',
      needs: [
        'Easy reordering of previous meals',
        'Relevant restaurant and dish recommendations',
        'Timely reminders based on their preferences'
      ],
      opportunity: 'One-tap reordering, personalized recommendations, and contextual reorder reminders'
    }
  ];

  return (
    <section className="food-delivery-section food-delivery-personas">
      <div className="food-delivery-container">
        <h2 className="food-delivery-section-title">Behavioral User Personas</h2>
        
        <div className="food-delivery-personas-grid">
          {personas.map((persona, idx) => (
            <div key={idx} className="food-delivery-persona-card">
              <div className="food-delivery-persona-header">
                <div className="food-delivery-persona-icon">{persona.icon}</div>
                <div className="food-delivery-persona-title">
                  <h3 className="food-delivery-persona-name">{persona.name}</h3>
                  <span className="food-delivery-persona-subtitle">{persona.subtitle}</span>
                </div>
              </div>

              <div className="food-delivery-persona-content">
                <div className="food-delivery-persona-left">
                  <div className="food-delivery-persona-section">
                    <h4>Behavior</h4>
                    <p>{persona.behavior}</p>
                  </div>

                  <div className="food-delivery-persona-section">
                    <h4>Primary Motivation</h4>
                    <p>{persona.motivation}</p>
                  </div>
                </div>

                <div className="food-delivery-persona-right">
                  <div className="food-delivery-persona-section">
                    <h4>Pain Point</h4>
                    <p className="food-delivery-persona-pain-point">{persona.painPoint}</p>
                  </div>

                  <div className="food-delivery-persona-section">
                    <h4>Needs</h4>
                    <ul>
                      {persona.needs.map((need, i) => (
                        <li key={i}>{need}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="food-delivery-persona-section">
                <h4>Product Opportunity</h4>
                <p>{persona.opportunity}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Section 8: Hypotheses
const FoodDeliveryHypotheses: React.FC = () => {
  const hypotheses = [
    {
      num: '1',
      assumption: 'The app may not provide sufficient reasons for customers to return after their first order.',
      keyAssumption: 'Customers need relevant reasons and convenient ways to reorder.',
      hypothesis: 'Personalized recommendations and easy reorder options may increase the 30-day second-order rate.',
      validation: 'A/B test personalized recommendations and reorder features against the existing experience.',
      success: 'Increased 30-day second-order rate and reorder conversion.'
    },
    {
      num: '2',
      assumption: 'Promotional discounts may be the primary motivation for some first-time customers.',
      keyAssumption: 'Discount-driven customers may perceive insufficient value without offers.',
      hypothesis: 'Relevant value-based recommendations and targeted offers may improve repeat ordering without heavy discounts.',
      validation: 'Compare repeat-order rates across promotional and non-promotional customer cohorts.',
      success: 'Reduced retention gap between the two cohorts and lower discount dependency.'
    },
    {
      num: '3',
      assumption: 'Delivery delays may negatively affect customers\' willingness to reorder.',
      keyAssumption: 'Customers value reliable delivery information and predictable arrival times.',
      hypothesis: 'More accurate ETAs and proactive delay notifications may improve customer confidence and repeat ordering.',
      validation: 'A/B test improved ETA communication and track delivery-related complaints and repeat orders.',
      success: 'Increased repeat-order rate and reduced delivery-related complaints.'
    },
    {
      num: '4',
      assumption: 'Customers may struggle to identify consistently good-quality food.',
      keyAssumption: 'Customers use ratings and reviews to assess food quality before ordering.',
      hypothesis: 'Surfacing recent dish-level ratings and relevant quality feedback may increase repeat ordering confidence.',
      validation: 'Test enhanced dish-level ratings and feedback visibility; compare conversion and repeat-order behavior.',
      success: 'Increased repeat ordering and improved customer ratings for the discovery experience.'
    },
    {
      num: '5',
      assumption: 'Customers may perceive the total cost as too high without promotional discounts.',
      keyAssumption: 'Transparent pricing and affordable alternatives can improve perceived value.',
      hypothesis: 'Highlighting budget-friendly meals and clear total costs may increase repeat-order conversion.',
      validation: 'A/B test budget-based meal discovery and clearer total-price displays.',
      success: 'Increased repeat-order conversion and reduced checkout abandonment.'
    },
    {
      num: '6',
      assumption: 'Customers may forget about the app or lack a convenient reason to reorder.',
      keyAssumption: 'Timely, relevant reminders can encourage customers to return.',
      hypothesis: 'Contextual reorder reminders based on previous orders may increase the 30-day second-order rate.',
      validation: 'A/B test contextual reorder reminders against the existing post-order engagement experience.',
      success: 'Increased reminder-to-order conversion and improved 30-day second-order rate.'
    }
  ];

  return (
    <section className="food-delivery-section food-delivery-hypotheses">
      <div className="food-delivery-container">
        <div className="food-delivery-hypotheses-header">
          <h2 className="food-delivery-section-title">Assumptions and Hypotheses</h2>
        </div>
        
        <p className="food-delivery-section-intro">
          A clean, modern matrix table with interactive row highlighting. Hover over any row to highlight all columns with a subtle orange accent.
        </p>

        <div className="food-delivery-hypotheses-table-wrapper">
          <table className="food-delivery-hypotheses-table">
            <thead>
              <tr>
                <th className="food-delivery-hypotheses-col-num">#</th>
                <th>Current System Assumption</th>
                <th>Key Assumption</th>
                <th className="food-delivery-hypotheses-col-hypothesis">Hypothesis</th>
                <th>Validation Approach</th>
                <th>Success Signal</th>
              </tr>
            </thead>
            <tbody>
              {hypotheses.map((h, idx) => (
                <tr key={idx}>
                  <td className="food-delivery-hypotheses-col-num">{h.num}</td>
                  <td>{h.assumption}</td>
                  <td>{h.keyAssumption}</td>
                  <td className="food-delivery-hypotheses-col-hypothesis">{h.hypothesis}</td>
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

// Section 9: Customer Journey Map
const FoodDeliveryJourneyMap: React.FC = () => (
  <section className="food-delivery-section food-delivery-journey-map">
    <div className="food-delivery-container">
      <h2 className="food-delivery-section-title">Customer Journey Map</h2>
      
      <p className="food-delivery-section-intro">
        The customer journey spans five key stages, from initial discovery through repeat order and retention. Each stage presents distinct customer emotions, pain points, and opportunities for intervention.
      </p>

      <div className="food-delivery-journey-image-container">
        <img
          src="/images/case-studies/Food delivery/image1.png"
          alt="Customer Journey Map showing five stages: Discovery & First Order, Delivery Experience, Post-Order Experience, Reorder Decision, and Repeat Order & Retention"
          className="food-delivery-journey-image"
        />
      </div>

      <div className="food-delivery-journey-stages">
        <h3>Journey Stages</h3>
        <p className="food-delivery-journey-stages-intro">A directional flow that emphasizes progression across the customer journey.</p>
        <div className="food-delivery-journey-stages-list">
          <div className="food-delivery-journey-stage food-delivery-journey-stage-chevron food-delivery-journey-stage-1">
            <span className="food-delivery-stage-number">1</span>
            <svg className="food-delivery-stage-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            <span className="food-delivery-stage-name">Discovery & First Order</span>
          </div>
          <div className="food-delivery-journey-stage food-delivery-journey-stage-chevron">
            <span className="food-delivery-stage-number">2</span>
            <svg className="food-delivery-stage-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="6" cy="17" r="2"></circle>
              <circle cx="18" cy="17" r="2"></circle>
              <path d="M5 17H2l2-7h8"></path>
              <path d="M10 17v-5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v5"></path>
              <path d="M11 7h4v3h-4z"></path>
              <path d="M20 10l2-3"></path>
            </svg>
            <span className="food-delivery-stage-name">Delivery Experience</span>
          </div>
          <div className="food-delivery-journey-stage food-delivery-journey-stage-chevron">
            <span className="food-delivery-stage-number">3</span>
            <svg className="food-delivery-stage-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"></path>
              <path d="M9 7h6"></path>
              <path d="M9 11h6"></path>
              <path d="M9 15h6"></path>
            </svg>
            <span className="food-delivery-stage-name">Post-Order Experience</span>
          </div>
          <div className="food-delivery-journey-stage food-delivery-journey-stage-chevron">
            <span className="food-delivery-stage-number">4</span>
            <svg className="food-delivery-stage-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M1 4v6h6"></path>
              <path d="M23 20v-6h-6"></path>
              <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path>
            </svg>
            <span className="food-delivery-stage-name">Reorder Decision</span>
          </div>
          <div className="food-delivery-journey-stage food-delivery-journey-stage-chevron food-delivery-journey-stage-last">
            <span className="food-delivery-stage-number">5</span>
            <svg className="food-delivery-stage-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            <span className="food-delivery-stage-name">Repeat Order & Retention</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Section 10: Proposed Product Approach (Abbreviated for space - full version continues)
const FoodDeliveryProposedApproach: React.FC = () => (
  <section className="food-delivery-section food-delivery-proposed-approach">
    <div className="food-delivery-container">
      <h2 className="food-delivery-section-title">Proposed Product Approach</h2>
      
      <p className="food-delivery-section-intro">
        The following seven intervention areas address key barriers to repeat ordering, organized by customer journey stage and product priority.
      </p>

      <div className="food-delivery-interventions">
        <div className="food-delivery-intervention-card">
          <div className="food-delivery-intervention-number">01</div>
          <h3>First Order & Promotion</h3>
          <p>Personalize meal discovery by budget and preferences; display total pricing clearly and provide targeted second-order offers.</p>
        </div>

        <div className="food-delivery-intervention-card">
          <div className="food-delivery-intervention-number">02</div>
          <h3>Delivery Experience</h3>
          <p>Provide live tracking, dynamically updated ETAs, proactive delay alerts, and clear delivery-status explanations.</p>
        </div>

        <div className="food-delivery-intervention-card">
          <div className="food-delivery-intervention-number">03</div>
          <h3>Food-Quality Discovery</h3>
          <p>Show dish-level ratings, recent verified reviews, customer photos, and quality-related review filters.</p>
        </div>

        <div className="food-delivery-intervention-card">
          <div className="food-delivery-intervention-number">04</div>
          <h3>Post-Order Support</h3>
          <p>Build an in-app issue centre with guided issue categories, order-linked reporting, status tracking, and clear next steps.</p>
        </div>

        <div className="food-delivery-intervention-card">
          <div className="food-delivery-intervention-number">05</div>
          <h3>Reorder Convenience</h3>
          <p>Create a reorder hub featuring previous orders, one-tap reordering, saved favourites, availability checks, and suitable alternatives.</p>
        </div>

        <div className="food-delivery-intervention-card">
          <div className="food-delivery-intervention-number">06</div>
          <h3>Re-engagement</h3>
          <p>Introduce behaviour-based reorder reminders, personalized meal suggestions, frequency controls, and relevant value-based offers.</p>
        </div>

        <div className="food-delivery-intervention-card">
          <div className="food-delivery-intervention-number">07</div>
          <h3>Repeat Order & Retention</h3>
          <p>Build comprehensive retention analytics, predictive churn models, and adaptive engagement strategies.</p>
        </div>
      </div>
    </div>
  </section>
);

// Section 11: Product Strategy and Solutions
const FoodDeliveryProductStrategy: React.FC = () => (
  <section className="food-delivery-section food-delivery-product-strategy">
    <div className="food-delivery-container">
      <h2 className="food-delivery-section-title">Product Strategy and Solutions</h2>
      
      <p className="food-delivery-section-intro">
        The proposed product strategy focuses on seven key solution areas to improve repeat ordering and reduce discount dependency.
      </p>

      <div className="food-delivery-solutions-grid">
        <div className="food-delivery-solution">
          <h3>Personalized Meal Discovery</h3>
          <p>Recommend meals based on user budget, dietary preferences, previous orders, and delivery location.</p>
        </div>

        <div className="food-delivery-solution">
          <h3>Transparent Pricing</h3>
          <p>Display itemized food costs, delivery charges, taxes, and total price at every stage of the ordering journey.</p>
        </div>

        <div className="food-delivery-solution">
          <h3>Live Delivery Tracking and ETA Updates</h3>
          <p>Provide real-time partner location updates, dynamically updated ETAs, and proactive delay notifications.</p>
        </div>

        <div className="food-delivery-solution">
          <h3>Dish-Level Ratings and Reviews</h3>
          <p>Surface recent verified reviews, customer photos, and quality ratings for individual menu items.</p>
        </div>

        <div className="food-delivery-solution">
          <h3>In-App Issue Reporting</h3>
          <p>Build a guided issue-reporting flow with order-linked reports, resolution tracking, and clear next steps.</p>
        </div>

        <div className="food-delivery-solution">
          <h3>One-Tap Reordering</h3>
          <p>Allow customers to quickly reorder exact previous meals or discover similar alternatives from their favorite restaurants.</p>
        </div>

        <div className="food-delivery-solution">
          <h3>Personalized Reorder Reminders</h3>
          <p>Send contextual reminders based on order history, frequency patterns, and customer preferences with frequency controls.</p>
        </div>

        <div className="food-delivery-solution">
          <h3>Retention Analytics Dashboard</h3>
          <p>Monitor 30-day second-order rates, repeat-order revenue, discount dependency, and churn predictors by customer cohort.</p>
        </div>
      </div>

      <p className="food-delivery-solution-note">
        <strong>Note:</strong> These are proposed solutions. Implementation and rollout will depend on prioritization, technical feasibility, and validation results.
      </p>
    </div>
  </section>
);

// Section 12: Future-State Experience
const FoodDeliveryFutureState: React.FC = () => (
  <section className="food-delivery-section food-delivery-future-state">
    <div className="food-delivery-container">
      <div className="food-delivery-future-state-header">
        <h2 className="food-delivery-section-title">Future-State Experience</h2>
      </div>
      
      <p className="food-delivery-section-intro">
        The following represents the envisioned future state of the app after all proposed solutions are implemented and validated.
      </p>

      <div className="food-delivery-future-state-subsections">
        <div className="food-delivery-future-subsection">
          <div className="food-delivery-future-subsection-header">
            <div className="food-delivery-future-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </div>
            <div className="food-delivery-future-header-content">
              <h3>A. Personalized Reorder Experience</h3>
              <p>Improve reorder speed, convenience, and relevance.</p>
            </div>
          </div>
          <div className="food-delivery-future-features">
            <div className="food-delivery-future-feature">
              <div className="food-delivery-future-feature-number">01</div>
              <div className="food-delivery-future-feature-content">
                <h4>Previous Orders</h4>
                <p>Quick access to meal history with ratings, delivery information, and reorder readiness.</p>
              </div>
            </div>
            <div className="food-delivery-future-feature">
              <div className="food-delivery-future-feature-number">02</div>
              <div className="food-delivery-future-feature-content">
                <h4>One-Tap Reorder</h4>
                <p>Instantly reorder previous meals with saved preferences, delivery address, and payment method.</p>
              </div>
            </div>
            <div className="food-delivery-future-feature">
              <div className="food-delivery-future-feature-number">03</div>
              <div className="food-delivery-future-feature-content">
                <h4>Personalized Recommendations</h4>
                <p>Discover similar meals and new restaurants based on taste, budget, and ordering patterns.</p>
              </div>
            </div>
            <div className="food-delivery-future-feature">
              <div className="food-delivery-future-feature-number">04</div>
              <div className="food-delivery-future-feature-content">
                <h4>Transparent Pricing</h4>
                <p>All costs displayed clearly—no surprises during checkout or delivery.</p>
              </div>
            </div>
            <div className="food-delivery-future-feature">
              <div className="food-delivery-future-feature-number">05</div>
              <div className="food-delivery-future-feature-content">
                <h4>Relevant Reminders</h4>
                <p>Timely notifications that encourage reordering without overwhelming the customer.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="food-delivery-future-subsection">
          <div className="food-delivery-future-subsection-header">
            <div className="food-delivery-future-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v6m0 6v6M3 12h6m6 0h6"></path>
                <path d="M5.64 5.64l4.24 4.24m5.44 0l4.24-4.24M5.64 18.36l4.24-4.24m5.44 0l4.24 4.24"></path>
              </svg>
            </div>
            <div className="food-delivery-future-header-content">
              <h3>B. AI-Assisted Retention Layer</h3>
              <p>Leverage AI to personalize, engage, and retain customers.</p>
            </div>
          </div>
          <div className="food-delivery-future-features">
            <div className="food-delivery-future-feature">
              <div className="food-delivery-future-feature-number">01</div>
              <div className="food-delivery-future-feature-content">
                <h4>Personalized Meal Discovery</h4>
                <p>AI learns individual taste preferences and suggests meals that match past behavior and stated preferences.</p>
              </div>
            </div>
            <div className="food-delivery-future-feature">
              <div className="food-delivery-future-feature-number">02</div>
              <div className="food-delivery-future-feature-content">
                <h4>Delivery Updates</h4>
                <p>Proactive alerts for delays, with AI-generated alternative meal suggestions if delivery is delayed.</p>
              </div>
            </div>
            <div className="food-delivery-future-feature">
              <div className="food-delivery-future-feature-number">03</div>
              <div className="food-delivery-future-feature-content">
                <h4>Alternative Dish Recommendations</h4>
                <p>If a dish is unavailable, AI suggests the best alternatives based on customer preferences and past orders.</p>
              </div>
            </div>
            <div className="food-delivery-future-feature">
              <div className="food-delivery-future-feature-number">04</div>
              <div className="food-delivery-future-feature-content">
                <h4>Contextual Next-Best Actions</h4>
                <p>AI identifies the right moment and channel to re-engage customers—whether a reorder reminder, offer, or support escalation.</p>
              </div>
            </div>
            <div className="food-delivery-future-feature">
              <div className="food-delivery-future-feature-number">05</div>
              <div className="food-delivery-future-feature-content">
                <h4>Intelligent Support Guidance</h4>
                <p>AI-powered chat support and issue resolution suggestions to reduce friction and improve satisfaction.</p>
              </div>
            </div>
            <div className="food-delivery-future-feature">
              <div className="food-delivery-future-feature-number">06</div>
              <div className="food-delivery-future-feature-content">
                <h4>Adaptive Engagement</h4>
                <p>Communication frequency and style adapt based on user preferences and engagement patterns.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);;

// Section 13: Success Measurement
const FoodDeliverySuccessMeasurement: React.FC = () => (
  <section className="food-delivery-section food-delivery-success-measurement">
    <div className="food-delivery-container">
      <h2 className="food-delivery-section-title">Success Measurement</h2>
      
      <div className="food-delivery-north-star">
        <h3>North Star Metric: 30-Day Second-Order Rate</h3>
        
        <div className="food-delivery-north-star-definition">
          <p className="food-delivery-north-star-current">
            <strong>Current Baseline:</strong> 34%
          </p>
          <p className="food-delivery-north-star-target">
            <strong>Previous Baseline / Target:</strong> 42%
          </p>
        </div>

        <p className="food-delivery-north-star-description">
          The percentage of first-time customers who place a second order within 30 days of their first purchase. The goal is to recover the 8-percentage-point decline and return to the previous baseline of 42%.
        </p>
      </div>

      <div className="food-delivery-supporting-metrics">
        <h3>Supporting Metrics</h3>
        <p className="food-delivery-supporting-metrics-intro">Key performance indicators to track customer support efficiency and service quality.</p>
        
        <div className="food-delivery-metrics-list">
          <div className="food-delivery-metric-card food-delivery-metric-card-01">
            <div className="food-delivery-metric-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="21 8 21 21 3 21 3 10"></polyline>
                <path d="M23 3H1v5h22z"></path>
              </svg>
            </div>
            <h4>Reorder Conversion Rate</h4>
            <p>% of customers who reorder a previously ordered meal</p>
          </div>

          <div className="food-delivery-metric-card food-delivery-metric-card-02">
            <div className="food-delivery-metric-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="1"></circle>
                <path d="M12 2v8m0 2v8"></path>
                <path d="M5 12h4m2 0h4"></path>
              </svg>
            </div>
            <h4>Delivery-Related Complaint Rate</h4>
            <p>% of orders with delivery-delay or status-related complaints</p>
          </div>

          <div className="food-delivery-metric-card food-delivery-metric-card-03">
            <div className="food-delivery-metric-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
              </svg>
            </div>
            <h4>Food-Quality Complaint Rate</h4>
            <p>% of orders with food-quality or freshness-related complaints</p>
          </div>

          <div className="food-delivery-metric-card food-delivery-metric-card-04">
            <div className="food-delivery-metric-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <h4>Personalized Recommendation Conversion</h4>
            <p>% of customers who click and complete orders from recommendations</p>
          </div>

          <div className="food-delivery-metric-card food-delivery-metric-card-05">
            <div className="food-delivery-metric-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
              </svg>
            </div>
            <h4>Reorder Reminder-to-Order Conversion</h4>
            <p>% of reminder recipients who complete orders within 7 days</p>
          </div>

          <div className="food-delivery-metric-card food-delivery-metric-card-06">
            <div className="food-delivery-metric-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </div>
            <h4>Repeat-Order Rate Without Discounts</h4>
            <p>% of second orders placed without any promotional discount</p>
          </div>

          <div className="food-delivery-metric-card food-delivery-metric-card-07">
            <div className="food-delivery-metric-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="2" x2="12" y2="22"></line>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            </div>
            <h4>Contribution Margin Per Repeat Order</h4>
            <p>Average profit per repeat order after fulfillment and support costs</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Section 14: Product Roadmap
const FoodDeliveryRoadmap: React.FC = () => {
  const roadmapPhases = [
    {
      phase: 'Short-Term (0–6 months)',
      items: [
        'Enhanced meal discovery and budget-based filtering',
        'Live delivery tracking and ETA improvements',
        'Dish-level ratings and food-quality reviews',
        'In-app issue reporting and resolution tracking'
      ]
    },
    {
      phase: 'Mid-Term (6–12 months)',
      items: [
        'One-tap reordering and reorder hub',
        'Contextual reorder reminders and engagement campaigns',
        'Transparent pricing and fee breakdowns',
        'Repeat-order analytics and cohort insights'
      ]
    },
    {
      phase: 'Long-Term (12+ months)',
      items: [
        'AI-powered personalization and meal recommendations',
        'Predictive churn modeling and adaptive engagement',
        'Alternative dish suggestions during delays or unavailability',
        'Intelligent customer support and escalation'
      ]
    }
  ];

  return (
    <section className="food-delivery-section food-delivery-roadmap">
      <div className="food-delivery-container">
        <h2 className="food-delivery-section-title">Product Roadmap</h2>
        
        <p className="food-delivery-section-intro">
          The roadmap is organized into three phases, with priorities based on customer impact and implementation feasibility.
        </p>

        <div className="food-delivery-roadmap-phases">
          {roadmapPhases.map((roadmap, idx) => (
            <div key={idx} className="food-delivery-roadmap-phase">
              <h3>{roadmap.phase}</h3>
              <ul>
                {roadmap.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Section 15: Risks and Trade-offs
const FoodDeliveryRisks: React.FC = () => {
  const risks = [
    {
      num: '1',
      title: 'Over-Communication and Notification Fatigue',
      description: 'Excessive reorder reminders and engagement messages may annoy customers and increase opt-outs.',
      mitigation: 'Implement frequency controls, preference centers, and A/B test notification timing to optimize engagement without fatigue.'
    },
    {
      num: '2',
      title: 'Inaccurate Delivery ETAs',
      description: 'If ETAs are frequently inaccurate or delivery is consistently delayed, customers may lose confidence despite improved transparency.',
      mitigation: 'Invest in delivery partner routing optimization and partner feedback loops to improve ETA accuracy before full launch.'
    },
    {
      num: '3',
      title: 'Misleading Food-Quality Signals',
      description: 'If dish ratings are outdated or based on small sample sizes, they may mislead customers and damage trust.',
      mitigation: 'Require recent reviews (last 30 days), display sample sizes, and filter out reviews from infrequent ratings.'
    },
    {
      num: '4',
      title: 'Personalization Versus Customer Privacy',
      description: 'Detailed personalization requires extensive customer data collection, which may raise privacy concerns.',
      mitigation: 'Implement transparent data policies, provide clear opt-out mechanisms, and comply with regional data privacy regulations.'
    },
    {
      num: '5',
      title: 'Discount Dependency Versus Profitability',
      description: 'Aggressive discounts to drive repeat orders may cannibalize revenue and train customers to expect constant promotions.',
      mitigation: 'Monitor discount cost per incremental order and test value-based alternatives (quality, convenience) alongside targeted discounts.'
    },
    {
      num: '6',
      title: 'Self-Service Limitations',
      description: 'An in-app issue reporting flow may not resolve complex issues, leading to customer frustration and support escalation.',
      mitigation: 'Ensure seamless escalation to human support for unresolved issues, with clear expected resolution times.'
    },
    {
      num: '7',
      title: 'Feature Complexity Versus Usability',
      description: 'Adding too many features may overwhelm users and complicate the product experience.',
      mitigation: 'Prioritize features based on customer impact, test with users, and roll out incrementally with clear benefit communication.'
    }
  ];

  return (
    <section className="food-delivery-section food-delivery-risks">
      <div className="food-delivery-container">
        <h2 className="food-delivery-section-title">Risks and Trade-offs</h2>
        
        <p className="food-delivery-section-intro">
          The following risks and trade-offs must be carefully managed to ensure the product strategy delivers on its objectives.
        </p>

        <div className="food-delivery-risks-table-wrapper">
          <table className="food-delivery-risks-table">
            <thead>
              <tr>
                <th className="food-delivery-risks-col-num">#</th>
                <th>Risk / Trade-off</th>
                <th>Description</th>
                <th>Mitigation</th>
              </tr>
            </thead>
            <tbody>
              {risks.map((risk, idx) => (
                <tr key={idx}>
                  <td className="food-delivery-risks-col-num">{risk.num}</td>
                  <td className="food-delivery-risks-col-title">{risk.title}</td>
                  <td>{risk.description}</td>
                  <td>{risk.mitigation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

// Section 16: Conclusion
const FoodDeliveryConclusion: React.FC = () => (
  <section className="food-delivery-section food-delivery-conclusion">
    <div className="food-delivery-container">
      <h2 className="food-delivery-section-title">Conclusion</h2>
      
      <div className="food-delivery-conclusion-content">
        <p>
          The food delivery app faces a critical retention challenge: strong customer acquisition growth is not translating into repeat orders. The 30-day second-order rate has declined from 42% to 34%, indicating that first-time customers are not returning.
        </p>

        <p>
          The root causes are complex and require validation, but the evidence points to multiple barriers: delivery uncertainty, food-quality concerns, pricing transparency, discount dependency, and a lack of convenient reordering options. Each barrier presents a distinct product opportunity.
        </p>

        <p>
          Rather than introducing a loyalty program alone, the product strategy focuses on improving the core customer experience—reliable delivery, transparent pricing, quality assurance, and convenient reordering. By addressing these pain points, the app can build sustainable repeat ordering without increasing discount dependency.
        </p>

        <p>
          The proposed roadmap prioritizes high-impact, achievable solutions across three horizons: immediate improvements to discovery and tracking, mid-term conveniences like one-tap reordering, and long-term AI-assisted personalization. Success will be measured by recovery of the 30-day second-order rate toward the previous baseline of 42%.
        </p>

        <div className="food-delivery-conclusion-takeaway">
          <p>
            <strong>Product Management Takeaway:</strong> Retention is not built through promotions alone—it's built through trust, convenience, and consistent delivery of a compelling experience. By focusing on the first-order experience and removing friction from reordering, the app can recover lost customers and build long-term loyalty.
          </p>
        </div>
      </div>
    </div>
  </section>
);

// Section 17: Deliverables
const FoodDeliveryDeliverables: React.FC = () => (
  <section className="food-delivery-section food-delivery-deliverables">
    <div className="food-delivery-container">
      <h2 className="food-delivery-section-title">Project Deliverables</h2>

      <div className="food-delivery-deliverables-grid">
        <a href="/images/case-studies/FoodDelivery.pdf" download className="food-delivery-deliverable-card">
          <div className="food-delivery-deliverable-icon">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 4C10.9 4 10 4.9 10 6V42C10 43.1 10.9 44 12 44H36C37.1 44 38 43.1 38 42V14L28 4H12Z" fill="#ff6b35" stroke="#ff6b35" strokeWidth="1"/>
              <path d="M28 4V14H38" stroke="#ff6b35" strokeWidth="1" fill="none"/>
              <line x1="16" y1="24" x2="32" y2="24" stroke="white" strokeWidth="2"/>
              <line x1="16" y1="30" x2="32" y2="30" stroke="white" strokeWidth="2"/>
              <line x1="16" y1="36" x2="28" y2="36" stroke="white" strokeWidth="2"/>
            </svg>
          </div>
          <h4>Food Delivery Case Study</h4>
          <p>Complete product strategy, market research, customer insights, proposed solutions, and implementation roadmap</p>
          <span className="food-delivery-deliverable-cta">Download PDF →</span>
        </a>

        <div className="food-delivery-deliverable-card food-delivery-deliverable-info">
          <div className="food-delivery-deliverable-icon">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="6" y="8" width="24" height="20" rx="2" fill="#ff6b35" stroke="#ff6b35" strokeWidth="1"/>
              <rect x="12" y="18" width="24" height="20" rx="2" fill="#ff6b35" stroke="#ff6b35" strokeWidth="1" opacity="0.7"/>
              <rect x="18" y="28" width="24" height="12" rx="2" fill="#ff6b35" stroke="#ff6b35" strokeWidth="1" opacity="0.4"/>
            </svg>
          </div>
          <h4>Customer Journey Map</h4>
          <p>Visual representation of the five-stage customer journey from discovery through repeat order and retention, with key pain points and opportunities.</p>
        </div>

        <div className="food-delivery-deliverable-card food-delivery-deliverable-info">
          <div className="food-delivery-deliverable-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
              <path d="M9 2H7C5.89543 2 5 2.89543 5 4V20C5 21.1046 5.89543 22 7 22H17C18.1046 22 19 21.1046 19 20V9" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 2C9 0.895431 9.89543 0 11 0H13C14.1046 0 15 0.895431 15 2C15 3.10457 14.1046 4 13 4H11C9.89543 4 9 3.10457 9 2Z" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <polyline points="9 12 12 15 17 10" stroke="#FF5722" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h4>Product Management Artifacts</h4>
          <p>Market opportunity analysis, user personas, hypothesis framework, product interventions, success metrics, roadmap, and risk assessment.</p>
        </div>
      </div>
    </div>
  </section>
);
