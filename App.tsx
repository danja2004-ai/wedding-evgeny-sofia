
import React from 'react';
import Hero from './components/Hero';
import InvitationDetails from './components/InvitationDetails';
import DressCode from './components/DressCode';
import Countdown from './components/Countdown';
import RSVPForm from './components/RSVPForm';

const App: React.FC = () => {
  const weddingDate = new Date('2026-07-01T15:20:00');

  return (
    <div className="min-h-screen flex flex-col items-center overflow-x-hidden">
      <Hero />
      
      <main className="w-full max-w-4xl px-4 space-y-32 py-24">
        <InvitationDetails />
        
        <DressCode />

        <section id="countdown" className="text-center py-12">
          <h2 className="text-3xl md:text-5xl mb-12 serif italic">До нашей встречи осталось</h2>
          <Countdown targetDate={weddingDate} />
        </section>

        <section id="rsvp" className="bg-white p-8 md:p-16 rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] border border-stone-50">
          <RSVPForm />
        </section>

        <section className="text-center space-y-6 max-w-xl mx-auto py-12">
          <h3 className="serif text-3xl">Остались вопросы?</h3>
          <p className="text-stone-500 font-light">
            По всем интересующим Вас вопросам в плане организации, поздравлений или других пожеланий можно обратиться к нашему организатору
          </p>
          <div className="pt-4">
            <a
              href="tel:+79041550323"
              className="text-2xl serif text-stone-800 hover:text-wedding-gold transition-colors inline-block border-b border-stone-100 pb-1"
            >
              Татьяна <span className="text-stone-400 ml-2 font-sans text-xl">+7 (904) 155-03-23</span>
            </a>
          </div>
        </section>

      </main>

      <footer className="w-full py-16 bg-stone-50 text-center border-t border-stone-200">
        <p className="serif text-3xl italic text-stone-400 mb-6">Будем очень рады видеть Вас!</p>
        <div className="h-px w-24 bg-stone-200 mx-auto mb-6"></div>
        <p className="text-xs tracking-[0.4em] text-stone-300 uppercase">01.07.2026 • ИРКУТСК</p>
      </footer>
    </div>
  );
};

export default App;
