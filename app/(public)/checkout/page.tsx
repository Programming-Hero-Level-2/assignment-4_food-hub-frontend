import { DeliveryForm } from './_components/DeliveryForm';
import { OrderSummary } from './_components/OrderSummary';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

const CheckoutPage = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="text-foreground font-medium">Checkout</span>
      </nav>

      <h1 className="text-2xl sm:text-3xl font-bold mb-8">Checkout</h1>

      {/*
       * Two-column on desktop: form (left) + order summary (right)
       * Stacked on mobile: summary first, then form
       */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
        {/* ── On mobile the summary appears above the form ── */}
        <div className="block lg:hidden">
          <OrderSummary />
        </div>

        {/* Delivery form */}
        <DeliveryForm />

        {/* Order summary — sticky on desktop, hidden on mobile (shown above) */}
        <div className="hidden lg:block">
          <OrderSummary />
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
