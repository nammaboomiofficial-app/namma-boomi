import { Composition, registerRoot } from 'remotion';
import TamilPromoComp from './components/TamilPromoComp';

export const Root = () => {
  return (
    <Composition
      id="TamilPromo"
      component={TamilPromoComp}
      durationInFrames={150}
      fps={30}
      width={1080}
      height={1080}
      defaultProps={{
        businessName: 'நம்ம பூமி ஸ்டோர்',
        offerText: 'அனைத்துப் பொருட்களுக்கும் 20% தள்ளுபடி!',
        location: 'சென்னை',
        logoUrl: '',
        themeColor: '#ffcc00',
      }}
    />
  );
};

registerRoot(Root);