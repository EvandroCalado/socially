import z from 'zod';

export const signUpSchema = z.object({
  name: z
    .string({ message: 'Nome é obrigatório' })
    .min(3, { message: 'Nome deve ter no mínimo 3 caracteres' })
    .trim(),
  email: z.email({ message: 'E-mail inválido' }).trim(),
  password: z
    .string({ message: 'Senha é obrigatória' })
    .min(6, {
      message: 'Senha deve ter no mínimo 6 caracteres',
    })
    .regex(/[0-9]/, {
      message: 'Senha deve conter pelo menos um número',
    })
    .regex(/[a-zA-z]/, {
      message: 'Senha deve conter pelo menos uma letra',
    })
    .regex(/[^a-zA-z0-9]/, {
      message: 'Senha deve conter pelo menos um caractere especial',
    })
    .trim(),
});
