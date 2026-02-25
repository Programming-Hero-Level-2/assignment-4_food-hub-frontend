import z from 'zod';
import type {
  LoginFormSchema,
  ProviderSignupStep1Schema,
  ProviderSignupStep2Schema,
  RegisterFormSchema,
} from '../schemas/auth';

export type LoginFormType = z.infer<typeof LoginFormSchema>;
export type RegisterFormType = z.infer<typeof RegisterFormSchema>;

export type ProviderSignupStep1Type = z.infer<typeof ProviderSignupStep1Schema>;
export type ProviderSignupStep2Type = z.infer<typeof ProviderSignupStep2Schema>;
