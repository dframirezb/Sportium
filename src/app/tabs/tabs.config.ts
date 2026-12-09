export interface TabConfig {
  id: string;
  label: string;
  icon: string;
  path: string;
}

export const TABS: TabConfig[] = [
  { id: 'home', label: 'Home', icon: 'home', path: '/' },
  { id: 'casino', label: 'Casino', icon: 'dice', path: '/casino' },
  { id: 'slots', label: 'Slots', icon: 'disc', path: '/slots' },
  { id: 'live-roulette', label: 'Ruleta en vivo', icon: 'radio', path: '/ruleta-en-vivo' },
  { id: 'poker', label: 'Póker', icon: 'trophy', path: '/poker' },
  { id: 'sports', label: 'Deportes', icon: 'football', path: '/apuestas' },
  { id: 'promotions', label: 'Promos', icon: 'gift', path: '/promociones' },
];
