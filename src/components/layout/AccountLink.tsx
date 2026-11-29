// components/layout/AccountLink.tsx
import Link from "next/link";
import { UserIcon } from "lucide-react";

export default function AccountLink() {
  return (
    <Link href="/account" aria-label="Account">
      <UserIcon />
    </Link>
  );
}