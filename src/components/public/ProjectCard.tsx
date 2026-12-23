import Link from "next/link";
import type { Project } from "@/lib/types";
import { fmtDate } from "@/lib/format";
import { ProjectAvatar, StatusBadge, ProgressBar } from "@/components/ui/ui";
import { Icon } from "@/components/ui/icons";

/** Dedicated public project card — does not touch the shared hub ProjectCard. */
export function PublicProjectCard({ project, base = "/company/projects" }: { project: Project; base?: string }) {
  return (
    <Link
      href={`${base}/${project.slug}`}
      className="axiom-depth-card card group block p-6"
    >
      <div className="flex items-start gap-4">
        <ProjectAvatar name={project.name} size="lg" />
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-navy-900 group-hover:text-[#0066FF] dark:text-white transition-colors duration-300">{project.name}</h3>
          <p className="mt-1 text-[12px] font-medium text-slate-500 dark:text-slate-400">{project.category}{project.department_name ? ` · ${project.department_name}` : ""}</p>
        </div>
        <StatusBadge status={project.status} />
      </div>
      <p className="mt-4 line-clamp-2 min-h-[48px] text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.description || "No description yet."}</p>
      <div className="mt-5">
        <div className="mb-2 flex justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          <span>Development progress</span>
          <span className="text-navy-900 dark:text-white">{project.progress}%</span>
        </div>
        <ProgressBar value={project.progress} className="h-1.5" />
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-[11px] text-slate-500 dark:border-navy-800 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5"><Icon name="tasks" size={13} /> {project.task_done ?? 0}/{project.task_total ?? 0} tasks</span>
        <span>Updated {fmtDate(project.updated_at)}</span>
      </div>
    </Link>
  );
}
