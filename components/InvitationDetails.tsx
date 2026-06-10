
import React from 'react';

const InvitationDetails: React.FC = () => {
  return (
    <section className="space-y-16">
      <div className="text-center max-w-2xl mx-auto space-y-4 fade-in">
        <p className="text-stone-500 font-light text-lg leading-relaxed serif italic">
          Дорогие родные и близкие!
        </p>
        <p className="text-stone-500 font-light leading-relaxed">
          Приглашаем Вас разделить с нами торжественное и знаменательное событие — день нашей свадьбы!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 fade-in">
          <h2 className="text-4xl md:text-6xl serif leading-tight">Программа дня</h2>
          <div className="space-y-8">
            <div className="border-l-2 border-stone-200 pl-6 space-y-4 relative">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-stone-800"></div>
              <div>
                <span className="text-wedding-gold font-medium tracking-widest text-sm uppercase">15:20 — Сбор гостей</span>
                <h3 className="text-xl serif mt-1">Центральный отдел ЗАГС по г. Иркутску</h3>
                <p className="text-stone-500 text-sm mt-1 italic">ул. Декабрьских событий, 106</p>
              </div>
            </div>

            <div className="border-l-2 border-stone-200 pl-6 space-y-4 relative">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-stone-400"></div>
              <div>
                <span className="text-wedding-gold font-medium tracking-widests text-sm uppercase">15:40 — Церемония</span>
                <p className="text-stone-500">Начало торжественной регистрации.</p>
              </div>
            </div>

            <div className="border-l-2 border-stone-200 pl-6 space-y-4 relative">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-stone-800"></div>
              <div>
                <span className="text-wedding-gold font-medium tracking-widests text-sm uppercase">17:30 — Банкет</span>
                <h3 className="text-xl serif mt-1">Ресторан «Суаре»</h3>
                <p className="text-stone-500 text-sm mt-1 italic">ул. Коммунаров, д. 16</p>
                <p className="text-stone-400 text-sm mt-2">Вход со стороны ул. Коммунаров через калитку.</p>
                <p className="text-stone-400 text-sm">Код домофона: <span className="font-medium text-stone-600">1616#</span></p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="relative">
            <img
              src="https://avatars.mds.yandex.net/get-altay/4236413/2a0000017759c71be13115cffa06e0968267/XXL"
              alt="ЗАГС Иркутск"
              className="rounded-xl shadow-2xl grayscale w-full object-cover"
              style={{ maxHeight: '280px' }}
            />
            <div className="absolute -bottom-4 -left-4 bg-white p-4 shadow-xl rounded-lg hidden md:block">
              <p className="serif text-base italic text-stone-800">ЗАГС</p>
              <p className="text-xs text-stone-400 uppercase tracking-widest">Декабрьских событий, 106</p>
            </div>
          </div>
          <div className="relative mt-6">
            <img
              src="https://avatars.mds.yandex.net/get-vertis-journal/4080458/ugc-image_1773219386048/orig"
              alt="Ресторан Суаре"
              className="rounded-xl shadow-2xl grayscale w-full object-cover"
              style={{ maxHeight: '220px' }}
            />
            <div className="absolute -bottom-4 -right-4 bg-white p-4 shadow-xl rounded-lg hidden md:block">
              <p className="serif text-base italic text-stone-800">«Суаре»</p>
              <p className="text-xs text-stone-400 uppercase tracking-widest">ул. Коммунаров, 16</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-1 gap-8 pt-12">
        <div className="bg-stone-50 p-8 rounded-2xl border border-stone-100">
          <h4 className="serif text-2xl mb-4">О цветах</h4>
          <p className="text-stone-500 font-light leading-relaxed">
            Мы очень любим цветы, но формат нашего торжества не даст нам насладиться ими в полной мере.
          </p>
        </div>
      </div>
    </section>
  );
};

export default InvitationDetails;
