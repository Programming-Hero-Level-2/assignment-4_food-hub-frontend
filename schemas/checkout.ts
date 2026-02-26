import { z } from 'zod';

export const checkoutSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Full name must be at least 2 characters')
    .max(60, 'Full name is too long'),
  phone: z
    .string()
    .min(7, 'Phone number is too short')
    .max(15, 'Phone number is too long')
    .regex(/^[0-9+\-\s()]+$/, 'Invalid phone number'),
  address: z
    .string()
    .min(5, 'Address must be at least 5 characters')
    .max(200, 'Address is too long'),
  city: z.string().min(2, 'City is required'),
  postalCode: z
    .string()
    .min(3, 'Postal code is required')
    .max(10, 'Postal code is too long'),
  notes: z.string().max(300, 'Notes must be under 300 characters').optional(),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
