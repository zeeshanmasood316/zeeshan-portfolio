import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex min-h-svh flex-col items-center justify-center px-(--container-edge) text-center">
        <p className="text-eyebrow text-accent-light">404</p>
        <h1 className="text-display-2 mt-4">This page doesn&apos;t exist.</h1>
        <p className="mt-4 max-w-md text-paper-soft">
          Might&apos;ve moved, might&apos;ve never been here. Either way, let&apos;s get you back.
        </p>
        <Link
          href="/"
          className="text-eyebrow mt-10 rounded-sm border border-line px-5 py-3 text-paper transition-colors hover:border-accent hover:text-accent-light"
        >
          Back home
        </Link>
      </main>
      <Footer />
    </>
  );
}
