import Flora from "@/components/ui/Flora";
import { faqs } from "@/data/faqs";

/** The questions as an accordion, all closed until a guest opens one */
export default function FaqList() {
  return (
    <section className="relative overflow-hidden pt-page pb-56 md:pb-48">
      <Flora place="faq-daffodil" src="/images/faq/daffodil.webp" width={160} height={187} sizes="3rem" priority />
      <Flora place="faq-lily" src="/images/faq/lily.webp" width={220} height={354} sizes="5rem" />
      <Flora
        place="faq-corner"
        src="/images/faq/corner.webp"
        width={797}
        height={741}
        sizes="(min-width: 48rem) 22vw, 43vw"
      />

      <div className="relative container">
        <div className="mx-auto max-w-183 md:pt-14">
          <h1 className="text-title text-taupe max-md:text-center md:whitespace-nowrap" data-reveal>
            Frequently Asked Questions
          </h1>
          <div className="mt-10 md:mt-18" data-reveal="stagger">
            {faqs.map(({ question, answer }) => (
              <details key={question} data-faq className="border-b border-muted">
                <summary className="flex items-start justify-between gap-8 py-6 md:py-7.5">
                  <h2 className="max-w-130 secondary-font text-lead font-light tracking-normal text-pretty uppercase">
                    {question}
                  </h2>
                  <span data-faq-marker aria-hidden="true" className="mt-2 shrink-0" />
                </summary>
                <p className="max-w-150 pb-8 text-body md:pb-11">
                  {answer || "The answer is on its way — we’ll share it here soon."}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
