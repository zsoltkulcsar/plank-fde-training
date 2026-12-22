import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <p className="font-mono text-teal-700">404</p>
      <h1 className="text-4xl font-semibold tracking-tight text-teal-950">
        Page not found
      </h1>
      <Link className={buttonVariants()} href="/">
        Back to WorkBot
      </Link>
    </main>
  );
}
