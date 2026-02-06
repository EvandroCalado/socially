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
  return (
    <Card className='w-full max-w-xs bg-transparent backdrop-blur-sm'>
      <CardHeader>
        <CardTitle>Create your account</CardTitle>
        <CardDescription className='text-muted-foreground'>
          Join Socially and connect with the world
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form className='space-y-3'>
          <Input
            type='text'
            name='name'
            id='name'
            placeholder='Name'
            className='w-full'
          />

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
            Create account
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
