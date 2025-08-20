'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

type ButtonProps = {
  text: string;
  link: string;
  className?: string;
};

const base =
  'inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium bg-white/10 text-gray-200 hover:bg-white/2 hover:text-gray-300 select-none';


function Content({ text }: { text: string }) {
  return (
    <>
      <span>{text}</span>
    </>
  );
}

export default function Button({ text, link, className }: ButtonProps) {
  const classes = className ? `${base} ${className}` : base;
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.push(link)}
      className={classes}
      aria-label={text}
    >
      <Content text={text} />
    </button>
  );
}
