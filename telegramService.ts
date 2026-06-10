const TOKEN = import.meta.env.VITE_TG_TOKEN as string;
const CHAT_IDS = (import.meta.env.VITE_TG_CHAT_IDS as string)
  .split(',')
  .map((id) => id.trim());

export interface RSVPData {
  name: string;
  attending: string;
  drinks: string[];
  food: string;
  transfer: string;
  allergies: string;
  message: string;
}

const foodLabel: Record<string, string> = {
  meat: '🥩 Мясо',
  bird: '🍗 Птица',
  fish: '🐟 Рыба',
};

const transferLabel: Record<string, string> = {
  own: '🚗 Своё авто',
  transfer: '🚌 Трансфер',
};

function buildMessage(data: RSVPData): string {
  if (data.attending === 'no') {
    return [
      '🔔 <b>Новый ответ на приглашение</b>',
      '',
      `👤 <b>Гость:</b> ${data.name}`,
      `❌ <b>Статус:</b> Не сможет прийти`,
    ].join('\n');
  }

  const lines = [
    '🔔 <b>Новый ответ на приглашение</b>',
    '',
    `👤 <b>Гость:</b> ${data.name}`,
    `✅ <b>Статус:</b> Придёт`,
    '',
    `🥂 <b>Напитки:</b> ${data.drinks.length ? data.drinks.join(', ') : 'не указано'}`,
    `🍽 <b>Горячее:</b> ${foodLabel[data.food] ?? data.food}`,
    `🚗 <b>Трансфер:</b> ${transferLabel[data.transfer] ?? data.transfer}`,
  ];

  if (data.allergies.trim()) {
    lines.push(`⚠️ <b>Аллергии:</b> ${data.allergies}`);
  }

  if (data.message.trim()) {
    lines.push(`💬 <b>Пожелания:</b> ${data.message}`);
  }

  return lines.join('\n');
}

export async function sendRSVP(data: RSVPData): Promise<void> {
  const text = buildMessage(data);

  await Promise.all(
    CHAT_IDS.map((chatId) =>
      fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: 'HTML',
        }),
      })
    )
  );
}
