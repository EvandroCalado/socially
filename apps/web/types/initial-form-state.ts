export type InitialFormState =
  | {
      success: boolean;
      message?: string;
      fieldErrors?: Record<string, string[]>;
      payload?: FormData;
    }
  | undefined;
