import React from "react";
import { Cpu, Terminal, Cloud, type LucideIcon } from "lucide-react";
import SectionHeader, { type SectionCopy } from "@/components/SectionHeader";

export interface SkillsData {
  hardwareSkills: string[];
  softwareSkills: string[];
  cloudSkills: string[];
}

/** "Languages: Java, Python." -> label "Languages", value "Java, Python" */
function SkillEntry({ text }: { text: string }) {
  const split = text.indexOf(": ");
  const label = split > 0 ? text.slice(0, split).trim() : null;
  const value = (split > 0 ? text.slice(split + 2) : text)
    .trim()
    .replace(/\.$/, "");

  return (
    <>
      {label && (
        <span className="font-mono text-xs text-muted block mb-1">{label}</span>
      )}
      <span className="text-sm text-subtle">{value}</span>
    </>
  );
}

function SkillGroup({
  icon: Icon,
  label,
  skills,
}: {
  icon: LucideIcon;
  label: string;
  skills: string[];
}) {
  return (
    <div>
      <div className="flex items-center gap-2 pb-3 border-b border-line">
        <Icon size={16} strokeWidth={1.5} className="text-muted shrink-0" />
        <h3 className="text-sm font-medium text-foreground">{label}</h3>
      </div>
      {skills.length === 0 ? (
        <p className="py-2 text-sm text-muted">None listed yet</p>
      ) : (
        <ul>
          {skills.map((skill, index) => (
            <li
              key={`${skill}-${index}`}
              className="py-3 border-b border-line"
            >
              <SkillEntry text={skill} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function SkillsSection({
  data,
  section,
}: {
  data?: SkillsData;
  section?: SectionCopy;
}) {
  const hardwareSkills = data?.hardwareSkills ?? [];
  const softwareSkills = data?.softwareSkills ?? [];
  const cloudSkills = data?.cloudSkills ?? [];
  const isEmpty =
    hardwareSkills.length + softwareSkills.length + cloudSkills.length === 0;

  return (
    <section
      id="skills"
      className="w-full px-6 md:px-8 py-24 md:py-32 bg-surface border-y border-line"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader designator="C5" title={section?.title || "Skills"}>
          {section?.intro && (
            <p className="whitespace-pre-line">{section.intro}</p>
          )}
        </SectionHeader>

        {isEmpty ? (
          <p className="text-muted">No skills listed yet</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            <SkillGroup icon={Cpu} label="Hardware" skills={hardwareSkills} />
            <SkillGroup
              icon={Terminal}
              label="Software"
              skills={softwareSkills}
            />
            <SkillGroup
              icon={Cloud}
              label="Cloud and DevOps"
              skills={cloudSkills}
            />
          </div>
        )}
      </div>
    </section>
  );
}
