import { Marquee } from "@/components/ui/marquee"
import { Badge } from "@/components/ui/badge"

const recruitmentTechnologies = [
  "Workday",
  "BambooHR",
  "Greenhouse",
  "Lever",
  "SmartRecruiters",
  "JazzHR",
  "Zoho Recruit",
  "Bullhorn",
  "Jobvite",
  "iCIMS",
  "LinkedIn Recruiter",
  "Indeed",
  "Glassdoor",
  "Monster",
  "CareerBuilder",
  "ZipRecruiter",
  "AngelList",
  "Stack Overflow",
  "GitHub Jobs",
  "Dice"
];

export function RecruitmentMarqueeDemo() {
  return (
    <div className="relative overflow-hidden w-full">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...recruitmentTechnologies, ...recruitmentTechnologies, ...recruitmentTechnologies].map((tech, index) => (
          <div
            key={index}
            className="relative h-full w-fit mx-[2rem] flex items-center justify-center whitespace-nowrap flex-shrink-0"
          >
            <div className="gradient-button rounded-full px-6 py-3 text-white font-semibold text-lg">
              {tech}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
