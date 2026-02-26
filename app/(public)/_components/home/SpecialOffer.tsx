import { Button } from '@/components/ui/button';

export const SpecialOffer = () => {
  return (
    <div className="mb-12 rounded-lg bg-linear-to-r from-primary to-red-700 p-8 text-white">
      <h2 className="mb-2 text-3xl font-bold">Special Offers</h2>
      <p className="mb-4 opacity-90">
        Get 20% off on your first order over $20
      </p>
      <Button className="bg-white text-primary hover:bg-gray-100">
        View Deals
      </Button>
    </div>
  );
};

SpecialOffer.displayName = 'SpecialOffer';
