import React from 'react';
import Hero from '../components/Hero';
import WorkshopDetails from '../components/WorkshopDetails';
import LearningOutcomes from '../components/LearningOutcomes';
import FAQ from '../components/FAQ';
import RegistrationForm from '../components/RegistrationForm';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <main className="flex-grow">
        <Hero />
        <WorkshopDetails />
        <LearningOutcomes />
        <FAQ />
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
