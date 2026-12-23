import vet1Background from '../../assets/illustrations/onboarding1/background.svg';
import vet1Table from '../../assets/illustrations/onboarding1/table.svg';
import vet1Characters from '../../assets/illustrations/onboarding1/characters.svg';

import care2Background from '../../assets/illustrations/onboarding2/background.svg';
import care2Floor from '../../assets/illustrations/onboarding2/floor.svg';
import care2NailClippers from '../../assets/illustrations/onboarding2/nail-clippers.svg';
import care2Ball from '../../assets/illustrations/onboarding2/ball.svg';
import care2DogFood from '../../assets/illustrations/onboarding2/dog-food.svg';
import care2Hairdryer from '../../assets/illustrations/onboarding2/hairdryer.svg';
import care2Dog from '../../assets/illustrations/onboarding2/dog.svg';
import care2Bubbles from '../../assets/illustrations/onboarding2/bubbles.svg';
import care2Comb from '../../assets/illustrations/onboarding2/comb.svg';
import care2Bone from '../../assets/illustrations/onboarding2/bone.svg';
import care2Scissors from '../../assets/illustrations/onboarding2/scissors.svg';

import food3Background from '../../assets/illustrations/onboarding3/background.svg';
import food3Bag from '../../assets/illustrations/onboarding3/food-bag.svg';
import food3Cans from '../../assets/illustrations/onboarding3/food-cans.svg';
import food3Plate from '../../assets/illustrations/onboarding3/food-plate.svg';
import food3Floor from '../../assets/illustrations/onboarding3/floor.svg';
import food3Snacks from '../../assets/illustrations/onboarding3/snacks.svg';

function Layer({ src, inset, alt = '' }) {
  return (
    <div className="absolute" style={{ inset }}>
      <img src={src} alt={alt} className="absolute inset-0 block w-full h-full max-w-none" />
    </div>
  );
}

export function VetIllustration() {
  return (
    <div className="relative size-[287px] overflow-hidden">
      <Layer src={vet1Background} inset="8.77% 3.22% 6.58% 2.73%" />
      <Layer src={vet1Table} inset="93.39% 7.57% 6.5% 7.71%" />
      <Layer src={vet1Characters} inset="16.5% 10.9% 3.54% 15.8%" />
    </div>
  );
}

export function RemindersIllustration() {
  return (
    <div className="relative size-[287px] overflow-hidden">
      <Layer src={care2Background} inset="7.08% 5.54% 10.87% 5.6%" />
      <Layer src={care2Floor} inset="92.46% 8.1% 7.44% 8.42%" />
      <Layer src={care2NailClippers} inset="16.79% 18.99% 68.16% 72.33%" />
      <Layer src={care2Ball} inset="19.6% 70.46% 69.45% 18.59%" />
      <Layer src={care2DogFood} inset="10.51% 38.49% 76.93% 39.58%" />
      <Layer src={care2Hairdryer} inset="33.3% 73.3% 43.63% 6.15%" />
      <Layer src={care2Dog} inset="37.96% 22.45% 7.49% 22.27%" />
      <Layer src={care2Bubbles} inset="30.92% 20.35% 38.26% 27.43%" />
      <Layer src={care2Comb} inset="61.52% 80.67% 20.57% 9.96%" />
      <Layer src={care2Bone} inset="63.06% 7.13% 20.66% 83.77%" />
      <Layer src={care2Scissors} inset="33.81% 7.03% 47.03% 79.13%" />
    </div>
  );
}

export function SuppliesIllustration() {
  return (
    <div className="relative size-[287px] overflow-hidden">
      <Layer src={food3Background} inset="7.2% 5.89% 7.06% 12.44%" />
      <Layer src={food3Bag} inset="18.46% 40.18% 7.03% 8.65%" />
      <Layer src={food3Cans} inset="64.12% 6.26% 7.03% 67.33%" />
      <Layer src={food3Plate} inset="68.28% 27.43% 7.03% 28.49%" />
      <Layer src={food3Floor} inset="92.84% 7.62% 6.96% 7.62%" />
      <Layer src={food3Snacks} inset="88.62% 14.2% 5.07% 24.52%" />
    </div>
  );
}
