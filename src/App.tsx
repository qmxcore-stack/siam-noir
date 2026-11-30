/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import CTA from './components/CTA';
import Location from './components/Location';
import Footer from './components/Footer';
import PaymentSuccess from './components/PaymentSuccess';

export default function App() {
  if (window.location.pathname === '/payment-success') {
    return <PaymentSuccess />;
  }

  return (
    <div className="min-h-screen font-sans text-gray-900 selection:bg-[#1a432b] selection:text-white">
      <Navbar />
      <Hero />
      <Services />
      <Pricing />
      <CTA />
      <About />
      <Testimonials />
      <Location />
      <Footer />
    </div>
  );
}
