import { useState } from 'react';
import { EyeIcon } from '../../components/Icons';

export default function AuthInput({ icon: Icon, type = 'text', isPassword = false, ...props }) {
  const [show, setShow] = useState(false);
  const resolvedType = isPassword ? (show ? 'text' : 'password') : type;

  return (
    <div className="flex items-center gap-2 bg-white rounded-xl shadow-card border border-black/[0.045] px-3.5 py-3.5">
      <Icon className="size-4.5 text-muted shrink-0" />
      <input
        type={resolvedType}
        className="flex-1 text-sm text-ink outline-none bg-transparent placeholder:text-muted min-w-0"
        {...props}
      />
      {isPassword && (
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? 'Hide password' : 'Show password'}
          className="shrink-0 text-muted"
        >
          <EyeIcon open={show} className="size-4.5" />
        </button>
      )}
    </div>
  );
}
