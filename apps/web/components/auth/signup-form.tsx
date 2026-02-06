'use client';

import { signUp } from '@/actions/sign-up';
import { useActionState } from 'react';

import { Button } from '../ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { Input } from '../ui/input';

export const SignupForm = () => {
  const [state, formAction, isPending] = useActionState(signUp, undefined);

  return (
    <Card className='w-full max-w-xs bg-transparent backdrop-blur-sm'>
      <CardHeader>
        <CardTitle>Create your account</CardTitle>
        <CardDescription className='text-muted-foreground'>
          Join Socially and connect with the world
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form className='space-y-3' action={formAction}>
          {state?.message && (
            <div className='w-full rounded bg-red-50 p-2'>
              <p className='text-xs font-semibold text-red-500'>
                {state.message}
              </p>
            </div>
          )}

          <div>
            <Input
              type='text'
              name='name'
              id='name'
              placeholder='Name'
              defaultValue={(state?.payload?.get('name') as string) || ''}
              className='w-full'
            />
            {state?.fieldErrors?.name && (
              <span className='text-xs font-semibold text-red-500'>
                {state.fieldErrors.name.join(', ')}
              </span>
            )}
          </div>

          <div>
            <Input
              type='email'
              name='email'
              id='email'
              placeholder='Email'
              defaultValue={(state?.payload?.get('email') as string) || ''}
              className='w-full'
            />
            {state?.fieldErrors?.email && (
              <span className='text-xs font-semibold text-red-500'>
                {state.fieldErrors.email.join(', ')}
              </span>
            )}
          </div>

          <div>
            <Input
              type='password'
              name='password'
              id='password'
              placeholder='Password'
              defaultValue={(state?.payload?.get('password') as string) || ''}
              className='w-full'
            />
            {state?.fieldErrors?.password && (
              <span className='text-xs font-semibold text-red-500'>
                {state.fieldErrors.password.join(', ')}
              </span>
            )}
          </div>

          <Button
            type='submit'
            className='mt-4 w-full cursor-pointer'
            disabled={isPending}
          >
            {isPending ? 'Creating account...' : 'Create account'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
