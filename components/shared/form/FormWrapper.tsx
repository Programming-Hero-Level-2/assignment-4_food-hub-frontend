'use client';

import { ReactNode } from 'react';
import { UseFormReturn, FieldValues, SubmitHandler } from 'react-hook-form';
import { Form } from '@/components/ui/form';

interface FormWrapperProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  onSubmit: SubmitHandler<T>;
  children: ReactNode;
  className?: string;
}

export const FormWrapper = <T extends FieldValues>({
  form,
  onSubmit,
  children,
  className = '',
}: FormWrapperProps<T>) => {
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={`space-y-4 ${className}`}
      >
        {children}
      </form>
    </Form>
  );
};

FormWrapper.displayName = 'FormWrapper';
