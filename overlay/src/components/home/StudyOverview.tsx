import { home } from "@/theme";

const { overview } = home;

export default function StudyOverview() {
  return (
    <div>
      <p className="text-xs font-bold tracking-[0.12em] text-accent-600 uppercase">
        {overview.semester}
      </p>
      <p className="mt-1 text-sm text-muted">{overview.program}</p>

      <ul className="mt-5 space-y-2.5">
        {overview.courses.map((course) => (
          <li
            key={course.code}
            className="flex items-center gap-3 rounded-xl border border-brand-100 bg-card px-3.5 py-2.5"
          >
            <span className="rounded-md bg-accent-500/15 px-1.5 py-0.5 font-mono text-[0.65rem] font-bold text-accent-600">
              {course.code}
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">{course.name}</p>
              <p className="text-xs text-muted">{course.note}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-7 border-t border-brand-100 pt-5">
        <p className="mb-3 text-xs font-bold tracking-[0.1em] text-brand-400 uppercase">
          {overview.recentLabel}
        </p>
        <ul className="space-y-2.5">
          {overview.recent.map((item) => (
            <li key={item.date + item.text} className="flex items-start gap-3 text-sm">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
              <time className="shrink-0 font-mono text-xs text-brand-400">{item.date}</time>
              <span className="text-muted">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
