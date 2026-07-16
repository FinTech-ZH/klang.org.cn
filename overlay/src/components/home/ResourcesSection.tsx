import PageContainer from "@/components/layout/PageContainer";
import { home } from "@/theme";

const { sections } = home;
const resourcesConfig = sections.resources;

export default function ResourcesSection() {
  return (
    <section id="resources" className="border-t border-brand-100 bg-brand-50/80 py-14 md:py-16">
      <PageContainer>
        <div className="mb-8 max-w-xl">
          <p className="section-tag">Library</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground md:text-[1.75rem]">
            {resourcesConfig.title}
          </h2>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
            {resourcesConfig.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
          {resourcesConfig.cards.map((card) => (
            <div key={card.title}>
              <h3 className="text-base font-bold text-foreground">{card.title}</h3>
              <p className="mt-1 text-sm text-muted">{card.description}</p>
              <ul className="mt-4 space-y-0">
                {card.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 border-b border-brand-100 py-2.5 text-sm text-brand-600 last:border-0"
                  >
                    <span className="text-accent-500">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
