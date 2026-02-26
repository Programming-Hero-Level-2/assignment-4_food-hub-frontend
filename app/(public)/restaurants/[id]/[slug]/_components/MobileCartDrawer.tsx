'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import { useCart } from '@/app/(public)/_context/CartContext';

export const MobileCartDrawer = () => {
  const [open, setOpen] = useState(false);
  const { items, totalItems, subtotal, deliveryFee, total, updateQuantity } =
    useCart();

  if (totalItems === 0) return null;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {/* Sticky bottom bar — only visible on mobile */}
      <SheetTrigger asChild>
        <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden p-3 bg-background border-t shadow-lg">
          <Button className="w-full h-14 flex items-center justify-between px-5 text-base rounded-xl">
            <span className="flex items-center gap-2">
              <span className="bg-white/20 text-white text-xs font-bold rounded-md px-2 py-0.5">
                {totalItems}
              </span>
              <span>View Cart</span>
            </span>
            <span className="font-bold">৳{total.toFixed(2)}</span>
          </Button>
        </div>
      </SheetTrigger>

      {/* Slide-up drawer */}
      <SheetContent
        side="bottom"
        className="rounded-t-2xl max-h-[85vh] overflow-y-auto lg:hidden px-6"
      >
        <SheetHeader className="mb-4">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            Your Cart
          </SheetTitle>
        </SheetHeader>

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
                <p className="font-semibold text-sm truncate">{meal.name}</p>
                <p className="text-primary font-semibold text-sm">
                  ৳{(meal.price * quantity).toFixed(2)}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => updateQuantity(meal.id, quantity - 1)}
                >
                  <Minus className="w-3 h-3" />
                </Button>
                <span className="w-4 text-center text-sm font-medium">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-7 w-7"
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
            <span className="text-muted-foreground">Subtotal</span>
            <span>৳{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Delivery Fee</span>
            <span>৳{deliveryFee.toFixed(2)}</span>
          </div>
        </div>

        <Separator className="my-4" />

        <div className="flex justify-between font-bold text-base mb-5">
          <span>Total</span>
          <span>৳{total.toFixed(2)}</span>
        </div>

        <Button className="w-full h-12 text-base rounded-xl" asChild>
          <Link href="/checkout">Checkout — ৳{total.toFixed(2)}</Link>
        </Button>
      </SheetContent>
    </Sheet>
  );
};
