import { SignupForm } from '@/components/auth/signup-form';
import Link from 'next/link';

const SignupPage = () => {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center gap-2 p-4'>
      <SignupForm />

      <p className='text-muted-foreground text-sm'>
        Already have an account?{' '}
        <Link
          href='/login'
          className='hover:text-primary underline-offset-2 transition-all duration-150 hover:underline'
        >
          Log in
        </Link>
      </p>
    </div>
  );
};

export default SignupPage;
