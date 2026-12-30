export interface Project {
  id: number;
  image: string;
  title: string;
  area: string;
  district: string;
  duration: string;
  budget: string;
}

export const projects: Project[] = [
  { id: 1, image: '/images/photo_1_2026-12-23_22-39-56.webp', title: 'Ремонт ванной', area: '3,5 м²', district: 'Киевский район', duration: '8 дней', budget: 'от 45 000 ₽' },
  { id: 2, image: '/images/photo_2_2026-12-23_22-39-56.webp', title: 'Ремонт балкона', area: '4 м²', district: 'Железнодорожный район', duration: '6 дней', budget: 'от 35 000 ₽' },
  { id: 3, image: '/images/photo_3_2026-12-23_22-39-56.webp', title: 'Ремонт ванной', area: '4 м²', district: 'Центральный район', duration: '10 дней', budget: 'от 55 000 ₽' },
  { id: 4, image: '/images/photo_4_2026-12-23_22-39-56.webp', title: 'Ремонт гостиной', area: '18 м²', district: 'Киевский район', duration: '2 недели', budget: 'от 120 000 ₽' },
  { id: 5, image: '/images/photo_5_2026-12-23_22-39-56.webp', title: 'Ремонт коридора', area: '7 м²', district: 'Железнодорожный район', duration: '1 неделя', budget: 'от 55 000 ₽' },
  { id: 6, image: '/images/photo_6_2026-12-23_22-39-56.webp', title: 'Ремонт балкона', area: '5 м²', district: 'Центральный район', duration: '1 неделя', budget: 'от 40 000 ₽' },
  { id: 7, image: '/images/project-kuhnja.webp', title: 'Ремонт кухни', area: '9 м²', district: 'Киевский район', duration: '2 недели', budget: 'от 80 000 ₽' },
  { id: 8, image: '/images/project-spalnja.webp', title: 'Ремонт спальни', area: '14 м²', district: 'Железнодорожный район', duration: '1,5 недели', budget: 'от 95 000 ₽' },
  { id: 9, image: '/images/project-vannaja.webp', title: 'Ремонт ванной', area: '3 м²', district: 'Центральный район', duration: '1 неделя', budget: 'от 40 000 ₽' },
  { id: 10, image: '/images/project-sanuzel.webp', title: 'Ремонт санузла', area: '2,5 м²', district: 'Киевский район', duration: '1 неделя', budget: 'от 35 000 ₽' },
  { id: 11, image: '/images/project-prihozhaja.webp', title: 'Ремонт прихожей', area: '6 м²', district: 'Железнодорожный район', duration: '5 дней', budget: 'от 45 000 ₽' },
  { id: 12, image: '/images/project-balkon.webp', title: 'Ремонт балкона', area: '4,5 м²', district: 'Киевский район', duration: '6 дней', budget: 'от 38 000 ₽' },
  { id: 13, image: '/images/project-komnata-1.webp', title: 'Ремонт комнаты', area: '16 м²', district: 'Железнодорожный район', duration: '2 недели', budget: 'от 105 000 ₽' },
  { id: 14, image: '/images/project-komnata-2.webp', title: 'Ремонт комнаты', area: '12 м²', district: 'Центральный район', duration: '1,5 недели', budget: 'от 80 000 ₽' },
  { id: 15, image: '/images/project-bar-1.webp', title: 'Коммерческое помещение', area: '40 м²', district: 'Киевский район', duration: '3 недели', budget: 'от 250 000 ₽' },
  { id: 16, image: '/images/project-bar-2.webp', title: 'Коммерческое помещение', area: '25 м²', district: 'Центральный район', duration: '2 недели', budget: 'от 180 000 ₽' },
];
