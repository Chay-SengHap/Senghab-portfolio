import { Palette } from 'lucide-react';
import HangingGallery from './HangingGallery';
import { posters } from '../data/posters';

export default function PosterGallery() {
  return (
    <HangingGallery
      id="posters"
      eyebrow="Posters & Visuals"
      icon={Palette}
      title="Poster Showcase"
      subtitle="A few posters I designed — click any to view full size."
      items={posters}
      aspectClass="aspect-[3/4]"
      cardWidthClass="w-[225px] sm:w-[255px]"
      modalAspectClass="aspect-[3/4] h-[82vh] max-h-[88vh] max-w-[92vw] sm:h-[88vh]"
      className="mt-20 border-t border-pencil pt-16"
    />
  );
}
