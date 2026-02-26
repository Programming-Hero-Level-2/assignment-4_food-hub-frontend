import { AllRestaurants } from '../_components/home/AllRestaurants';
import {
  CuisineSection,
  FeaturedRestaurantsSection,
} from '../_components/home/HomeSections';
import { SpecialOffer } from '../_components/home/SpecialOffer';

const HomePage = () => {
  return (
    <>
      <CuisineSection />
      <SpecialOffer />
      <FeaturedRestaurantsSection />
      <AllRestaurants />
    </>
  );
};

export default HomePage;
