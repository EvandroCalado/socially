import { LoginForm } from '@/components/auth/login-form';
import Link from 'next/link';

const LoginPage = () => {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center gap-2 bg-[url(/background.svg)] bg-cover bg-center p-4'>
      <LoginForm />

      <p className='text-muted-foreground bg-background text-sm'>
        Don&apos;t have an account?{' '}
        <Link
          href='/signup'
          className='hover:text-primary underline-offset-2 transition-all duration-150 hover:underline'
        >
          Sign up
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
