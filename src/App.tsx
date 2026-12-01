import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { AboutMe } from './components/AboutMe';
import { ProductManagement } from './components/ProductManagement';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { EducationCertifications } from './components/EducationCertifications';
import { ProductDesign } from './components/ProductDesign';
import { Footer } from './components/Footer';
import { SusaCaseStudy } from './components/SusaCaseStudy';
import { WomenSafetyCaseStudy } from './components/WomenSafetyCaseStudy';
import { FoodDeliveryCaseStudy } from './components/FoodDeliveryCaseStudy';
import { OnboardingCaseStudy } from './components/OnboardingCaseStudy';

const LandingPage: React.FC = () => (
  <div className="bg-deep-black text-white min-h-screen">
    <Navigation />
    <Hero />
    <ProductManagement />
    <AboutMe />
    <Experience />
    <Skills />
    <EducationCertifications />
    <ProductDesign />
    <Footer />
  </div>
);

export const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/work/susa" element={<SusaCaseStudy />} />
      <Route path="/work/women-safety" element={<WomenSafetyCaseStudy />} />
      <Route path="/work/food-delivery" element={<FoodDeliveryCaseStudy />} />
      <Route path="/work/onboarding" element={<OnboardingCaseStudy />} />
    </Routes>
  );
};

export default App;
