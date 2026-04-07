import React, { Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';

const About = React.lazy(() =>
  import('./components/About').then((m) => ({ default: m.About })),
);
const Services = React.lazy(() =>
  import('./components/Services').then((m) => ({ default: m.Services })),
);
const Portfolio = React.lazy(() =>
  import('./components/Portfolio').then((m) => ({ default: m.Portfolio })),
);
const Process = React.lazy(() =>
  import('./components/Process').then((m) => ({ default: m.Process })),
);
const CTA = React.lazy(() =>
  import('./components/CTA').then((m) => ({ default: m.CTA })),
);
const ContactForm = React.lazy(() =>
  import('./components/ContactForm').then((m) => ({ default: m.ContactForm })),
);
const Footer = React.lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer })),
);

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-[#F74E98] selection:text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<div className="h-24" />}>
          <About />
          <Services />
          <Portfolio />
          <Process />
          <CTA />
        </Suspense>
      </main>
      <Suspense fallback={<div className="h-24" />}>
        <ContactForm />
      </Suspense>
      <Suspense fallback={<div className="h-24" />}>
        <Footer />
      </Suspense>
    </div>
  );
}
