'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import { useCart } from '@/app/(public)/_context/CartContext';

export const RestaurantCart = () => {
  const { items, subtotal, deliveryFee, total, updateQuantity } = useCart();

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="w-6 h-6" />
            <span>Your Cart</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {items.length > 0 ? (
            <>
              <div className="space-y-4">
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
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate">
                        {meal.name}
                      </p>
                      <p className="text-primary font-semibold text-sm">
                        ৳{(meal.price * quantity).toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => updateQuantity(meal.id, quantity - 1)}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="text-sm w-4 text-center">
                        {quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => updateQuantity(meal.id, quantity + 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>৳{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>৳{deliveryFee.toFixed(2)}</span>
                </div>
              </div>
              <Separator className="my-4" />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>৳{total.toFixed(2)}</span>
              </div>
              <Button className="w-full mt-6" asChild>
                <Link href="/checkout">Checkout — ৳{total.toFixed(2)}</Link>
              </Button>
            </>
          ) : (
            <div className="text-center text-muted-foreground py-8">
              <ShoppingCart className="w-12 h-12 mx-auto mb-4" />
              <p>Your cart is empty</p>
              <p className="text-xs">Add items to get started</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
