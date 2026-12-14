import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ProjectLiveLink } from "@/components/ui/ProjectLiveLink";

interface ProjectCardProps {
  project: Project;
  layout?: "grid" | "spotlight";
  showFocus?: boolean;
}

function ScreenshotSlot({
  src,
  alt,
  placeholderLabel,
  available,
}: {
  src: string;
  alt: string;
  placeholderLabel: string;
  available?: boolean;
}) {
  if (available) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover object-top"
      />
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center bg-[#121214]">
      <span className="font-mono text-[10px] text-[#60A5FA] uppercase tracking-wider mb-1">
        Screenshot Pending
      </span>
      <span className="font-mono text-[10px] text-[#B9B9C0] leading-tight">
        {placeholderLabel}
      </span>
    </div>
  );
}

function ProjectThumbnail({ project }: { project: Project }) {
  const available = project.availableImages ?? {};
  const variant = project.thumbnailVariant;

  if (variant === "phones") {
    const phones = [
      {
        src: "/images/projects/roadrescue-home.png",
        alt: "RoadRescue mobile app home screen",
        label: "Home",
        placeholder: "roadrescue-home.png — Full home screen",
        highlight: false,
      },
      {
        src: "/images/projects/roadrescue-tracking.png",
        alt: "RoadRescue live GPS tracking map screen",
        label: "Tracking",
        placeholder: "roadrescue-tracking.png — Live tracking map",
        highlight: true,
      },
      {
        src: "/images/projects/roadrescue-payment.png",
        alt: "RoadRescue secure payment screen",
        label: "Payment",
        placeholder: "roadrescue-payment.png — Payment screen",
        highlight: false,
      },
    ];

    return (
      <div className="w-full h-[240px] bg-[#111113] border-b border-[#2A2A2E] px-3 py-4 flex items-center justify-center gap-2.5 overflow-hidden">
        {phones.map((phone) => (
          <div
            key={phone.src}
            className={`relative flex-1 max-w-[104px] h-full rounded-[18px] overflow-hidden bg-[#18181B] flex flex-col border-2 ${
              phone.highlight
                ? "border-[#2563EB] shadow-[0_0_20px_rgba(37,99,235,0.28)] scale-[1.03]"
                : "border-[#2A2A2E]"
            }`}
          >
            <div className="h-3 bg-[#1F1F23] border-b border-[#2A2A2E] flex items-center justify-center shrink-0">
              <span className="w-6 h-1 rounded-full bg-[#3F3F46]" />
            </div>
            <div className="relative flex-1 w-full">
              <ScreenshotSlot
                src={phone.src}
                alt={phone.alt}
                placeholderLabel={phone.label}
                available={available[phone.src]}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "browser") {
    const src = project.coverImage ?? "/images/projects/mayo-cover.png";
    return (
      <div className="w-full h-[240px] bg-[#111113] border-b border-[#2A2A2E] p-3.5 flex flex-col overflow-hidden">
        <div className="w-full h-full rounded-xl border border-[#2A2A2E] bg-[#18181B] overflow-hidden flex flex-col shadow-inner">
          <div className="h-7 px-3 bg-[#1E1E22] border-b border-[#2A2A2E] flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
            </div>
            <div className="flex-1 mx-2 h-4 rounded bg-[#141417] border border-[#2A2A2E] flex items-center px-2">
              <span className="font-mono text-[10px] text-[#B9B9C0] truncate">
                mayogroup.biz
              </span>
            </div>
          </div>
          <div className="relative flex-1 w-full">
            <ScreenshotSlot
              src={src}
              alt="Live MaYo Holdings corporate website homepage"
              placeholderLabel="mayo-home.png — Live site screenshot"
              available={available[src]}
            />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "terminal") {
    const src = project.coverImage ?? "/images/projects/maillaunch.png";
    return (
      <div className="w-full h-[240px] bg-[#111113] border-b border-[#2A2A2E] p-3.5 flex flex-col overflow-hidden">
        <div className="w-full h-full rounded-xl border border-[#2A2A2E] bg-[#0D0D0F] overflow-hidden flex flex-col">
          <div className="h-7 px-3 bg-[#1A1A1E] border-b border-[#2A2A2E] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
            </div>
            <span className="font-mono text-[10px] text-[#B9B9C0]">
              maillaunch — cli
            </span>
            <span className="w-6" />
          </div>
          <div className="relative flex-1 w-full">
            <ScreenshotSlot
              src={src}
              alt="MailLaunch CLI command menu in terminal"
              placeholderLabel="maillaunch-cli.png — Command menu"
              available={available[src]}
            />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "chatbot") {
    const src = "/images/projects/chatbot-widget.png";
    return (
      <div className="w-full h-[240px] bg-[#111113] border-b border-[#2A2A2E] p-3.5 flex flex-col overflow-hidden">
        <div className="w-full h-full rounded-xl border border-[#2A2A2E] bg-[#18181B] overflow-hidden flex flex-col">
          <div className="h-7 px-3 bg-[#1E1E22] border-b border-[#2A2A2E] flex items-center justify-between shrink-0">
            <span className="font-mono text-[10px] text-[#60A5FA]">
              RAG Assistant
            </span>
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
          </div>
          <div className="relative flex-1 w-full">
            <ScreenshotSlot
              src={src}
              alt="Python RAG Chatbot widget showing a real question and answer"
              placeholderLabel="chatbot-widget.png — Chat Q&A screenshot"
              available={available[src]}
            />
          </div>
        </div>
      </div>
    );
  }

  if (!project.coverImage) {
    return null;
  }

  return (
    <div className="relative w-full h-[240px] bg-[#111113] border-b border-[#2A2A2E] overflow-hidden">
      <Image
        src={project.coverImage}
        alt={project.title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
      />
    </div>
  );
}

export default function ProjectCard({
  project,
  layout = "grid",
  showFocus = false,
}: ProjectCardProps) {
  const isSpotlight = layout === "spotlight";
  const isHardware = project.discipline === "hardware";

  const roleText =
    project.role ||
    (isHardware
      ? "Hardware Systems Engineer"
      : project.category === "web"
        ? "Full Stack Developer"
        : "Software Engineer");
  const categoryRoleString = `${project.category} · ${roleText}`;
  const visibleTags = project.tags.slice(0, 5);
  const showCapstoneBadge = project.badge === "Best in Capstone";

  const hasSecondary = Boolean(project.liveUrl || project.githubUrl);
  const liveLabel = project.slug === "mayo-holdings" ? "Visit Site" : "Live Demo";

  return (
    <article
      className={`group bg-[#161618] border border-[#2A2A2E] rounded-2xl overflow-hidden hover:border-[#3F3F46] transition-colors duration-200 flex flex-col ${
        isSpotlight ? "lg:flex-row lg:items-stretch" : ""
      }`}
    >
      {/* 1. Thumbnail (240px, software cards only) */}
      {!isHardware && (
        <div className={isSpotlight ? "w-full lg:w-5/12 shrink-0" : "w-full"}>
          <ProjectThumbnail project={project} />
        </div>
      )}

      {/* Main Content Body */}
      <div className="p-6 flex flex-col flex-1">
        {/* 2. Role Line (+ Best in Capstone badge on RoadRescue only) */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="font-mono text-xs font-semibold text-[#60A5FA] uppercase tracking-wider">
            {categoryRoleString}
          </span>

          {showCapstoneBadge && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold text-amber-300 bg-amber-500/15 border border-amber-400/30">
              Best in Capstone
            </span>
          )}
        </div>

        {/* 3. Title (body font, weight 800, ~26px) */}
        <h3 className="font-sans font-extrabold text-[26px] leading-snug tracking-tight text-[#F4F4F2] mb-2.5">
          <Link
            href={`/projects/${project.slug}`}
            className="hover:text-[#60A5FA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] rounded"
          >
            {project.title}
          </Link>
        </h3>

        {/* 4. Description */}
        <p className="text-[#B9B9C0] text-sm sm:text-[15px] leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Optional Current Focus Box (used on Home spotlight) */}
        {showFocus && project.currentFocus && (
          <div className="p-3.5 rounded-xl bg-[#111113] border border-[#2A2A2E] mb-5">
            <span className="font-mono text-[11px] font-semibold text-[#F4F4F2] uppercase tracking-wider block mb-1">
              Current Focus &amp; Milestones
            </span>
            <p className="text-[#B9B9C0] text-xs sm:text-sm leading-relaxed">
              {project.currentFocus}
            </p>
          </div>
        )}

        {/* 5. Metrics (MaYo only, 3 columns) */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-3 gap-2.5 p-3.5 rounded-xl bg-[#111113] border border-[#2A2A2E] mb-5">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <div className="font-sans font-extrabold text-base sm:text-lg text-[#F4F4F2] leading-tight">
                  {metric.value}
                </div>
                <div className="font-mono text-[11px] text-[#B9B9C0] leading-tight mt-1">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 6. Tags (max 5, #232327 background, no white border) */}
        <div className="flex flex-wrap gap-2 mb-6">
          {visibleTags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs px-3 py-1 rounded-lg bg-[#232327] text-[#B9B9C0]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 7. Buttons pinned to bottom (equal width, >=44px, visible keyboard focus) */}
        <div
          className={`mt-auto pt-4 border-t border-[#2A2A2E] grid gap-2.5 ${
            hasSecondary ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
          }`}
        >
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`Read case study for ${project.title}`}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-sans font-semibold text-sm flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161618]"
          >
            <span>Case Study</span>
            <svg
              className="w-4 h-4"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 3.5L10.5 8L6 12.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          {project.liveUrl ? (
            <ProjectLiveLink
              href={project.liveUrl}
              aria-label={`${liveLabel} for ${project.title}`}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#3F3F46] bg-transparent hover:bg-[#232327] text-[#F4F4F2] font-sans font-semibold text-sm flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161618]"
            >
              <span>{liveLabel}</span>
              <svg
                className="w-4 h-4 text-[#B9B9C0]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </ProjectLiveLink>
          ) : project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source code for ${project.title} on GitHub`}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#3F3F46] bg-transparent hover:bg-[#232327] text-[#F4F4F2] font-sans font-semibold text-sm flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161618]"
            >
              <svg
                className="w-4 h-4 text-[#B9B9C0]"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              <span>GitHub</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
