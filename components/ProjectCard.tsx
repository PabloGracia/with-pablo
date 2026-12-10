import Link from "next/link";
import clsx from "clsx";

import { PROJECT_STATUS_LABEL, type Project } from "@/content/site";

function StatusBadge({ status }: Pick<Project, "status">) {
  return (
    <span
      className={clsx(
        "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
        status === "building"
          ? "bg-teal-50 text-teal-700 dark:bg-teal-400/10 dark:text-teal-400"
          : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
      )}
    >
      {PROJECT_STATUS_LABEL[status]}
    </span>
  );
}

export function ProjectCard({ title, description, status, href }: Project) {
  const body = (
    <>
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
          {title}
        </h3>
        <StatusBadge status={status} />
      </div>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{description}</p>
      {href && (
        <p className="text-sm font-medium text-teal-600 transition group-hover:text-teal-500 dark:text-teal-400">
          Read the story →
        </p>
      )}
    </>
  );

  const className =
    "group flex h-full flex-col gap-y-3 rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40";

  return href ? (
    <Link
      href={href}
      className={clsx(
        className,
        "transition hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
      )}
    >
      {body}
    </Link>
  ) : (
    <div className={className}>{body}</div>
  );
}
