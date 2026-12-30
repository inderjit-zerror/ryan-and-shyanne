import Button from "@/components/ui/Button";

/** A holding section for a page whose content is still being finalised */
export default function ComingSoon({ title, children }) {
  return (
    <section className="section flex min-h-svh items-center pt-page text-center">
      <div className="container flex flex-col items-center">
        <p className="text-label-lg text-ink" data-reveal="fade">
          Details to follow
        </p>
        <h1 className="mt-6 text-script text-accent" data-reveal>
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-body-lg text-ink" data-reveal>
          {children}
        </p>
        <div className="mt-stack" data-reveal>
          <Button href="/" variant="outline">
            Back to the invitation
          </Button>
        </div>
      </div>
    </section>
  );
}
