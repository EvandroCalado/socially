'use server';

import { signInSchema } from '@/schemas/sign-in';
import { InitialFormState } from '@/types/initial-form-state';
import { formErrorHandler } from '@/utils/form-error-handler';

export const signIn = async (
  prevState: InitialFormState,
  formData: FormData,
): Promise<InitialFormState> => {
  try {
    const validation = signInSchema.parse(Object.fromEntries(formData));

    return {
      success: false,
      message: 'User created successfully',
    };
  } catch (error) {
    return formErrorHandler(error, formData);
  }
};
