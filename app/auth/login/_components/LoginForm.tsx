'use client';

import { FormWrapper } from '@/components/shared/form/FormWrapper';
import { TextInputField } from '@/components/shared/form/TextInputField';
import { PrimaryButton } from '@/components/shared/ui/PrimaryButton';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { LoginFormSchema } from '@/schemas/auth';
import { AuthLayout } from '../../_components/AuthFormLayout';
import { LoginFormType } from '@/types/auth';
import { useState } from 'react';
import { toast } from 'sonner';

// Simple mock API - simulates network delay and returns success
const mockLoginAPI = async (email: string, password: string) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    success: true,
    token: 'mock-token-123',
    user: { email, name: 'Demo User', password },
  };
};

const LoginForm = () => {
  const [loading, setLoading] = useState(false);

  const form = useForm<LoginFormType>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'all',
  });

  const handleSubmit = async (data: LoginFormType) => {
    setLoading(true);

    try {
      const response = await mockLoginAPI(data.email, data.password);
      toast.success('Login successful!');
      console.log('Response:', response);
    } catch (error) {
      toast.error('Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="FoodHub" subtitle="Sign in to your account">
      <FormWrapper form={form} onSubmit={handleSubmit}>
        <div className="space-y-4">
          <TextInputField
            name="email"
            control={form.control}
            label="Email Address"
            placeholder="Enter you email address"
          />
          <TextInputField
            name="password"
            control={form.control}
            label="Password"
            placeholder="Enter your password"
          />
        </div>

        <PrimaryButton
          type="submit"
          isLoading={loading}
          loadingText="Signing in..."
        >
          Sign In
        </PrimaryButton>
      </FormWrapper>
      <div className="mt-6 space-y-3">
        <p className="text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{' '}
          <Link
            href={'/auth/register'}
            className="text-primary font-semibold hover:underline"
          >
            Sign up as customer
          </Link>
        </p>
        <p className="text-center text-sm text-muted-foreground">
          Restaurant owner?{' '}
          <Link
            href={'/auth/provider-signup/step-1'}
            className="text-primary font-semibold hover:underline"
          >
            Apply here
          </Link>
        </p>
      </div>
      <CredentialsInfo />
    </AuthLayout>
  );
};

export default LoginForm;

export const CredentialsInfo = () => {
  return (
    <div className="mt-6 pt-6 border-t">
      <p className="text-xs text-center text-muted-foreground">
        Demo credentials:
      </p>
      <p className="text-xs text-center text-muted-foreground mt-1">
        Email: customer@example.com (any password)
      </p>
    </div>
  );
};

CredentialsInfo.displayName = 'CredentialsInfo';
