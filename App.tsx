import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ValueProps } from './components/ValueProps';
import { Packages } from './components/Packages';
import { BikeLogistics } from './components/BikeLogistics';
import { Process } from './components/Process';
import { PreviousEdition } from './components/PreviousEdition';
import { FAQ } from './components/FAQ';
import { ReservationForm } from './components/ReservationForm';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Header />
      <Hero />
      <Packages />
      <ValueProps />
      <BikeLogistics />
      <Process />
      <PreviousEdition />
      <FAQ />
      <ReservationForm />
      <Footer />
    </div>
  );
}

export default App;