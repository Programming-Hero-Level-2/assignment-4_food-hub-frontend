'use client';

import { FormWrapper } from '@/components/shared/form/FormWrapper';
import { TextInputField } from '@/components/shared/form/TextInputField';
import { PrimaryButton } from '@/components/shared/ui/PrimaryButton';
import { ProviderSignupStep2Schema } from '@/schemas/auth';
import { ProviderSignupStep2Type } from '@/types/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { AuthLayout } from '../../_components/AuthFormLayout';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export const BusinessDetailsForm = () => {
  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(ProviderSignupStep2Schema),
    defaultValues: {
      restaurantName: '',
      businessAddress: '',
      // businessPhone: '',
    },
    mode: 'all',
  });
  const handleSubmit = (data: ProviderSignupStep2Type) => {
    console.log('Business Details Form data:', data);
    // Add logic to save business details and navigate to the next step
  };
  return (
    <AuthLayout subtitle="Please provide your business details">
      <div className="">
        <p className="text-sm text-muted-foreground">
          This is a placeholder for the business details form.
        </p>
      </div>

      <FormWrapper form={form} onSubmit={handleSubmit}>
        <div className="space-y-4">
          <TextInputField
            control={form.control}
            name="restaurantName"
            label="Restaurant Name"
            placeholder="Enter your restaurant name"
          />
          <TextInputField
            control={form.control}
            name="businessAddress"
            label="Business Address"
            placeholder="Enter your business address"
          />
          {/* <TextInputField
            control={form.control}
            name="businessPhone"
            label="Business Phone"
            placeholder="Enter your business phone number"
          /> */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <PrimaryButton
            onClick={() => router.push('/auth/provider-signup/step-1')}
            variant="outlined"
          >
            Back
          </PrimaryButton>
          <PrimaryButton type="submit">Create Account</PrimaryButton>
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

BusinessDetailsForm.displayName = 'BusinessDetailsForm';
