import { HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export default function Key(props: HTMLAttributes<HTMLDivElement>) {
  const { className, children, ...otherProps } = props;
  return (
    <div
      className={twMerge(
        "size-14 rounded-2xl bg-neutral-300 p-3 text-neutral-950 font-semibold px-6 flex justify-center items-center",
        className
      )}
      {...otherProps}
    >
      {children}
    </div>
  );
}
