
import React from 'react';

const DressCode: React.FC = () => {
  return (
    <section className="py-20 bg-stone-900 text-white rounded-[3rem] px-8 md:px-16 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-wedding-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

      <div className="max-w-3xl mx-auto text-center space-y-8 relative z-10">
        <h2 className="text-4xl md:text-6xl serif italic">Дресс-код</h2>
        <p className="text-stone-400 font-light text-lg">
          Для нас главное — <span className="text-white">Ваше присутствие!</span> Но мы будем очень рады,
          если вы поддержите цветовую гамму нашего праздника.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-4">
          {[
            { name: 'Cocoa', color: '#4B3028' },
            { name: 'Red Inferno', color: '#4E0B0B' },
            { name: 'Crème Brûlée', color: '#D9C9A8' },
            { name: 'Black', color: '#101820' },
          ].map((swatch) => (
            <div key={swatch.name} className="flex items-center gap-2 bg-white/5 rounded-full px-4 py-2 border border-white/10">
              <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: swatch.color }}></span>
              <span className="text-xs text-stone-300 tracking-wide">{swatch.name}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-12 pt-4">
          <div className="space-y-4">
            <h3 className="text-wedding-gold uppercase tracking-[0.2em] text-xs font-medium">Для леди</h3>
            <p className="text-sm text-stone-300 font-light leading-relaxed">
              Коктейльные и вечерние платья, элегантные брючные костюмы.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-wedding-gold uppercase tracking-[0.2em] text-xs font-medium">Для джентльменов</h3>
            <p className="text-sm text-stone-300 font-light leading-relaxed">
              Классические костюмы, рубашка с брюками.
            </p>
          </div>
        </div>

        <div className="pt-12">
          <h4 className="text-xs uppercase tracking-widest text-stone-500 mb-8">Палитра праздника</h4>
          <div className="relative max-w-sm mx-auto">
            <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
              <img
                src="/dresscode.jpg"
                alt="Dress Code — цветовая палитра"
                className="w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-2 hidden md:block">
              <p className="text-xs text-white/70 tracking-widest uppercase">Ориентир стиля</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DressCode;
