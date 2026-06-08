import type { Prefs, StopType } from './atlas.types';

export function nightsLabel(a: string, d: string): string {
  if (!a || !d || d < a) return 'Add your dates';
  const ms = new Date(d).getTime() - new Date(a).getTime();
  const nights = Math.round(ms / 86400000);
  if (nights <= 0) return 'Same-day trip';
  return `${nights} night${nights > 1 ? 's' : ''} · ${nights + 1} days`;
}

export function fmtRange(a: string, d: string): string {
  if (!a || !d) return '';
  const f = (s: string) =>
    new Date(`${s}T00:00:00`).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
    });
  return `${f(a)} – ${f(d)}`;
}

export function travelerPhrase(prefs: Prefs): string {
  const map: Record<string, string> = {
    solo: 'a solo traveler',
    couple: 'two',
    friends: `${prefs.count} friends`,
    family: 'a family',
  };
  return map[prefs.whosComing] || 'you';
}

export function joinNice(arr: string[]): string {
  if (arr.length <= 1) return arr.join('');
  if (arr.length === 2) return arr.join(' & ');
  return arr.slice(0, -1).join(', ') + ' & ' + arr[arr.length - 1];
}

export function buildGenSteps(city: string, places: number): string[] {
  return [
    'Reading your notes',
    `Scanning ${places} places across ${city}`,
    'Matching to food, history & long walks',
    'Plotting days you can do on foot',
    'Choosing where to rest your head',
    'Lining up the tables worth booking',
  ];
}

export function typeMeta(type: StopType): { label: string; icon: string } {
  switch (type) {
    case 'eat':
      return { label: 'Eat', icon: 'fork' };
    case 'see':
      return { label: 'See', icon: 'camera' };
    case 'stay':
      return { label: 'Stay', icon: 'bed' };
    case 'move':
      return { label: 'Move', icon: 'train' };
    case 'rest':
      return { label: 'Rest', icon: 'moon' };
    default:
      return { label: 'Do', icon: 'pin' };
  }
}
