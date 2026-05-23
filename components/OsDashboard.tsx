"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Map,
  MessageSquare,
  Music2,
  NotebookPen,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

type ToolStatus = "required" | "enabled" | "disabled" | "optional";

type Tool = {
  key: string;
  label: string;
  icon: LucideIcon;
  initialStatus: ToolStatus;
  optional?: boolean;
};

const tools: Tool[] = [
  { key: "phone", label: "Phone", icon: Phone, initialStatus: "required" },
  {
    key: "messages",
    label: "Messages",
    icon: MessageSquare,
    initialStatus: "enabled",
  },
  { key: "directions", label: "Directions", icon: Map, initialStatus: "enabled" },
  { key: "notes", label: "Notes", icon: NotebookPen, initialStatus: "enabled" },
  {
    key: "music",
    label: "Music",
    icon: Music2,
    initialStatus: "optional",
    optional: true,
  },
  {
    key: "calendar",
    label: "Calendar",
    icon: CalendarDays,
    initialStatus: "optional",
    optional: true,
  },
];

const initialStatuses = tools.reduce<Record<string, ToolStatus>>(
  (statuses, tool) => ({
    ...statuses,
    [tool.key]: tool.initialStatus,
  }),
  {},
);

const statusLabels: Record<ToolStatus, string> = {
  required: "Required",
  enabled: "Enabled",
  disabled: "Disabled",
  optional: "Optional",
};

const statusClasses: Record<ToolStatus, string> = {
  required: "border-ink/20 bg-bone text-ink",
  enabled: "border-ink/16 bg-bone text-ink",
  disabled: "border-line bg-fog/55 text-ink/45",
  optional: "border-line border-dashed bg-fog/75 text-ink/65",
};

function getNextStatus(status: ToolStatus, optional?: boolean): ToolStatus {
  if (status === "required") {
    return "required";
  }

  if (!optional) {
    return status === "enabled" ? "disabled" : "enabled";
  }

  if (status === "optional") {
    return "enabled";
  }

  if (status === "enabled") {
    return "disabled";
  }

  return "optional";
}

export function OsDashboard() {
  const [statuses, setStatuses] = useState(initialStatuses);
  const [feedback, setFeedback] = useState("Only finite tools are available.");

  function updateTool(tool: Tool) {
    const currentStatus = statuses[tool.key];
    const nextStatus = getNextStatus(currentStatus, tool.optional);

    setStatuses((current) => ({
      ...current,
      [tool.key]: nextStatus,
    }));

    if (nextStatus === "required") {
      setFeedback(`${tool.label} is required.`);
      return;
    }

    setFeedback(`${tool.label} ${statusLabels[nextStatus].toLowerCase()}.`);
  }

  return (
    <div className="rounded-lg border border-line bg-fog p-5 shadow-soft md:p-7">
      <div className="flex items-start justify-between gap-5 border-b border-line pb-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink/50">
            Dashboard
          </p>
          <h2 className="heading-card mt-1 text-3xl text-ink">
            Configure only what belongs.
          </h2>
          <motion.p
            key={feedback}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-mono text-xs uppercase tracking-[0.08em] text-ink/45"
          >
            {feedback}
          </motion.p>
        </div>
        <span className="rounded-full border border-line px-3 py-1 font-mono text-xs uppercase tracking-[0.1em] text-ink/60">
          Quiet
        </span>
      </div>

      <div className="mt-5 grid gap-3">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const status = statuses[tool.key];
          const active = status === "enabled" || status === "required";

          return (
            <motion.button
              key={tool.key}
              type="button"
              aria-pressed={active}
              aria-label={`${tool.label}: ${statusLabels[status]}`}
              onClick={() => updateTool(tool)}
              whileHover={{ y: -1 }}
              whileTap={{ y: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className={`flex min-h-14 w-full items-center justify-between rounded-md border px-4 text-left transition-colors duration-300 ease-premium ${statusClasses[status]}`}
            >
              <span className="flex min-w-0 items-center gap-3 text-sm font-medium tracking-[-0.01em]">
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300 ${
                    active ? "bg-ink" : "bg-ink/25"
                  }`}
                  aria-hidden="true"
                />
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className={status === "disabled" ? "line-through" : ""}>
                  {tool.label}
                </span>
              </span>
              <span className="ml-4 shrink-0 font-mono text-xs uppercase tracking-[0.08em] text-current opacity-60">
                {statusLabels[status]}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
