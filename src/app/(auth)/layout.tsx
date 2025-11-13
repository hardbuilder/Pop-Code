import { Logo } from "@/components/icons";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
       <Link href="/" className="mb-6 flex items-center gap-2 text-2xl font-bold text-primary">
          <Logo className="h-8 w-8" />
          <span>Pop Code</span>
        </Link>
      {children}
    </div>
  );
}
