import type { ReactNode } from "react";

type Props = {
  id?: string;
  title: string;
  open?: boolean;
  children: ReactNode;
};

export default function Disclosure({ id, title, open, children }: Props) {
  return (
    <details id={id} open={open} className="group scroll-mt-32 border-t border-neutral-200 lg:scroll-mt-16">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-neutral-800 hover:text-black [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden="true" className="text-xl font-light leading-none text-neutral-500">
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">−</span>
        </span>
      </summary>
      <div className="pb-7">{children}</div>
    </details>
  );
}
