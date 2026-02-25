'use client';

import { FormWrapper } from '@/components/shared/form/FormWrapper';
import { AuthLayout } from '../../_components/AuthFormLayout';
import { ProviderSignupStep1Type } from '@/types/auth';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ProviderSignupStep1Schema } from '@/schemas/auth';
import { TextInputField } from '@/components/shared/form/TextInputField';
import { PrimaryButton } from '@/components/shared/ui/PrimaryButton';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export const PersonalDetailsForm = () => {
  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(ProviderSignupStep1Schema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      // confirmPassword: '',
    },
    mode: 'all',
  });
  const handleSubmit = (data: ProviderSignupStep1Type) => {
    console.log('Personal Details Form data:', data);
    // Add logic to save personal details and navigate to the next step
    router.push('/auth/provider-signup/step-2');
  };
  return (
    <AuthLayout subtitle="Please provide your personal details">
      <div className="">
        <p className="text-sm text-muted-foreground">
          This is a placeholder for the personal details form.
        </p>
      </div>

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
          <PrimaryButton type="submit">Continue</PrimaryButton>
        </div>
      </FormWrapper>

      <div className="mt-6 space-y-3">
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?
          <Link
            href={'/auth/login'}
            className="text-primary font-semibold hover:underline"
          >
            Sign in here
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

PersonalDetailsForm.displayName = 'PersonalDetailsForm';
