'use client';
import { FormWrapper } from '@/components/shared/form/FormWrapper';
import { RegisterFormSchema } from '@/schemas/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { TextInputField } from '@/components/shared/form/TextInputField';
import Link from 'next/link';
import { PrimaryButton } from '@/components/shared/ui/PrimaryButton';
import { RegisterFormType } from '@/types/auth';
import { AuthLayout } from '../../_components/AuthFormLayout';

export const RegisterForm = () => {
  const form = useForm<RegisterFormType>({
    resolver: zodResolver(RegisterFormSchema),
    defaultValues: {
      email: '',
      name: '',
      password: '',
    },
    mode: 'all',
  });

  const handleSubmit = (data: RegisterFormType) => {
    console.log('Form data:', data);
    // Add register logic here
  };

  return (
    <AuthLayout title="FoodHub" subtitle="Create your customer account">
      <FormWrapper form={form} onSubmit={handleSubmit}>
        <div className="space-y-4">
          <TextInputField
            control={form.control}
            name="name"
            label="Full Name"
            placeholder="Enter your full name"
          />
          <TextInputField
            control={form.control}
            name="email"
            label="Email Address"
            placeholder="Enter your email address"
            type="email"
          />
          <TextInputField
            control={form.control}
            name="password"
            label="Password"
            placeholder="Enter your password"
            type="password"
          />
        </div>

        <div>
          <PrimaryButton
            loadingText="Creating..."
            type="submit"
            isLoading={false}
          >
            Create Account
          </PrimaryButton>
        </div>

        <div className="mt-6 space-y-3">
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?
            <Link
              href={'/auth/login'}
              className="text-primary font-semibold hover:underline"
            >
              Sign in
            </Link>
          </p>
          <p className="text-center text-sm text-muted-foreground">
            Restaurant owner?{' '}
            <Link
              href={'/auth/provider-signup'}
              className="text-primary font-semibold hover:underline"
            >
              Apply here
            </Link>
          </p>
        </div>
      </FormWrapper>
    </AuthLayout>
  );
};

RegisterForm.displayName = 'RegisterForm';
