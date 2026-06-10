
import React, { useState } from 'react';
import { sendRSVP } from '../telegramService';

const RSVPForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    attending: 'yes',
    drinks: [] as string[],
    food: 'meat',
    transfer: 'own',
    allergies: '',
    message: ''
  });

  const drinkOptions = [
    'Крепкий алкоголь',
    'Вино белое',
    'Вино красное',
    'Игристое',
    'Безалкогольные напитки'
  ];

  const foodOptions = [
    { value: 'meat', label: 'Мясо' },
    { value: 'bird', label: 'Птица' },
    { value: 'fish', label: 'Рыба' }
  ];

  const toggleDrink = (option: string) => {
    setFormData(prev => ({
      ...prev,
      drinks: prev.drinks.includes(option)
        ? prev.drinks.filter(d => d !== option)
        : [...prev.drinks, option]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await sendRSVP(formData);
    } catch (err) {
      console.error('Telegram send error:', err);
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-12 space-y-4 fade-in">
        <div className="w-20 h-20 bg-stone-900 text-wedding-gold rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h3 className="text-3xl serif">Ждем вас!</h3>
        <p className="text-stone-500">Ваш ответ поможет нам сделать вечер комфортнее. До встречи 1 июля!</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl serif">Подтверждение присутствия</h2>
        <p className="text-stone-400 font-light max-w-lg mx-auto italic">
          Пожалуйста, ответьте до <span className="text-stone-600 not-italic font-normal">25 июня 2026</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400">Сможете ли вы присутствовать?</label>
            <div className="flex flex-wrap gap-4">
              {['yes', 'no'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({...formData, attending: opt})}
                  className={`px-8 py-3 rounded-full border text-sm transition-all ${
                    formData.attending === opt
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'border-stone-200 text-stone-500 hover:border-stone-400'
                  }`}
                >
                  {opt === 'yes' ? 'Да, с удовольствием' : 'К сожалению, нет'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400">Ваше имя и фамилия</label>
            <input
              required
              type="text"
              className="w-full bg-transparent border-b border-stone-200 py-4 focus:border-stone-800 outline-none transition-colors text-xl serif"
              placeholder="Имя Фамилия"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          {formData.attending === 'yes' && (
            <div className="space-y-8 pt-4 fade-in">
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400">Что предпочитаете из напитков?</label>
                <div className="flex flex-wrap gap-3">
                  {drinkOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleDrink(opt)}
                      className={`px-4 py-2 rounded-lg border text-xs transition-all ${
                        formData.drinks.includes(opt)
                          ? 'bg-wedding-gold/10 border-wedding-gold text-stone-800'
                          : 'border-stone-100 text-stone-500 hover:bg-stone-50'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400">Что предпочитаете на горячее?</label>
                <div className="flex gap-4">
                  {foodOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setFormData({...formData, food: opt.value})}
                      className={`flex-1 py-3 rounded-full border text-sm transition-all ${
                        formData.food === opt.value
                          ? 'bg-stone-800 text-white border-stone-800 shadow-lg'
                          : 'border-stone-200 text-stone-500 hover:bg-stone-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400">Как будете добираться из ЗАГС до ресторана?</label>
                <div className="flex gap-4">
                  {[
                    { value: 'own', label: 'На своём автомобиле' },
                    { value: 'transfer', label: 'На нашем трансфере' }
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setFormData({...formData, transfer: opt.value})}
                      className={`flex-1 py-3 rounded-full border text-sm transition-all ${
                        formData.transfer === opt.value
                          ? 'bg-stone-800 text-white border-stone-800 shadow-lg'
                          : 'border-stone-200 text-stone-500 hover:bg-stone-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400">Пищевые аллергии</label>
                  <input
                    type="text"
                    className="w-full bg-stone-50 rounded-xl px-4 py-3 text-sm focus:bg-white border border-transparent focus:border-stone-200 outline-none transition-all"
                    placeholder="Напишите, если есть..."
                    value={formData.allergies}
                    onChange={(e) => setFormData({...formData, allergies: e.target.value})}
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400">Пожелания или вопросы</label>
                  <input
                    type="text"
                    className="w-full bg-stone-50 rounded-xl px-4 py-3 text-sm focus:bg-white border border-transparent focus:border-stone-200 outline-none transition-all"
                    placeholder="Напишите, если есть..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-stone-900 text-white py-5 rounded-full uppercase tracking-[0.3em] text-xs hover:bg-stone-800 transition-all duration-500 shadow-2xl active:scale-[0.98]"
        >
          Отправить подтверждение
        </button>
      </form>
    </div>
  );
};

export default RSVPForm;
