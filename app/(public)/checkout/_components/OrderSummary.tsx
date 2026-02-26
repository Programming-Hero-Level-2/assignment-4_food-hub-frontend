'use client';

import { useCart } from '@/app/(public)/_context/CartContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export const OrderSummary = () => {
  const { items, subtotal, deliveryFee, total, updateQuantity } = useCart();

  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="py-10 flex flex-col items-center gap-3 text-center">
          <ShoppingBag className="w-12 h-12 text-muted-foreground/40" />
          <p className="text-muted-foreground font-medium">
            Your cart is empty
          </p>
          <Button variant="outline" asChild>
            <Link href="/">Browse Restaurants</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="sticky top-24">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <ShoppingBag className="w-4 h-4 text-primary" />
          Order Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Line items */}
        <div className="space-y-3">
          {items.map(({ meal, quantity }) => (
            <div key={meal.id} className="flex items-center gap-3">
              {/* Thumbnail */}
              <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-muted">
                <Image
                  src={meal.image}
                  alt={meal.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Name + price */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{meal.name}</p>
                <p className="text-xs text-muted-foreground">
                  ৳{meal.price.toFixed(2)} × {quantity}
                </p>
              </div>

              {/* Qty controls */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => updateQuantity(meal.id, quantity - 1)}
                  className="w-6 h-6 rounded-full border flex items-center justify-center text-sm hover:bg-muted transition-colors"
                  aria-label="Decrease"
                >
                  −
                </button>
                <span className="text-sm font-medium w-4 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => updateQuantity(meal.id, quantity + 1)}
                  className="w-6 h-6 rounded-full border flex items-center justify-center text-sm hover:bg-muted transition-colors"
                  aria-label="Increase"
                >
                  +
                </button>
              </div>

              {/* Line total */}
              <p className="text-sm font-bold text-primary shrink-0 w-16 text-right">
                ৳{(meal.price * quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <Separator />

        {/* Totals */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>Subtotal</span>
            <span>৳{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Delivery Fee</span>
            <span>৳{deliveryFee.toFixed(2)}</span>
          </div>
        </div>

        <Separator />

        <div className="flex justify-between font-bold text-base">
          <span>Total</span>
          <span className="text-primary">৳{total.toFixed(2)}</span>
        </div>

        <Button
          variant="ghost"
          size="sm"
          asChild
          className="w-full text-muted-foreground"
        >
          <Link href="/" className="flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            Continue Shopping
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};
