'use client';

import { useFormStatus } from 'react-dom';
import {Loader2} from 'lucide-react';

export function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold shadow-md transition-all duration-200
        bg-gradient-to-r from-blue-500 to-purple-600 text-white
        hover:from-blue-600 hover:to-purple-700
        disabled:opacity-60 disabled:cursor-not-allowed
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
      `}
    >
      {pending && <Loader2 className="mr-2 h-5 w-5 animate-spin text-white" />}
      <span className="text-base">
        {pending ? 'Adding...' : 'Add Task'}
      </span>
    </button>
  );
}
