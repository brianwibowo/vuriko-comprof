import { projects } from './projects';
import type { Service } from './services';

const photo = (id: number) => `/assets/imgs/pages/img-${id}.webp`;

// Shared by the homepage carousel and the six process cards.
export const stepImages = [photo(117), '/profil/rancangan.webp', photo(97), photo(118), photo(98), photo(119)];

// Only the projects assigned to a service may appear in its gallery.
// Use supporting photos for the hardware, process or infrastructure.
const supportingPhotos: Record<string, string[]> = {
  'aplikasi-seluler': ['/profil/rancangan.webp', photo(97), photo(118)],
  'aplikasi-desktop': [97, 117, 110, 119].map(photo),
  'kecerdasan-buatan-dan-data': [7, 100].map(photo),
  'internet-of-things': ['/profil/pengujian.webp', photo(62)],
  'hosting-domain-dan-server': [photo(98)],
  'pemeliharaan-dan-dukungan': [119, 97, 98, 117].map(photo),
};

export function serviceImages(service: Service) {
  const examples = service.projectIds.map(id => ({
    src: projects[id - 1].image,
    alt: projects[id - 1].alt,
    project: true,
  }));
  const photos = (supportingPhotos[service.slug] ?? []).map(src => ({
    src,
    alt: '',
    project: false,
  }));
  // Show the server room first for hosting. A homepage doesn't show its infrastructure.
  return service.slug === 'hosting-domain-dan-server'
    ? [...photos, ...examples]
    : [...examples, ...photos];
}
