import Link from 'next/link';

const SignupPage = () => {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center space-y-2 p-4'>
      <h2 className='text-2xl font-bold'>Create your account</h2>

      <p className='text-muted-foreground text-sm'>
        Already have an account?{' '}
        <Link
          href='/login'
          className='text-primary underline-offset-2 transition-all duration-150 hover:underline'
        >
          Log in
        </Link>
      </p>
    </div>
  );
};

export default SignupPage;
