import type { ReactNode } from "react";

type UlProps = {
  children: ReactNode;
};

export default function Ul({ children }: UlProps) {
  return <ul>{children}</ul>;
}
