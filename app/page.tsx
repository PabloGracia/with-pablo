import Link from "next/link";
import Image from "next/image";

import { Container } from "@/components/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { ProjectCard } from "@/components/ProjectCard";
import {
  ARC,
  EXPERIENCE,
  HOME,
  PROJECTS,
  SITE,
  type Experience,
} from "@/content/site";
import logoMicrosoft from "@/images/logos/microsoft.svg";
import logoRicardo from "@/images/logos/ricardo.svg";

const LOGOS = { microsoft: logoMicrosoft, ricardo: logoRicardo };

function BriefcaseIcon(props: React.ComponentPropsWithoutRef<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 9.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="M3 14.25h6.249c.484 0 .952-.002 1.316.319l.777.682a.996.996 0 0 0 1.316 0l.777-.682c.364-.32.832-.319 1.316-.319H21M8.75 6.5V4.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V6.5"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  );
}

function SocialLink({
  icon: Icon,
  ...props
}: React.ComponentPropsWithoutRef<typeof Link> & {
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Link className="group -m-1 p-1" {...props}>
      <Icon className="h-6 w-6 fill-zinc-500 transition group-hover:fill-zinc-600 dark:fill-zinc-400 dark:group-hover:fill-zinc-300" />
    </Link>
  );
}

// Placeholder until a professional photo is added at public/pablo.jpg.
function Portrait() {
  return (
    <div
      aria-hidden="true"
      className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-50 text-2xl font-semibold text-teal-600 ring-1 ring-zinc-900/5 dark:bg-teal-400/10 dark:text-teal-400 dark:ring-white/10"
    >
      PG
    </div>
  );
}

function ResumeItem({ company, jobTitle, from, to, logo }: Experience) {
  const endLabel = to ?? "Present";
  const endDate = to ?? new Date().getFullYear().toString();

  return (
    <li className="flex gap-4">
      <div className="mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
        {logo ? (
          <Image
            className="h-7 w-7 rounded-full"
            src={LOGOS[logo]}
            alt={`${company} logo`}
          />
        ) : (
          <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            {company
              .split(" ")
              .map((w) => w[0])
              .join("")}
          </span>
        )}
      </div>
      <dl className="flex flex-auto flex-wrap gap-x-2">
        <dt className="sr-only">Company</dt>
        <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {company}
        </dd>
        <dt className="sr-only">Role</dt>
        <dd className="text-xs text-zinc-500 dark:text-zinc-400">{jobTitle}</dd>
        <dt className="sr-only">Date</dt>
        <dd
          className="ml-auto text-xs text-zinc-400 dark:text-zinc-500"
          aria-label={`${from} until ${endLabel}`}
        >
          <time dateTime={from}>{from}</time> <span aria-hidden="true">-</span>{" "}
          <time dateTime={endDate}>{endLabel}</time>
        </dd>
      </dl>
    </li>
  );
}

function Resume() {
  return (
    <div className="flex flex-col gap-y-6 rounded-2xl border border-zinc-100 p-8 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Work</span>
      </h2>
      <ol className="space-y-4">
        {EXPERIENCE.map((role) => (
          <ResumeItem key={`${role.company}-${role.jobTitle}`} {...role} />
        ))}
      </ol>
    </div>
  );
}

function Arc() {
  return (
    <section aria-labelledby="arc-heading">
      <h2
        id="arc-heading"
        className="text-2xl font-semibold tracking-tight text-zinc-800 dark:text-zinc-100"
      >
        From simulating engines to building the thing myself
      </h2>
      <ol className="mt-8 space-y-6 border-l border-zinc-200 pl-6 dark:border-zinc-700">
        {ARC.map((step) => (
          <li key={step.title} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-teal-500 ring-4 ring-white dark:ring-zinc-900"
            />
            <p className="text-xs font-medium text-zinc-400 dark:text-zinc-500">
              {step.period}
            </p>
            <h3 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
              {step.title}
            </h3>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Container className="mt-9">
        <div className="flex max-w-2xl flex-col gap-y-6">
          <Portrait />
          <p className="text-sm font-medium uppercase tracking-wide text-teal-600 dark:text-teal-400">
            {SITE.role}
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            {SITE.positioning}
          </h1>
          {HOME.intro.map((paragraph) => (
            <p
              key={paragraph}
              className="text-base text-zinc-600 dark:text-zinc-400"
            >
              {paragraph}
            </p>
          ))}
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${SITE.email}`}
              className="rounded-full bg-zinc-800 px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:bg-zinc-700 dark:bg-zinc-700 dark:hover:bg-zinc-600"
            >
              {HOME.ctaButton}
            </a>
            <SocialLink
              href={SITE.social.github}
              aria-label="Pablo on GitHub"
              icon={GitHubIcon}
            />
            <SocialLink
              href={SITE.social.linkedin}
              aria-label="Pablo on LinkedIn"
              icon={LinkedInIcon}
            />
          </div>
        </div>
      </Container>

      <Container className="mt-24 md:mt-28">
        <section aria-labelledby="projects-heading">
          <h2
            id="projects-heading"
            className="text-2xl font-semibold tracking-tight text-zinc-800 dark:text-zinc-100"
          >
            Things I&apos;ve built
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <li key={project.slug}>
                <ProjectCard {...project} />
              </li>
            ))}
          </ul>
        </section>
      </Container>

      <Container className="mt-24 md:mt-28">
        <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:gap-x-16">
          <Arc />
          <div className="lg:pt-14">
            <Resume />
          </div>
        </div>
      </Container>

      <Container className="mt-24 md:mt-28">
        <div className="rounded-2xl bg-zinc-50 p-8 dark:bg-zinc-800/50">
          <p className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">
            {HOME.cta}
          </p>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            {SITE.positioning} Write to{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="font-medium text-teal-600 hover:text-teal-500 dark:text-teal-400"
            >
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </Container>
    </>
  );
}
