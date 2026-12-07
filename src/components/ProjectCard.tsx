import Link from "next/link";
import type { Project } from "@/lib/types";
import { fmtDate } from "@/lib/format";
import { ProjectAvatar, StatusBadge, ProgressBar } from "./ui/ui";
import { Icon } from "./ui/icons";

export function ProjectCard({ project, base = "/projects" }: { project: Project; base?: string }) {
  return (
    <Link href={`${base}/${project.slug}`} className="card group block p-5 transition hover:-translate-y-0.5 hover:shadow-lift">
      <div className="flex items-start gap-3.5">
        <ProjectAvatar name={project.name} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-bold text-navy-900 group-hover:text-accent dark:text-white">{project.name}</h3>
          <p className="mt-0.5 text-[12px] font-medium text-slate-500 dark:text-slate-400">{project.category}{project.department_name ? ` · ${project.department_name}` : ""}</p>
        </div>
        <StatusBadge status={project.status} />
      </div>
      <p className="mt-3 line-clamp-2 min-h-[40px] text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.description || "No description yet."}</p>
      <div className="mt-4">
        <div className="mb-1.5 flex justify-between text-[12px] font-semibold text-slate-500 dark:text-slate-400"><span>Development progress</span><span className="text-navy-900 dark:text-white">{project.progress}%</span></div>
        <ProgressBar value={project.progress} />
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[12px] text-slate-500 dark:border-navy-800 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5"><Icon name="tasks" size={14} /> {project.task_done ?? 0}/{project.task_total ?? 0} tasks</span>
        <span>Updated {fmtDate(project.updated_at)}</span>
      </div>
    </Link>
  );
}
