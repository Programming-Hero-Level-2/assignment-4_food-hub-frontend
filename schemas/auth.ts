import z from 'zod';

export const LoginFormSchema = z.object({
  email: z.email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
});

export const RegisterFormSchema = z.object({
  name: z
    .string()
    .min(3, 'Name must be at least 3 characters long')
    .refine((name) => name.trim() !== '', 'Name is required'),
  email: z.email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
});

// Provider signup schemas
export const ProviderSignupStep1Schema = z.object({
  name: z
    .string()
    .min(3, 'Name must be at least 3 characters long')
    .refine((name) => name.trim() !== '', 'Name is required'),
  email: z.email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  // confirmPassword: z
  //   .string()
  //   .min(8, 'Confirm Password must be at least 8 characters long')
  //   .optional(),
});
// .refine((data) => data.password === data.confirmPassword, {
//   message: 'Passwords do not match',
//   path: ['confirmPassword'],
// });

export const ProviderSignupStep2Schema = z.object({
  restaurantName: z
    .string()
    .min(3, 'Restaurant Name must be at least 3 characters long')
    .refine((name) => name.trim() !== '', 'Restaurant Name is required '),
  businessAddress: z
    .string()
    .min(10, 'Business Address must be at least 10 characters long')
    .refine((address) => address.trim() !== '', 'Business Address is required'),
  businessPhone: z
    .string()
    .min(10, 'Business Phone must be at least 10 characters long')
    .refine((phone) => phone.trim() !== '', 'Business Phone is required')
    .optional(),
});
