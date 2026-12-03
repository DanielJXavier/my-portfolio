import TimelineItem from "@/app/_components/TimelineItem";
import type { EducationContent } from "@/app/_content/education";

type EducationItemProps = EducationContent["items"][number] &
  Pick<EducationContent, "imageAltText">;

type MapSchoolIdToColor = {
  [key: string]: string;
};

const mapSchoolIdToColor: MapSchoolIdToColor = {
  unipds: "before:from-secondary before:via-secondary",
  estacio: "before:from-[#2f4ccc] before:via-[#2f4ccc]",
  fumec: "before:from-[#316ba9] before:via-[#316ba9]",
};

export default function EducationItem({
  schoolId,
  schoolName,
  fieldOfStudy,
  degree,
  startYear,
  endYear,
  subjects,
  imageAltText,
  hasBlackLogo,
}: EducationItemProps) {
  return (
    <TimelineItem
      imageSrc={`/images/education/${schoolId}.jpg`}
      imageAlt={`${imageAltText.prefix}${schoolName}${imageAltText.sufix}`}
      title={
        <>
          {fieldOfStudy} @ {schoolName}
          <span className="text-xs md:text-sm">
            {" "}({startYear} ~ {endYear})
          </span>
        </>
      }
      lineColor={mapSchoolIdToColor[schoolId]}
      hasBlackLogo={hasBlackLogo}
      testId="education-item"
    >
      <section className="pl-14 lg:px-14">
        <h3 className="xl:text-xl">{degree}</h3>
      </section>

      <section className="mt-4 pl-14 xl:px-14">
        <ul className="pl-7 list-disc text-sm xl:text-base">
          {subjects.map((subject) => (
            <li key={subject}>{subject}</li>
          ))}
        </ul>
      </section>
    </TimelineItem>
  );
}
