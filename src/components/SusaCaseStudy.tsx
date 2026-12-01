import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell } from 'lucide-react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { useScrollToTop } from '../hooks/useScrollToTop';
import '../styles/susa-case-study.css';

export const SusaCaseStudy: React.FC = () => {
  useScrollToTop();
  
  return (
    <div className="susa-case-study">
      <div className="susa-nav-wrapper">
        <Navigation />
      </div>

      {/* Section 1: Hero */}
      <SusaHeroSection />

      {/* Section 2: Business Overview */}
      <SusaBusinessOverview />

      {/* Section 3: Research & Insights */}
      <SusaResearchSection />

      {/* Section 4: Market Analysis */}
      <SusaMarketAnalysis />

      {/* Section 5: Product Strategy */}
      <SusaProductStrategy />

      {/* Section 6: Customer Journey */}
      <SusaCustomerJourney />

      {/* Section 7: MVP Scope */}
      <SusaMVPScope />

      {/* Section 8: Wireframes */}
      <SusaWireframes />

      {/* Section 9: Metrics */}
      <SusaMetrics />

      {/* Section 10: Risks */}
      <SusaRisks />

      {/* Section 11: Financial Impact */}
      <SusaFinancialImpact />

      {/* Section 12: Strategic Vision */}
      <SusaStrategicVision />

      {/* Section 13: Deliverables */}
      <SusaDeliverables />

      <Footer />
    </div>
  );
};

// Section 1: Hero
const SusaHeroSection: React.FC = () => (
  <section className="susa-hero">
    <Link to="/" className="susa-back-link-hero">
      ← Back to Portfolio
    </Link>
    <div className="susa-hero-left">
      <span className="susa-hero-label">SUSA Case Study</span>
      <h1 className="susa-hero-title">
        Real Taste.<br />Real Nourishment.
      </h1>
      <p className="susa-hero-description">
        A Product Management case study on transforming traditional South Indian food into a customer-centric meal subscription platform.
      </p>
      <div className="susa-hero-tags">
        <span className="susa-tag">Product Strategy</span>
        <span className="susa-tag">MVP</span>
        <span className="susa-tag">User Research</span>
      </div>
    </div>
  </section>
);

// Section 2: Business Overview
const SusaBusinessOverview: React.FC = () => (
  <section className="susa-section susa-business-overview">
    <div className="susa-container">
      <h2 className="susa-section-title">The Problem & Opportunity</h2>
      
      <div className="susa-overview-grid">
        <div className="susa-overview-card susa-problem">
          <div className="susa-overview-header">
            <div className="susa-overview-icon">
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 20h20L12 2Z" />
                <path d="M12 9v4" />
                <circle cx="12" cy="17" r="0.5" fill="currentColor" />
              </svg>
            </div>
            <h3 className="susa-overview-heading">The Problem</h3>
          </div>
          <p>Urban consumers in Chennai struggle to find meals that are simultaneously <strong>healthy, tasty, and affordable</strong>.</p>
          <ul className="susa-overview-list">
            <li>Healthy meals are perceived as bland or expensive</li>
            <li>Convenient options lack nutritional balance</li>
            <li>Busy lifestyles prevent home cooking</li>
            <li>Limited regional alternatives</li>
          </ul>
          <div className="susa-overview-decoration"></div>
        </div>

        <div className="susa-overview-card susa-opportunity">
          <div className="susa-overview-header">
            <div className="susa-overview-icon">
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="6" />
                <circle cx="12" cy="12" r="2" fill="currentColor" />
              </svg>
            </div>
            <h3 className="susa-overview-heading">The Opportunity</h3>
          </div>
          <p>Bridge the gap for professionals seeking convenient, nutritious South Indian meals that are authentic and affordable.</p>
          <ul className="susa-overview-list">
            <li>Subscription model for recurring revenue</li>
            <li>Regional flavours with wholesome ingredients</li>
            <li>Flexible meal plans at accessible prices</li>
            <li>Target: Professionals, fitness enthusiasts, people away from home</li>
          </ul>
          <div className="susa-overview-decoration"></div>
        </div>
      </div>
    </div>
  </section>
);

// Section 3: Research & Insights
const SusaResearchSection: React.FC = () => (
  <section className="susa-section susa-research">
    <div className="susa-container">
      <h2 className="susa-section-title">Research & Customer Insights</h2>

      {/* Market Research Framework */}
      <div className="susa-subsection">
        <h3 className="susa-subsection-title">Market Research Framework</h3>
        <div className="susa-research-grid">
          {[
            { 
              area: 'Target Audience', 
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              ),
              finding: 'Working professionals, fitness-conscious individuals, people living away from home in Chennai' 
            },
            { 
              area: 'Customer Needs', 
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              ),
              finding: 'Healthy, tasty, and affordable everyday meals' 
            },
            { 
              area: 'Pain Points', 
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3.05h16.94a2 2 0 0 0 1.71-3.05L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              ),
              finding: 'Healthy food perception as bland/expensive; lack of time for cooking' 
            },
            { 
              area: 'Market Trends', 
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 17" />
                  <polyline points="17 6 23 6 23 12" />
                </svg>
              ),
              finding: 'Growing interest in convenient meals, nutrition, and traditional grains' 
            },
            { 
              area: 'Competitor Landscape', 
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <g>
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                  </g>
                </svg>
              ),
              finding: 'Home-style meal services, tiffin providers, healthy food brands, delivery platforms' 
            },
            { 
              area: 'Market Gap', 
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              ),
              finding: 'Limited options balancing taste + nutrition + affordability + convenience' 
            },
          ].map((item, idx) => (
            <div key={idx} className="susa-research-item">
              <div className="susa-research-icon">{item.icon}</div>
              <h4 className="susa-research-label">{item.area}</h4>
              <p className="susa-research-finding">{item.finding}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Competitor Analysis */}
      <div className="susa-subsection">
        <h3 className="susa-subsection-title">Competitive Landscape</h3>
        <div className="susa-competitors-table">
          <div className="susa-competitor-row susa-competitor-header">
            <div className="susa-competitor-cell">Competitor</div>
            <div className="susa-competitor-cell">Offering & Pricing</div>
            <div className="susa-competitor-cell">Strengths</div>
            <div className="susa-competitor-cell">SUSA Opportunity</div>
          </div>
          {[
            { name: 'Seeds Lifestyle', pricing: '₹339–₹393/meal', strength: 'Structured plans, trial options', opportunity: 'Affordable regional meals' },
            { name: 'Crook Junk', pricing: '₹249/day', strength: 'Nutrition-focused, fitness-oriented', opportunity: 'Traditional South Indian alternatives' },
            { name: 'Shree Annam Foods', pricing: '₹4,999+/month', strength: 'Traditional, specialized diets', opportunity: 'Better affordability & flexibility' },
            { name: 'Satti Kulambu Cloud Kitchen', pricing: '₹999–₹3,600/month', strength: 'Traditional, value-focused', opportunity: 'Nutrition + taste + value balance' },
            { name: 'SUSA (Proposed)', pricing: 'TBD', strength: 'Regional, wholesome, flexible', opportunity: 'Healthy + tasty + affordable (all three)', isSusa: true },
          ].map((item, idx) => (
            <div key={idx} className={`susa-competitor-row ${item.isSusa ? 'susa-susa-row' : ''}`}>
              <div className="susa-competitor-cell susa-competitor-name">
                {item.isSusa && (
                  <svg className="susa-leaf-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                  </svg>
                )}
                {item.name}
              </div>
              <div className="susa-competitor-cell">{item.pricing}</div>
              <div className="susa-competitor-cell">{item.strength}</div>
              <div className="susa-competitor-cell">{item.opportunity}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Customer Personas */}
      <div className="susa-subsection">
        <h3 className="susa-subsection-title">Customer Personas</h3>
        <div className="susa-personas-grid">
          {[
            {
              name: 'The Fitness Tracker',
              subtitle: 'Nutrition-focused',
              behavior: 'Tracks daily calories, protein, macronutrients',
              need: 'Meals with reliable nutritional information',
              solution: 'Display calories, protein, portion details per meal',
              icon: (
                <Dumbbell size={28} stroke="#409F70" strokeWidth={2} />
              )
            },
            {
              name: 'The Health-Conscious Eater',
              subtitle: 'Prevention-focused',
              behavior: 'Checks ingredients, cooking methods, food quality',
              need: 'Balanced, nutritious meals that taste good',
              solution: 'Tasty regional meals with wholesome ingredients',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              )
            },
            {
              name: 'The Diet-Restricted Customer',
              subtitle: 'Condition-focused',
              behavior: 'Monitors food intake due to health conditions',
              need: 'Suitable meals with ingredient transparency',
              solution: 'Clearly labelled options with ingredient details',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3.05h16.94a2 2 0 0 0 1.71-3.05L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              )
            },
            {
              name: 'The Busy Convenience Seeker',
              subtitle: 'Time-focused',
              behavior: 'Orders regularly; cooking takes too much time',
              need: 'Reliable, ready-to-eat meals delivered conveniently',
              solution: 'Flexible subscriptions, reliable delivery, simple selection',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="1" />
                  <circle cx="19" cy="12" r="1" />
                  <circle cx="5" cy="12" r="1" />
                </svg>
              )
            },
            {
              name: 'The Homesick Regional Food Lover',
              subtitle: 'Comfort-focused',
              behavior: 'Prefers South Indian flavours; depends on outside food',
              need: 'Convenient meals that feel like home cooking',
              solution: 'Familiar regional dishes at affordable prices',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              )
            },
          ].map((persona, idx) => (
            <div key={idx} className="susa-persona-card">
              <div className="susa-persona-header">
                <div className="susa-persona-icon">{persona.icon}</div>
                <div className="susa-persona-content">
                  <h4 className="susa-persona-name">{persona.name}</h4>
                  <p className="susa-persona-subtitle">{persona.subtitle}</p>
                </div>
              </div>
              <div className="susa-persona-detail">
                <strong>Behavior:</strong> {persona.behavior}
              </div>
              <div className="susa-persona-detail">
                <strong>Need:</strong> {persona.need}
              </div>
              <div className="susa-persona-solution">
                <strong>SUSA Solution:</strong> {persona.solution}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// Section 4: Market Analysis
const SusaMarketAnalysis: React.FC = () => (
  <section className="susa-section susa-market-analysis">
    <div className="susa-container">
      <h2 className="susa-section-title">Market & Financial Opportunity</h2>

      {/* TAM/SAM/SOM */}
      <div className="susa-subsection">
        <h3 className="susa-subsection-title">Market Sizing (TAM/SAM/SOM)</h3>
        <div className="susa-market-funnel">
          {[
            {
              tier: 'TAM',
              title: 'Total Addressable Market',
              customers: '3,00,000',
              calculation: '3,00,000 × ₹3,000/month',
              value: '₹108 crore/year',
              description: 'All potential customers across Chennai',
              color: 'tam'
            },
            {
              tier: 'SAM',
              title: 'Serviceable Available Market',
              customers: '60,000',
              calculation: '60,000 × ₹3,000/month',
              value: '₹21.6 crore/year',
              description: 'Customers in target delivery areas',
              color: 'sam'
            },
            {
              tier: 'SOM',
              title: 'Serviceable Obtainable Market',
              customers: '600',
              calculation: '600 × ₹3,000/month',
              value: '₹2.16 crore/year',
              description: '1% SAM capture (MVP target)',
              color: 'som'
            },
          ].map((item, idx) => (
            <div key={idx} className={`susa-market-card susa-market-${item.color}`}>
              <div className="susa-market-tier">{item.tier}</div>
              <h4 className="susa-market-title">{item.title}</h4>
              <div className="susa-market-customers">{item.customers}</div>
              <p className="susa-market-label">Potential Customers</p>
              <div className="susa-market-calculation">{item.calculation}</div>
              <div className="susa-market-value">{item.value}</div>
              <p className="susa-market-description">{item.description}</p>
            </div>
          ))}
        </div>
        <p className="susa-market-assumption">
          <strong>Assumption:</strong> ₹3,000 average monthly subscription per customer. These are preliminary estimates that require customer validation.
        </p>
      </div>

      {/* Revenue Impact */}
      <div className="susa-subsection">
        <h3 className="susa-subsection-title">Revenue Impact & Preventable Leakage</h3>
        <div className="susa-revenue-cards">
          <div className="susa-revenue-item">
            <h4>Performing Subscriber</h4>
            <div className="susa-revenue-value">₹36,000</div>
            <p className="susa-revenue-label">Annual revenue per subscriber (₹3,000 × 12 months)</p>
          </div>
          <div className="susa-revenue-item susa-revenue-warning">
            <h4>Preventable Revenue Loss</h4>
            <div className="susa-revenue-scenarios">
              <div className="susa-scenario">
                <span className="susa-scenario-label">15 cancellations:</span>
                <span className="susa-scenario-value">₹5.4 lakh/year</span>
              </div>
              <div className="susa-scenario">
                <span className="susa-scenario-label">30 cancellations:</span>
                <span className="susa-scenario-value">₹10.8 lakh/year</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Section 5: Product Strategy
const SusaProductStrategy: React.FC = () => {
  return (
    <section className="susa-section susa-product-strategy">
      <div className="susa-container">
        <h2 className="susa-section-title">Product Strategy</h2>

        {/* Hypothesis Validation */}
        <div className="susa-subsection">
          <h3 className="susa-subsection-title">Hypothesis Validation Framework</h3>
          <div className="susa-hypothesis-table-wrapper">
            <table className="susa-hypothesis-table">
              <thead>
                <tr className="susa-hypothesis-table-header">
                  <th className="susa-hypothesis-col-num">#</th>
                  <th className="susa-hypothesis-col-hypothesis">Hypothesis</th>
                  <th className="susa-hypothesis-col-impact">Impact</th>
                  <th className="susa-hypothesis-col-confidence">Confidence</th>
                  <th className="susa-hypothesis-col-method">Validation Method</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    hypothesis: 'Convenience influences meal choices',
                    impact: 'High',
                    confidence: 'High',
                    validationMethod: 'Survey 50–100 working professionals | ≥50% report time constraints',
                  },
                  {
                    hypothesis: 'Taste + nutrition + price jointly matter',
                    impact: 'High',
                    confidence: 'High',
                    validationMethod: 'Customer interviews + online surveys | ≥60% rank all three as important',
                  },
                  {
                    hypothesis: 'Nutrition transparency influences selection',
                    impact: 'Medium',
                    confidence: 'Medium',
                    validationMethod: 'Survey fitness-conscious consumers | ≥50% prefer calorie/protein info',
                  },
                  {
                    hypothesis: 'Regional familiarity drives preferences',
                    impact: 'Medium',
                    confidence: 'High',
                    validationMethod: 'Interviews + meal-preference surveys | ≥60% prefer regional meals',
                  },
                  {
                    hypothesis: 'Trial meals reduce purchase hesitation',
                    impact: 'High',
                    confidence: 'Medium',
                    validationMethod: 'Compare trial vs. no-trial concepts | Higher subscription intent with trial',
                  },
                  {
                    hypothesis: 'Menu variety improves retention',
                    impact: 'High',
                    confidence: 'Medium',
                    validationMethod: 'Customer interviews + subscription pilot | Stronger repeat-purchase intent',
                  },
                  {
                    hypothesis: 'Suitable meals influence dietary purchases',
                    impact: 'Medium',
                    confidence: 'High',
                    validationMethod: 'Interview 15–20 diet-restricted customers | ≥60% prefer suitable meal options',
                  },
                  {
                    hypothesis: 'Trust information increases purchase intent',
                    impact: 'High',
                    confidence: 'Medium',
                    validationMethod: 'Landing-page testing + surveys | Higher purchase intent with trust info',
                  },
                  {
                    hypothesis: 'Flexible subscription plans encourage commitment',
                    impact: 'Medium',
                    confidence: 'High',
                    validationMethod: 'Survey target customers on plan preferences | ≥50% prefer flexible pause/resume options',
                  },
                ].map((item, idx) => (
                  <tr key={idx} className="susa-hypothesis-table-row">
                    <td className="susa-hypothesis-col-num"><span className="hypothesis-row-number">{String(idx + 1).padStart(2, '0')}</span></td>
                    <td className="susa-hypothesis-col-hypothesis">{item.hypothesis}</td>
                    <td className="susa-hypothesis-col-impact">
                      <span className={`susa-badge susa-badge-${item.impact.toLowerCase()}`}>{item.impact}</span>
                    </td>
                    <td className="susa-hypothesis-col-confidence">
                      <span className={`susa-badge susa-badge-${item.confidence.toLowerCase()}`}>{item.confidence}</span>
                    </td>
                    <td className="susa-hypothesis-col-method">{item.validationMethod}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* MVP Features (RICE) */}
        <div className="susa-subsection">
          <h3 className="susa-subsection-title">MVP Features (RICE Prioritization)</h3>
          <div className="susa-mvp-features-grid">
            {[
              {
                rank: 1,
                name: 'Delivery Eligibility Checker',
                rice: 62.5,
                description: 'Gates all subsequent flows; must validate early',
              },
              {
                rank: 2,
                name: 'Menu Exploration with Pricing & Nutrition',
                rice: 41.67,
                description: 'Core engagement driver; supports informed decisions',
              },
              {
                rank: 3,
                name: 'One-Time Ordering & Checkout',
                rice: 16,
                description: 'Enables initial purchase and revenue generation',
              },
              {
                rank: 4,
                name: 'Subscription Plan Selection',
                rice: 16,
                description: 'Supports recurring revenue and predictable demand',
              },
              {
                rank: 5,
                name: 'OTP Verified Free Meal Trial',
                rice: 12.8,
                description: 'Reduces initial purchase barrier; validates conversion',
              },
              {
                rank: 6,
                name: 'Order Confirmation & Status',
                rice: 10.67,
                description: 'Builds post-purchase trust and transparency',
              },
            ].map((feature, idx) => (
              <div key={idx} className="susa-mvp-card">
                <div className="susa-mvp-rank-badge">{feature.rank}</div>
                <div className="susa-mvp-content">
                  <h4 className="susa-mvp-title">{feature.name}</h4>
                  <p className="susa-mvp-description">{feature.description}</p>
                </div>
                <div className="susa-mvp-rice-badge">
                  <span className="susa-mvp-rice-value">{feature.rice}</span>
                  <span className="susa-mvp-rice-label">RICE</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Section 6: Customer Journey
const SusaCustomerJourney: React.FC = () => {
  const phases = [
    {
      phase: 1,
      name: 'Problem Discovery',
      emotion: '😕',
      currentState: 'Customers struggle to find healthy, tasty, affordable meals',
      hypothesis: 'If customers are offered convenient South Indian meals, they show interest',
      approach: 'Conduct interviews, surveys, competitor research',
      uplift: '60% of target customers confirm problem',
      successMetric: 'Percentage confirming problem',
      outcome: 'Validated customer problem and clear target',
      bucket: 'Problem Validation',
    },
    {
      phase: 2,
      name: 'Menu Discovery',
      emotion: '🧐',
      currentState: 'Difficulty understanding meals, ingredients, nutrition',
      hypothesis: 'If Susa displays details & nutrition, more explore menu',
      approach: 'Design menu page with images, ingredients, filters',
      uplift: '20% improvement in menu-to-selection conversion',
      successMetric: 'Menu-to-selection conversion rate',
      outcome: 'Customers easily discover suitable meals',
      bucket: 'UX Improvement',
    },
    {
      phase: 3,
      name: 'Trust & Food Quality',
      emotion: '🤔',
      currentState: 'Questions about hygiene, nutrition claims, portions',
      hypothesis: 'If Susa communicates standards & transparency, confidence increases',
      approach: 'Display prep standards, ingredients, portions, reviews',
      uplift: '15% improvement in checkout conversion',
      successMetric: 'Checkout conversion rate',
      outcome: 'Customers feel confident about quality',
      bucket: 'Trust & Quality',
    },
    {
      phase: 4,
      name: 'Free Meal Trial',
      emotion: '😊',
      currentState: 'First-time customers hesitate to pay',
      hypothesis: 'If customers claim free meal after verification, more complete orders',
      approach: 'Offer one free trial with mobile OTP verification',
      uplift: '20% improvement in first-order conversion',
      successMetric: 'Trial-to-paid conversion rate',
      outcome: 'Customers experience before committing',
      bucket: 'Acquisition & Activation',
    },
    {
      phase: 5,
      name: 'Ordering & Checkout',
      emotion: '⏱️',
      currentState: 'Customers abandon due to complexity, unclear delivery',
      hypothesis: 'If checkout is simple with upfront info, more complete orders',
      approach: 'Add delivery checker, transparent pricing, simple checkout',
      uplift: '15% reduction in checkout abandonment',
      successMetric: 'Checkout completion rate',
      outcome: 'Customers place orders with minimal friction',
      bucket: 'Conversion Optimization',
    },
    {
      phase: 6,
      name: 'Kitchen Prep & Delivery',
      emotion: '🤞',
      currentState: 'Inconsistent portions, late deliveries',
      hypothesis: 'If standardized recipes & checks happen, fewer quality issues',
      approach: 'Ingredient checks, portion measurement, delivery tracking',
      uplift: '95% meet quality & on-time standards',
      successMetric: 'On-time delivery rate',
      outcome: 'Customers receive safe, consistent meals',
      bucket: 'Operations & Quality',
    },
    {
      phase: 7,
      name: 'Subscription & Retention',
      emotion: '👍',
      currentState: 'Hesitation to subscribe or early cancellation',
      hypothesis: 'If flexible plans offered, retention improves',
      approach: 'Introduce 4 plans, customization, pause options',
      uplift: '20% improvement in repeat-order rate',
      successMetric: 'Repeat-order rate & churn rate',
      outcome: 'Customers build sustainable meal routine',
      bucket: 'Retention & Monetization',
    },
  ];

  const rowLabels = ['Current State', 'Hypothesis', 'Approach', 'Emotion', 'Expected Uplift', 'Success Metric', 'Outcome', 'Solution Bucket'];
  const dataKeys: Array<keyof Omit<typeof phases[0], 'phase' | 'name'>> = ['currentState', 'hypothesis', 'approach', 'emotion', 'uplift', 'successMetric', 'outcome', 'bucket'];

  return (
    <section className="susa-section susa-journey">
      <div className="susa-container">
        <h2 className="susa-section-title">Customer Journey Map</h2>
        <p className="susa-section-description">
          Seven key phases that define how customers discover, evaluate, and use SUSA.
        </p>

        <div className="susa-journey-table-wrapper">
          <table className="susa-journey-table">
            <thead>
              <tr className="susa-journey-table-header">
                <th className="susa-journey-stage-header susa-journey-row-label-col"></th>
                {phases.map((phase, idx) => (
                  <th key={idx} className="susa-journey-stage-header">
                    <span className="susa-journey-stage-number">{phase.phase}</span>
                    <span className="susa-journey-stage-name">{phase.name}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rowLabels.map((label, rowIdx) => (
                <tr key={rowIdx} className={`susa-journey-table-row ${rowIdx === rowLabels.length - 1 ? 'susa-journey-bucket-row' : ''} ${label === 'Emotion' ? 'susa-journey-emotion-row' : ''}`}>
                  <td className="susa-journey-row-label">{label}</td>
                  {phases.map((phase, colIdx) => (
                    <td key={colIdx} className={`susa-journey-cell ${label === 'Emotion' ? 'susa-journey-emotion-cell' : ''}`}>
                      {phase[dataKeys[rowIdx]]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Journey Map Image */}
        <div className="susa-journey-map-image">
          <img src="/images/case-studies/susa/Customer journey map.png" alt="SUSA Customer Journey Map" />
        </div>
      </div>
    </section>
  );
};

// Section 7: MVP Scope
const SusaMVPScope: React.FC = () => (
  <section className="susa-section susa-mvp-scope">
    <div className="susa-container">
      {/* Section Header */}
      <div className="susa-scope-header-section">
        <div className="susa-scope-eyebrow">
          <span className="susa-scope-eyebrow-text">MVP SCOPE</span>
          <span className="susa-scope-eyebrow-line"></span>
        </div>
        <h2 className="susa-scope-main-title">In-Scope vs Out-of-Scope</h2>
        <p className="susa-scope-subtitle">What's included in the SUSA MVP and what's deferred to future phases.</p>
      </div>

      {/* Two-Panel Layout */}
      <div className="susa-scope-panels">
        {/* Left Panel: In Scope */}
        <div className="susa-scope-panel susa-scope-panel-in">
          <h3 className="susa-scope-panel-title">In Scope (MVP)</h3>
          <p className="susa-scope-panel-subtitle">Core capabilities in the validate demand and deliver a complete first experience.</p>
          <div className="susa-scope-divider-line"></div>

          {/* Technical Requirements */}
          <div className="susa-scope-category">
            <span className="susa-scope-pill">Technical Requirements</span>
            <ul className="susa-scope-list">
              <li>Delivery eligibility checker</li>
              <li>Menu exploration with pricing & nutrition</li>
              <li>One-time ordering & checkout</li>
              <li>Subscription plan selection</li>
              <li>OTP-verified free-meal trial</li>
              <li>Payment integration</li>
              <li>Order confirmation & status tracking</li>
              <li>Responsive website (desktop/tablet/mobile)</li>
            </ul>
          </div>

          {/* Non-Technical Requirements */}
          <div className="susa-scope-category">
            <span className="susa-scope-pill">Non-Technical Requirements</span>
            <ul className="susa-scope-list">
              <li>Food quality & hygiene standards</li>
              <li>Customer support infrastructure</li>
              <li>Kitchen preparation readiness</li>
              <li>Delivery operations setup</li>
              <li>Initial eligibility verification</li>
              <li>Pricing transparency policy</li>
              <li>Customer feedback collection</li>
              <li>Operational compliance</li>
            </ul>
          </div>
        </div>

        {/* Right Panel: Out of Scope */}
        <div className="susa-scope-panel susa-scope-panel-out">
          <h3 className="susa-scope-panel-title">Out of Scope (Post-MVP)</h3>
          <p className="susa-scope-panel-subtitle">Valuable enhancements deferred to later phases after MVP validation.</p>
          <div className="susa-scope-divider-line"></div>

          {/* Deferred Features */}
          <div className="susa-scope-category">
            <span className="susa-scope-pill susa-scope-pill-orange">Deferred (Future Phases)</span>
            <ul className="susa-scope-list susa-scope-list-out">
              <li>AI-powered personalized recommendations</li>
              <li>Advanced meal customization engines</li>
              <li>Loyalty points & gamification</li>
              <li>Complex subscription pause/resume workflows</li>
              <li>Multi-city expansion</li>
              <li>Predictive analytics & demand forecasting</li>
              <li>Referral rewards programme</li>
              <li>Advanced preference personalization</li>
            </ul>
          </div>

          {/* Note */}
          <div className="susa-scope-note-section">
            <p className="susa-scope-note">These features add complexity without immediately validating the core business model. Prioritized for future phases after MVP validation.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Section 8: Wireframes
const SusaWireframes: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const mockups = [
    { src: '/images/case-studies/susa/Ordering flows.png', title: 'Regular Food Ordering Flow', desc: 'From Menu to Order Confirmation. Standard ordering and checkout; phases 4–5 (Trial, Ordering)' },
    { src: '/images/case-studies/susa/Homepage.png', title: 'Homepage', desc: 'Platform entry point; brand positioning, value prop, CTA' },
    { src: '/images/case-studies/susa/Menu exploration.png', title: 'Menu Exploration', desc: 'Meal discovery; descriptions, pricing, nutrition; phase 2 (Menu Discovery)' },
    { src: '/images/case-studies/susa/Heritage Bowl subscription.png', title: 'Heritage Bowl', desc: 'Meal plan option #2 (traditional South Indian); phases 2–5' },
    { src: '/images/case-studies/susa/Combination Bowl subscription.png', title: 'Combination Bowl', desc: 'Meal plan option #1 (mixed regional dishes); phases 2–5' },
    { src: '/images/case-studies/susa/Customer account.png', title: 'Customer Account', desc: 'Profile, subscription history, preferences; phase 7 (Retention)' },
  ];

  const handleNext = () => setCurrentSlide((prev) => (prev + 1) % mockups.length);
  const handlePrev = () => setCurrentSlide((prev) => (prev - 1 + mockups.length) % mockups.length);

  return (
    <section className="susa-section susa-wireframes">
      <div className="susa-container">
        <h2 className="susa-section-title">Platform Design & User Flows</h2>

        <div className="susa-carousel">
          <div className="susa-carousel-main">
            <img src={mockups[currentSlide].src} alt={mockups[currentSlide].title} />
          </div>

          <div className="susa-carousel-info">
            <h4 className="susa-carousel-title">{mockups[currentSlide].title}</h4>
            <p className="susa-carousel-desc">{mockups[currentSlide].desc}</p>
            <div className="susa-carousel-counter">
              {currentSlide + 1} / {mockups.length}
            </div>
          </div>

          <div className="susa-carousel-controls">
            <button className="susa-carousel-btn" onClick={handlePrev}>← Previous</button>
            <button className="susa-carousel-btn" onClick={handleNext}>Next →</button>
          </div>
        </div>

        <div className="susa-carousel-dots">
          {mockups.map((_, idx) => (
            <button
              key={idx}
              className={`susa-dot ${idx === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Section 9: Metrics
const SusaMetrics: React.FC = () => (
  <section className="susa-section susa-metrics">
    <div className="susa-container">
      <h2 className="susa-section-title">Success Measurement Framework</h2>

      {/* North Star */}
      <div className="susa-north-star-card">
        <div className="susa-north-star-content">
          <div className="susa-north-star-label">NORTH STAR METRIC</div>
          <h3 className="susa-north-star-name">Weekly Active Repeat Customers</h3>
          <p className="susa-north-star-def">
            Unique customers who complete at least one paid order in a given week and have previously completed a paid order.
          </p>
          <p className="susa-north-star-why">
            Measures repeat customer value, retention, and the effectiveness of SUSA's food and ordering experience in driving sustainable growth.
          </p>
        </div>
        <div className="susa-north-star-illustration">
          <svg viewBox="0 0 120 80" className="susa-chart">
            {/* Growth chart illustration */}
            <rect x="10" y="55" width="12" height="20" fill="#c8e6c9" />
            <rect x="28" y="45" width="12" height="30" fill="#a5d6a7" />
            <rect x="46" y="35" width="12" height="40" fill="#81c784" />
            <rect x="64" y="20" width="12" height="55" fill="#66bb6a" />
            {/* Arrow */}
            <path d="M 85 50 L 110 25 M 110 25 L 105 30 M 110 25 L 100 25" stroke="#2e7d32" strokeWidth="2" fill="none" />
          </svg>
        </div>
      </div>

      {/* Supporting Metrics */}
      <div className="susa-supporting-metrics">
        <h3 className="susa-metrics-subheading">Supporting Metrics (12)</h3>
        <div className="susa-metrics-grid">
          {[
            { category: 'Acquisition', metric: 'Website visitors', measure: 'Unique visitors per week', insight: 'Whether SUSA is attracting potential customers' },
            { category: 'Activation', metric: 'Delivery eligibility check rate', measure: 'Checks ÷ visitors × 100', insight: 'Whether visitors check if SUSA serves their area' },
            { category: 'Engagement', metric: 'Menu-to-order conversion', measure: 'Orders ÷ menu visitors × 100', insight: 'Whether menu/pricing/nutrition encourage purchases' },
            { category: 'Trial', metric: 'Free-trial claim rate', measure: 'Claims ÷ eligible visitors × 100', insight: 'Whether the free-meal offer encourages trial' },
            { category: 'Conversion', metric: 'Trial-to-paid conversion', measure: 'Paid orders ÷ trial customers × 100', insight: 'Whether trials generate paying customers' },
            { category: 'Conversion', metric: 'Checkout conversion rate', measure: 'Orders ÷ checkout sessions × 100', insight: 'Whether customers successfully complete purchases' },
            { category: 'Retention', metric: 'Repeat purchase rate', measure: '2nd purchases ÷ first-time customers × 100', insight: 'Whether customers return after first purchase' },
            { category: 'Subscription', metric: 'Subscription conversion', measure: 'Subscriptions ÷ exposed customers × 100', insight: 'Whether subscription plans attract customers' },
            { category: 'Subscription', metric: 'Subscription retention', measure: 'Active at end ÷ active at start × 100', insight: 'Whether customers continue their meal plans' },
            { category: 'Operations', metric: 'On-time delivery rate', measure: 'Delivered on time ÷ total delivered × 100', insight: 'Whether delivery reliability supports trust' },
            { category: 'CX', metric: 'Customer satisfaction (CSAT)', measure: 'Satisfied responses ÷ total responses × 100', insight: 'Whether customers are satisfied overall' },
            { category: 'Business Health', metric: 'Contribution margin', measure: 'Revenue - variable costs per order', insight: 'Whether orders contribute to profitability' },
          ].map((item, idx) => (
            <div key={idx} className={`susa-metric-card susa-metric-${item.category.toLowerCase().replace(' ', '-')}`}>
              <div className={`susa-metric-pill susa-metric-pill-${item.category.toLowerCase().replace(' ', '-')}`}>
                {item.category.toUpperCase()}
              </div>
              <div className="susa-metric-title-section">
                <div className="susa-metric-accent-line"></div>
                <h4 className="susa-metric-name">{item.metric}</h4>
              </div>
              <p className="susa-metric-measure"><strong>Measure:</strong> {item.measure}</p>
              <div className="susa-metric-divider"></div>
              <p className="susa-metric-insight">{item.insight}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// Section 10: Risks & Trade-offs
const SusaRisks: React.FC = () => {
  return (
    <section className="susa-section susa-risks">
      <div className="susa-container">
        <h2 className="susa-section-title">Risks & Trade-offs</h2>
        <p className="susa-section-description">Key risks, the trade-offs involved, and the product decisions for the MVP and early growth.</p>

        <div className="susa-risks-table-wrapper">
          {/* Table Header */}
          <div className="susa-risks-table-header">
            <div className="susa-risks-col-challenge">Challenge</div>
            <div className="susa-risks-col-tradeoff">Product Trade-off</div>
            <div className="susa-risks-col-rationale">Rationale</div>
          </div>

          {/* Category 1: Product & Experience */}
          <div className="susa-risks-category susa-risks-category-product">
            <div className="susa-risks-category-label">
              <h3 className="susa-risks-category-title">Product & Experience</h3>
              <p className="susa-risks-category-desc">Risks that can impact customer trust and product adoption.</p>
            </div>

            {/* Risk Row 1 */}
            <div className="susa-risks-row">
              <div className="susa-risks-col-challenge">
                <div className="susa-risk-accent"></div>
                <div className="susa-risk-content">
                  <h4 className="susa-risk-name">Food Quality & Hygiene</h4>
                  <span className="susa-risk-badge susa-impact-critical">CRITICAL</span>
                </div>
              </div>
              <div className="susa-risks-col-tradeoff">Start with a curated, limited menu</div>
              <div className="susa-risks-col-rationale">Ensures consistent quality, hygiene, and operational control before expanding the menu.</div>
            </div>

            {/* Risk Row 2 */}
            <div className="susa-risks-row">
              <div className="susa-risks-col-challenge">
                <div className="susa-risk-accent"></div>
                <div className="susa-risk-content">
                  <h4 className="susa-risk-name">Taste vs. Nutrition</h4>
                  <span className="susa-risk-badge susa-impact-high">HIGH</span>
                </div>
              </div>
              <div className="susa-risks-col-tradeoff">Prioritize taste with balanced nutrition (80/20 approach)</div>
              <div className="susa-risks-col-rationale">Drives repeat orders and adoption while still meeting health goals.</div>
            </div>
          </div>

          {/* Category 2: Operations & Cost */}
          <div className="susa-risks-category susa-risks-category-operations">
            <div className="susa-risks-category-label">
              <h3 className="susa-risks-category-title">Operations & Cost</h3>
              <p className="susa-risks-category-desc">Risks that can affect operational efficiency and unit economics.</p>
            </div>

            {/* Risk Row 3 */}
            <div className="susa-risks-row">
              <div className="susa-risks-col-challenge">
                <div className="susa-risk-accent"></div>
                <div className="susa-risk-content">
                  <h4 className="susa-risk-name">Affordability vs. Profitability</h4>
                  <span className="susa-risk-badge susa-impact-high">HIGH</span>
                </div>
              </div>
              <div className="susa-risks-col-tradeoff">Keep competitive pricing with controlled portions</div>
              <div className="susa-risks-col-rationale">Improves accessibility and trial while maintaining healthy unit economics.</div>
            </div>

            {/* Risk Row 4 */}
            <div className="susa-risks-row">
              <div className="susa-risks-col-challenge">
                <div className="susa-risk-accent"></div>
                <div className="susa-risk-content">
                  <h4 className="susa-risk-name">Delivery Speed vs. Food Freshness</h4>
                  <span className="susa-risk-badge susa-impact-high">HIGH</span>
                </div>
              </div>
              <div className="susa-risks-col-tradeoff">Phase menu expansion based on demand</div>
              <div className="susa-risks-col-rationale">Reduces kitchen complexity and operational load in the MVP stage.</div>
            </div>
          </div>

          {/* Category 3: Growth & Reliability */}
          <div className="susa-risks-category susa-risks-category-growth">
            <div className="susa-risks-category-label">
              <h3 className="susa-risks-category-title">Growth & Reliability</h3>
              <p className="susa-risks-category-desc">Risks that can impact scalability, compliance, and long-term trust.</p>
            </div>

            {/* Risk Row 5 */}
            <div className="susa-risks-row">
              <div className="susa-risks-col-challenge">
                <div className="susa-risk-accent"></div>
                <div className="susa-risk-content">
                  <h4 className="susa-risk-name">Free Trial vs. Customer Acquisition Cost</h4>
                  <span className="susa-risk-badge susa-impact-medium">MEDIUM</span>
                </div>
              </div>
              <div className="susa-risks-col-tradeoff">Offer a one-meal free trial (with mobile verification)</div>
              <div className="susa-risks-col-rationale">Drives first-time engagement while minimizing misuse and cost leakage.</div>
            </div>

            {/* Risk Row 6 */}
            <div className="susa-risks-row">
              <div className="susa-risks-col-challenge">
                <div className="susa-risk-accent"></div>
                <div className="susa-risk-content">
                  <h4 className="susa-risk-name">Customization vs. Consistency</h4>
                  <span className="susa-risk-badge susa-impact-medium">MEDIUM</span>
                </div>
              </div>
              <div className="susa-risks-col-tradeoff">Begin with limited options, expand when operationally feasible</div>
              <div className="susa-risks-col-rationale">Reduces preparation effort and errors while maintaining quality consistency.</div>
            </div>

            {/* Risk Row 7 */}
            <div className="susa-risks-row">
              <div className="susa-risks-col-challenge">
                <div className="susa-risk-accent"></div>
                <div className="susa-risk-content">
                  <h4 className="susa-risk-name">Nutritional Claims vs. Accuracy</h4>
                  <span className="susa-risk-badge susa-impact-critical">CRITICAL</span>
                </div>
              </div>
              <div className="susa-risks-col-tradeoff">Use verified recipes and standardized nutrition calculation</div>
              <div className="susa-risks-col-rationale">Builds trust, ensures compliance, and avoids misleading health claims.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};;

// Section 11: Financial Impact
const SusaFinancialImpact: React.FC = () => (
  <section className="susa-section susa-financial-impact">
    <div className="susa-container">
      <h2 className="susa-section-title">Financial Impact & Business Case</h2>

      <div className="susa-financial-cards">
        <div className="susa-financial-card susa-financial-opportunity">
          <h4>Market Opportunity</h4>
          <div className="susa-financial-metric">
            <span className="susa-financial-label">TAM</span>
            <span className="susa-financial-value">₹108 Cr</span>
            <span className="susa-financial-desc">Total addressable across Chennai</span>
          </div>
          <div className="susa-financial-metric">
            <span className="susa-financial-label">SAM</span>
            <span className="susa-financial-value">₹21.6 Cr</span>
            <span className="susa-financial-desc">Serviceable in target areas</span>
          </div>
          <div className="susa-financial-metric">
            <span className="susa-financial-label">SOM</span>
            <span className="susa-financial-value">₹2.16 Cr</span>
            <span className="susa-financial-desc">1% SAM capture (MVP target)</span>
          </div>
        </div>

        <div className="susa-financial-card susa-financial-model">
          <h4>Revenue Model</h4>
          <div className="susa-financial-metric">
            <span className="susa-financial-label">Monthly Subscription</span>
            <span className="susa-financial-value">₹3,000</span>
            <span className="susa-financial-desc">Average per customer</span>
          </div>
          <div className="susa-financial-metric">
            <span className="susa-financial-label">Annual Revenue</span>
            <span className="susa-financial-value">₹36,000</span>
            <span className="susa-financial-desc">Per performing subscriber</span>
          </div>
          <div className="susa-financial-metric">
            <span className="susa-financial-label">MVP Target</span>
            <span className="susa-financial-value">600</span>
            <span className="susa-financial-desc">Paying subscribers</span>
          </div>
        </div>

        <div className="susa-financial-card susa-financial-warning">
          <h4>Revenue at Risk</h4>
          <p className="susa-financial-warning-text">Preventable cancellations directly impact recurring revenue.</p>
          <div className="susa-financial-metric">
            <span className="susa-financial-label">15 Cancellations</span>
            <span className="susa-financial-value">₹5.4L</span>
            <span className="susa-financial-desc">Annual loss</span>
          </div>
          <div className="susa-financial-metric">
            <span className="susa-financial-label">30 Cancellations</span>
            <span className="susa-financial-value">₹10.8L</span>
            <span className="susa-financial-desc">Annual loss</span>
          </div>
        </div>
      </div>

      <p className="susa-financial-assumption">
        <strong>Assumption:</strong> All market sizing and financial figures are preliminary and require customer validation before deployment.
      </p>
    </div>
  </section>
);

// Section 12: Strategic Vision
const SusaStrategicVision: React.FC = () => (
  <section className="susa-section susa-strategic-vision">
    <div className="susa-container">
      <h2 className="susa-section-title">Key Product Decisions & Strategic Vision</h2>

      <div className="susa-decisions-grid">
        <div className="susa-decision-card">
          <h3 className="susa-decision-title">MVP-First Approach</h3>
          <p>Validate the core business model (trial → paid → retention) before scaling to personalization, loyalty, or multi-city expansion.</p>
        </div>

        <div className="susa-decision-card">
          <h3 className="susa-decision-title">Differentiation Strategy</h3>
          <p>Position SUSA on "healthy + tasty + affordable" (all three), not just one dimension. This is the core competitive advantage.</p>
        </div>

        <div className="susa-decision-card">
          <h3 className="susa-decision-title">Hypothesis-Driven Validation</h3>
          <p>Test 9 core hypotheses with 50–60% success thresholds. Measure customer segments separately; adjust positioning accordingly.</p>
        </div>

        <div className="susa-decision-card">
          <h3 className="susa-decision-title">Free Trial as Acquisition</h3>
          <p>Reduce purchase hesitation with mobile OTP-gated free meals. Track trial-to-paid conversion carefully to manage CAC.</p>
        </div>

        <div className="susa-decision-card">
          <h3 className="susa-decision-title">Metric-Driven Growth</h3>
          <p>Use North Star Metric (Weekly Active Repeat Customers) + 12 supporting metrics. Treat each phase as a distinct funnel stage.</p>
        </div>

        <div className="susa-decision-card">
          <h3 className="susa-decision-title">Operational Discipline</h3>
          <p>Standardize recipes, portion sizes, and delivery zones. Quality consistency is the foundation for retention and word-of-mouth.</p>
        </div>
      </div>

      <div className="susa-future-vision">
        <h3 className="susa-future-title">Future State Vision (Post-MVP)</h3>
        <div className="susa-future-items">
          <div className="susa-future-item">
            <h4>Personalized Meal Recommendations</h4>
            <p>Leverage customer preference data to recommend meals tailored to dietary goals, tastes, and purchase history.</p>
          </div>
          <div className="susa-future-item">
            <h4>Contextual Next-Best Actions</h4>
            <p>Guide customers through checkout, subscription upgrade, and retention touchpoints based on behavior and lifecycle stage.</p>
          </div>
          <div className="susa-future-item">
            <h4>Flexible Subscription Controls</h4>
            <p>Enable customers to pause, resume, modify subscription frequency, and customize meal selections without friction.</p>
          </div>
          <div className="susa-future-item">
            <h4>Proactive Delivery & Issue Resolution</h4>
            <p>Provide real-time delivery tracking, proactive support, and automatic compensation for delivery delays or quality issues.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Section 13: Deliverables
const SusaDeliverables: React.FC = () => (
  <section className="susa-section susa-deliverables">
    <div className="susa-container">
      <h2 className="susa-section-title">Project Deliverables</h2>

      <div className="susa-deliverables-grid">
        {/* Card 1: SUSA MVP Case Study */}
        <a href="/images/case-studies/Susa.pdf" target="_blank" rel="noopener noreferrer" className="susa-deliverable-card">
          <div className="susa-deliverable-icon">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 4C10.9 4 10 4.9 10 6V42C10 43.1 10.9 44 12 44H36C37.1 44 38 43.1 38 42V14L28 4H12Z" fill="#2e7d32" stroke="#2e7d32" strokeWidth="1"/>
              <path d="M28 4V14H38" stroke="#2e7d32" strokeWidth="1" fill="none"/>
              <line x1="16" y1="24" x2="32" y2="24" stroke="white" strokeWidth="2"/>
              <line x1="16" y1="30" x2="32" y2="30" stroke="white" strokeWidth="2"/>
              <line x1="16" y1="36" x2="28" y2="36" stroke="white" strokeWidth="2"/>
            </svg>
          </div>
          <h4>SUSA MVP Case Study</h4>
          <p>Complete 18-page business case study, product strategy, market research, and PRD</p>
          <span className="susa-deliverable-cta">Download PDF →</span>
        </a>

        {/* Card 2: SUSA Website */}
        <a href="https://susa-updated.netlify.app/" target="_blank" rel="noopener noreferrer" className="susa-deliverable-card">
          <div className="susa-deliverable-icon">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="20" stroke="#2e7d32" strokeWidth="2" fill="none"/>
              <path d="M4 24H44" stroke="#2e7d32" strokeWidth="2"/>
              <path d="M24 4C15.7 4 9 10.7 9 19M24 4C32.3 4 39 10.7 39 19M24 44C15.7 44 9 37.3 9 29M24 44C32.3 44 39 37.3 39 29" stroke="#2e7d32" strokeWidth="2" fill="none"/>
            </svg>
          </div>
          <h4>SUSA Website</h4>
          <p>Explore the live SUSA website for product and service details</p>
          <span className="susa-deliverable-cta">View Website →</span>
        </a>

        {/* Card 3: Product Management Artifacts */}
        <div className="susa-deliverable-card susa-deliverable-info">
          <div className="susa-deliverable-icon">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="6" y="8" width="24" height="20" rx="2" fill="#2e7d32" stroke="#2e7d32" strokeWidth="1"/>
              <rect x="12" y="18" width="24" height="20" rx="2" fill="#2e7d32" stroke="#2e7d32" strokeWidth="1" opacity="0.7"/>
              <rect x="18" y="28" width="24" height="12" rx="2" fill="#2e7d32" stroke="#2e7d32" strokeWidth="1" opacity="0.4"/>
            </svg>
          </div>
          <h4>Product Management Artifacts</h4>
          <p>Key product deliverables including the PRD, product roadmap, prioritization framework, and success metrics.</p>
        </div>
      </div>

      <div className="susa-deliverables-note">
        <p>
          <strong>Important:</strong> All assumptions are preliminary and require customer validation through the hypothesis validation framework before launch. Market sizes, conversion targets, and feature priorities are based on research; actual results will vary.
        </p>
      </div>
    </div>
  </section>
);

export default SusaCaseStudy;
