import { useContext } from "react";

import TimelineItem from "@/app/_components/TimelineItem";
import { useSkillsContent } from "@/app/_hooks/useSkillsContent";

import type { Experience } from "@/app/_content/experience/shared";
import { ExperienceModeContext } from "../Experience";

type ExperienceConfig = Omit<
  Experience,
  "key" | "resume" | "resumeAccomplishments"
>;

type ExperienceItemProps = Readonly<
  Omit<ExperienceConfig, "hidden"> & {
    role: string;
    accomplishments: string[];
    imageAltText: {
      prefix: string;
      sufix: string;
    };
    dateSeparatorText: string;
    endDateText: string;
    mainStackTitle: string;
  }
>;

type MapCompanyIdToColor = {
  [key: string]: string;
};

const mapCompanyIdToColor: MapCompanyIdToColor = {
  lovevery: "before:from-secondary before:via-secondary",
  constructor: "before:from-[#0e62bb] before:via-[#0e62bb]",
  yestechnology: "before:from-secondary before:via-secondary",
  pdsacademy: "before:from-secondary before:via-secondary",
  danielxavier: "before:from-secondary before:via-secondary",
  olx: "before:from-[#6d0ad5] before:via-[#6d0ad5]",
  meaning: "before:from-[#8568ec] before:via-[#8568ec]",
  softplan: "before:from-[#5d5ef1] before:via-[#5d5ef1]",
  hotmart: "before:from-[#ee4e21] before:via-[#ee4e21]",
  sydle: "before:from-secondary before:via-secondary",
};

export default function ExperienceItem({
  role,
  companyId,
  companyName,
  startDate,
  endDate,
  accomplishments,
  mainStack,
  imageAltText,
  hasBlackLogo,
  dateSeparatorText,
  endDateText,
  mainStackTitle,
}: ExperienceItemProps) {
  const { hardSkills } = useSkillsContent();
  const experienceMode = useContext(ExperienceModeContext);

  const relatedHardSkills = hardSkills.filter(({ key }) => mainStack.includes(key));

  return (
    <TimelineItem
      imageSrc={`/images/experience/${companyId}.jpg`}
      imageAlt={`${imageAltText.prefix}${companyName}${imageAltText.sufix}`}
      title={
        <>
          {role} @ {companyName}
          <span className="text-xs md:text-sm">
            {" "}
            ({startDate} {dateSeparatorText} {endDate ?? endDateText})
          </span>
        </>
      }
      lineColor={mapCompanyIdToColor[companyId]}
      hasBlackLogo={hasBlackLogo}
      testId="experience-item"
    >
      {experienceMode === "detailed" && (
        <>
          <section className="pl-14 xl:px-14">
            <ul className="pl-7 list-disc text-sm xl:text-base">
              {accomplishments.map((accomplishment) => (
                <li key={accomplishment}>{accomplishment}</li>
              ))}
            </ul>
          </section>

          {relatedHardSkills.length > 0 && (
            <section className="mt-4 pl-14 xl:px-14">
              <h3 className="font-semibold xl:text-xl">{mainStackTitle}:</h3>

              <p className="text-sm xl:text-base">
                {relatedHardSkills.map(({ name }) => name).join(" | ")}
              </p>
            </section>
          )}
        </>
      )}
    </TimelineItem>
  );
}
