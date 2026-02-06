import z from 'zod';

export const signInSchema = z.object({
  email: z.email({ message: 'E-mail inválido' }).trim(),
  password: z.string({ message: 'Senha é obrigatória' }).min(1, {
    message: 'Senha é obrigatória',
  }),
});
