import Link from 'next/link';

const LoginPage = () => {
  return (
    <div className='flex min-h-screen items-center justify-center p-4'>
      <div className='space-y-2'>
        <h2 className='text-2xl font-bold'>Welcome back</h2>

        <p className='text-muted-foreground text-sm'>
          Don&apos;t have an account?{' '}
          <Link
            href='/signup'
            className='text-primary underline-offset-2 transition-all duration-150 hover:underline'
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
