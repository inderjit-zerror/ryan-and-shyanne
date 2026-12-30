import Button from "@/components/ui/Button";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({ title: "Page not found", noIndex: true });

export default function NotFound() {
  return (
    <section className="section flex min-h-svh items-center pt-page text-center">
      <div className="container flex flex-col items-center">
        <p className="text-label-lg text-ink">Error 404</p>
        <h1 className="mt-6 text-script text-accent">Page not found</h1>
        <p className="mt-6 max-w-md text-body-lg text-ink">
          The page you&apos;re looking for has moved or no longer exists.
        </p>
        <Button href="/" variant="outline" className="mt-stack">
          Back to the invitation
        </Button>
      </div>
    </section>
  );
}
