// Настройки калькулятора. Администратор меняет ставки здесь.
// Цены демонстрационные — подтвердите итоговые значения у владельца.

export interface CalcRate {
  id: string;
  label: string;
  price: number; // ₽ за м²
}

export const calcObjectTypes = [
  'Квартира',
  'Частный дом',
  'Коммерческое помещение',
];

export const calcRates: CalcRate[] = [
  { id: 'cherno', label: 'Черновой', price: 4500 },
  { id: 'cosmetic', label: 'Косметический', price: 6500 },
  { id: 'capital', label: 'Капитальный', price: 12000 },
  { id: 'design', label: 'Дизайнерский', price: 18000 },
];

// Доля материалов от стоимости работ (0.5 = 50%).
export const materialsRatio = 0.5;
