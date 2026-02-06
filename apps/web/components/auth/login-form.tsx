import { Button } from '../ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { Input } from '../ui/input';

export const LoginForm = () => {
  return (
    <Card className='w-full max-w-xs bg-transparent backdrop-blur-sm'>
      <CardHeader>
        <CardTitle>Welcome back</CardTitle>
        <CardDescription className='text-muted-foreground'>
          Login to your account to continue
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form className='space-y-3'>
          <Input
            type='email'
            name='email'
            id='email'
            placeholder='Email'
            className='w-full'
          />

          <Input
            type='password'
            name='password'
            id='password'
            placeholder='Password'
            className='w-full'
          />

          <Button type='submit' className='mt-4 w-full cursor-pointer'>
            Login
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
