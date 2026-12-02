import Link from "next/link";
import type { ComponentProps } from "react";

/* Lien interne. Le préchargement automatique est coupé pour épargner les connexions faibles. */
export function Lien(props: ComponentProps<typeof Link>) {
  return <Link prefetch={false} {...props} />;
}
