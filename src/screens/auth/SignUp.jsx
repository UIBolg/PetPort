import { useNavigate } from 'react-router-dom';
import StatusBar from '../../components/StatusBar';
import HomeIndicator from '../../components/HomeIndicator';
import { BackArrowIcon, MailIcon, LockIcon, UserIcon } from '../../components/Icons';
import AuthInput from './AuthInput';

export default function SignUp() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-surface font-sans">
      <StatusBar />
      <div className="flex-1 flex flex-col px-6 pt-4 overflow-y-auto">
        <button type="button" onClick={() => navigate(-1)} aria-label="Back" className="size-9 flex items-center text-ink">
          <BackArrowIcon className="size-6" />
        </button>

        <h1 className="mt-8 text-2xl font-bold text-primary">Create Account</h1>
        <p className="mt-2 text-sm font-medium text-muted">
          Join PetPort to start caring smarter.
        </p>

        <form
          className="mt-8 flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            navigate('/home');
          }}
        >
          <AuthInput icon={UserIcon} type="text" placeholder="Full Name" required autoComplete="name" />
          <AuthInput icon={MailIcon} type="email" placeholder="Email" required autoComplete="email" />
          <AuthInput icon={LockIcon} isPassword placeholder="Password" required autoComplete="new-password" />
          <AuthInput icon={LockIcon} isPassword placeholder="Confirm Password" required autoComplete="new-password" />

          <button
            type="submit"
            className="h-[50px] mt-2 rounded-lg text-surface-alt text-base font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
            style={{ background: 'var(--gradient-primary)' }}
          >
            Sign Up
          </button>
        </form>

        <p className="mt-6 mb-4 text-center text-sm text-muted">
          Already have an account?{' '}
          <button type="button" onClick={() => navigate('/login')} className="font-medium text-primary">
            Login
          </button>
        </p>
      </div>
      <HomeIndicator />
    </div>
  );
}
