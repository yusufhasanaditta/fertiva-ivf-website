import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[60vh] place-items-center py-24 text-center">
      <div>
        <p className="font-display text-8xl font-bold text-sky-200">404</p>
        <h1 className="h-section mt-4">Page not found · পৃষ্ঠাটি পাওয়া যায়নি</h1>
        <p className="lead mt-3">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/en" className="btn btn-primary">Back to home</Link>
          <Link href="/bn" className="btn btn-ghost">হোমে ফিরে যান</Link>
        </div>
      </div>
    </section>
  );
}
