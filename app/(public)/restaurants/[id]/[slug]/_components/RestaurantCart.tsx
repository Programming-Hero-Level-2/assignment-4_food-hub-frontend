'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Plus, Minus } from 'lucide-react';

// Mock cart data for demonstration
const MOCK_CART_ITEMS = [
  { id: 1, name: 'Margherita Pizza', price: 12.99, quantity: 1 },
  { id: 2, name: 'Spaghetti Carbonara', price: 15.5, quantity: 2 },
];

export const RestaurantCart = () => {
  const subtotal = MOCK_CART_ITEMS.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const deliveryFee = 2.5;
  const total = subtotal + deliveryFee;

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
          {MOCK_CART_ITEMS.length > 0 ? (
            <>
              <div className="space-y-4">
                {MOCK_CART_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-start"
                  >
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-primary font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="icon" className="h-6 w-6">
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span>{item.quantity}</span>
                      <Button variant="outline" size="icon" className="h-6 w-6">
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
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
              </div>
              <Separator className="my-4" />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <Button className="w-full mt-6">Checkout</Button>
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
