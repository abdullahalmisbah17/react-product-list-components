import type { ReactNode } from "react";

type IProps = {
  children: ReactNode;
};

export default function container({ children }: IProps) {
  return (
    <div className="max-w-[1020px] mx-auto border border-gray-400 my-4 p-3">
      {children}
    </div>
  );
}
