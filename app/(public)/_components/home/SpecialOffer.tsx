import { Button } from '@/components/ui/button';

export const SpecialOffer = () => {
  return (
    <div className="mb-12 rounded-xl bg-linear-to-r from-primary to-red-700 p-6 sm:p-8 text-white">
      <h2 className="mb-2 text-2xl sm:text-3xl font-bold leading-tight">
        Special Offers
      </h2>
      <p className="mb-4 text-sm sm:text-base opacity-90">
        Get 20% off on your first order over $20
      </p>
      <Button className="bg-white text-primary hover:bg-gray-100 text-sm sm:text-base">
        View Deals
      </Button>
    </div>
  );
};

SpecialOffer.displayName = 'SpecialOffer';
