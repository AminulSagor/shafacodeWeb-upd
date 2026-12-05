import Link from 'next/link';
import { CircleHelp, Minus, Plus } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqs } from '@/data/home';
import { Button } from '@/components/ui/button';

const Faq = () => {
  return (
    <section id="faq" className="scroll-mt-20 px-4 py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
        <div data-reveal="left" className="lg:sticky lg:top-32 lg:self-start">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-slate-200">
            <CircleHelp className="h-3.5 w-3.5 text-brand" aria-hidden />
            FAQ
          </span>
          <h2 className="mt-5 type-h2">
            Common Questions <em className="text-brand">Before Starting</em> a Project
          </h2>
          <p className="mt-5 max-w-md text-body">
            Short answers to what clients ask us most. If yours is not here, send us a message.
          </p>
          <Button asChild variant="brand" size="xl" className="mt-8">
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>

        <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`faq-${i}`}
              data-reveal
              style={{ '--reveal-delay': `${i * 70}ms` } as React.CSSProperties}
              className="group rounded-xl border border-white/10 bg-panel px-6 transition-colors duration-300 last:border-b hover:border-white/20 data-[state=open]:border-brand/30"
            >
              <AccordionTrigger className="items-center py-5 text-base font-medium hover:no-underline [&>svg]:hidden">
                <span className="flex-1 text-left">{f.q}</span>
                <span className="shrink-0" aria-hidden>
                  <Plus className="size-4 transition-transform duration-300 group-data-[state=open]:hidden group-hover:rotate-90" />
                  <Minus className="hidden size-4 text-brand group-data-[state=open]:block" />
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-body">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default Faq;
