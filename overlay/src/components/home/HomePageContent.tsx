import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BookCard from "./BookCard";
import BlogCard from "./BlogCard";
import TopicsSection from "./TopicsSection";
import ResourcesSection from "./ResourcesSection";
import StudyOverview from "./StudyOverview";
import PageContainer from "@/components/layout/PageContainer";
import type { HomePageData } from "@/lib/esclient/server";
import { bookGrid, blogGrid } from "@/lib/layout";
import { home, site } from "@/theme";

interface HomePageContentProps {
  data: HomePageData;
}

const { hero, sections } = home;

function FilterSelect({ options }: { options: readonly string[] }) {
  return (
    <select className="rounded-lg border border-brand-200 bg-card py-2 pl-3 pr-8 text-sm text-muted focus:border-accent-500 focus:outline-none focus:ring-1 focus:ring-accent-400/30">
      {options.map((opt) => (
        <option key={opt}>{opt}</option>
      ))}
    </select>
  );
}

function SectionHead({
  tag,
  title,
  description,
  action,
}: {
  tag: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-xl">
        <p className="section-tag">{tag}</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground md:text-[1.75rem]">
          {title}
        </h2>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{description}</p>
      </div>
      {action}
    </div>
  );
}

export default function HomePageContent({ data }: HomePageContentProps) {
  const { books, blogs, usersProfile, browseLogs, backendError } = data;

  return (
    <main className="flex w-full flex-col overflow-x-hidden bg-surface pt-16 font-sans text-foreground antialiased">
      {backendError && (
        <div className="border-b border-amber-200 bg-amber-50 px-4 py-3 text-center text-sm text-amber-900">
          {backendError}
        </div>
      )}

      <section id="home" className="gradient-hero border-b border-brand-100">
        <PageContainer className="py-16 md:py-24">
          <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div>
              <p className="section-tag">{site.logo.text} · 研究实验室</p>
              <h1 className="mt-4 max-w-xl text-balance text-3xl font-bold leading-[1.15] tracking-tight text-foreground md:text-5xl">
                {hero.title.before}{" "}
                <span className="text-accent-600">{hero.title.highlight}</span>
                {hero.title.after}
              </h1>
              <p className="mt-5 max-w-lg text-[1.05rem] leading-relaxed text-muted">
                {hero.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={hero.cta.primary.href} className="btn-primary">
                  {hero.cta.primary.label}
                </Link>
                <Link href={hero.cta.secondary.href} className="btn-outline">
                  {hero.cta.secondary.label}
                </Link>
              </div>
              <p className="mt-6 text-sm text-muted">{hero.badge}</p>
            </div>

            <div className="border-t border-brand-200 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <StudyOverview />
            </div>
          </div>
        </PageContainer>
      </section>

      <section id="books" className="py-14 md:py-16">
        <PageContainer>
          <SectionHead
            tag="Notes"
            title={sections.books.title}
            description={sections.books.description}
            action={<FilterSelect options={sections.books.filterOptions} />}
          />
          {books.length > 0 ? (
            <div className={bookGrid}>
              {books.map((book) => (
                <BookCard key={book.id} book={book} viewCount={browseLogs[book.id] ?? 0} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-brand-200 bg-card py-14 text-center">
              <p className="text-sm text-muted">{sections.books.emptyText}</p>
            </div>
          )}
          <div className="mt-8">
            <Link href={sections.books.moreHref} className="btn-secondary">
              {sections.books.moreLabel}
              <ArrowRight className="ml-2 inline h-4 w-4" />
            </Link>
          </div>
        </PageContainer>
      </section>

      <TopicsSection />

      <section id="blogs" className="border-t border-brand-100 py-14 md:py-16">
        <PageContainer>
          <SectionHead
            tag="Essays"
            title={sections.blogs.title}
            description={sections.blogs.description}
            action={<FilterSelect options={sections.blogs.filterOptions} />}
          />
          {blogs.length > 0 ? (
            <div className={blogGrid}>
              {blogs.map((blog) => (
                <BlogCard
                  key={blog.id}
                  blog={blog}
                  viewCount={browseLogs[blog.id] ?? 0}
                  author={usersProfile[blog.user]}
                  variant="home"
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-brand-200 py-14 text-center">
              <p className="text-sm text-muted">{sections.blogs.emptyText}</p>
            </div>
          )}
          <div className="mt-8">
            <Link href={sections.blogs.moreHref} className="btn-secondary">
              {sections.blogs.moreLabel}
              <ArrowRight className="ml-2 inline h-4 w-4" />
            </Link>
          </div>
        </PageContainer>
      </section>

      <ResourcesSection />
    </main>
  );
}
