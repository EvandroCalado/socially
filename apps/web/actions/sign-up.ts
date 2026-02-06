'use server';

import { signUpSchema } from '@/schemas/sign-up';
import { InitialFormState } from '@/types/initial-form-state';
import { formErrorHandler } from '@/utils/form-error-handler';

export const signUp = async (
  prevState: InitialFormState,
  formData: FormData,
): Promise<InitialFormState> => {
  try {
    const validation = signUpSchema.parse(Object.fromEntries(formData));

    return {
      success: false,
      message: 'User created successfully',
    };
  } catch (error) {
    return formErrorHandler(error, formData);
  }
};
