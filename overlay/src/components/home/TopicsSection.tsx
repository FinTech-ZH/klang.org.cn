import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageContainer from "@/components/layout/PageContainer";
import { home } from "@/theme";

const { sections } = home;
const topicsConfig = sections.topics;

export default function TopicsSection() {
  return (
    <section id="topics" className="border-t border-brand-100 bg-brand-50/80 py-14 md:py-16">
      <PageContainer>
        <div className="mb-8 max-w-xl">
          <p className="section-tag">Topics</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground md:text-[1.75rem]">
            {topicsConfig.title}
          </h2>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
            {topicsConfig.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {topicsConfig.items.map((topic) => (
            <div
              key={topic.title}
              className="rounded-xl border border-brand-100 bg-card p-6 transition-colors hover:border-accent-400/50"
            >
              <h3 className="text-base font-bold text-foreground">{topic.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{topic.description}</p>
              <ul className="mt-5 space-y-1.5 border-t border-brand-100 pt-4">
                {topic.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-brand-500">
                    <span className="text-[0.4rem] text-accent-500">◆</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={topic.href}
                className="mt-5 inline-flex items-center text-sm font-semibold text-accent-600 hover:text-accent-500"
              >
                {topic.linkLabel}
                <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
