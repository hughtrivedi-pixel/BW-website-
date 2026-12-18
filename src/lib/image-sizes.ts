// Real pixel sizes of the site's photos, so every <img> can carry width and
// height attributes (lets the browser reserve space before the photo loads).
// Sizes were read from the files with sharp; update this list if a photo changes.
import aboutMissionBasketball from "@/assets/about-mission-basketball.webp";
import ccpCertification from "@/assets/ccp-certification.webp";
import classroomInterior from "@/assets/classroom-interior.webp";
import differenceHero from "@/assets/difference-hero.webp";
import enrichmentActivities from "@/assets/enrichment-activities.webp";
import expertManagement from "@/assets/expert-management.webp";
import infantClassroom from "@/assets/infant-classroom.webp";
import infantRoom from "@/assets/infant-room.webp";
import leadershipTrivedi from "@/assets/leadership-trivedi.webp";
import lovingEnvironment from "@/assets/loving-environment.webp";
import musicActivities from "@/assets/music-activities.webp";
import prekClassroom from "@/assets/prek-classroom.webp";
import prekSmallHands from "@/assets/prek-small-hands.webp";
import preschoolClassroom from "@/assets/preschool-classroom.webp";
import preschoolLetters from "@/assets/preschool-letters.webp";
import preschoolStudent from "@/assets/preschool-student.webp";
import programsPrek from "@/assets/programs-prek.webp";
import programsPreschool from "@/assets/programs-preschool.webp";
import programsToddler from "@/assets/programs-toddler.webp";
import provenCurriculum from "@/assets/proven-curriculum.webp";
import roboticsAnatomyStation from "@/assets/robotics-anatomy-station.webp";
import roboticsGearbotTable from "@/assets/robotics-gearbot-table.webp";
import roboticsKiboBlocks from "@/assets/robotics-kibo-blocks.webp";
import roboticsMicroscope from "@/assets/robotics-microscope.webp";
import roboticsSteamRoom from "@/assets/robotics-steam-room.webp";
import roboticsWelcomeSteam from "@/assets/robotics-welcome-steam.webp";
import safetyCamera from "@/assets/safety-camera.webp";
import schoolAgePlayground from "@/assets/school-age-playground.webp";
import schoolAgeProgram from "@/assets/school-age-program.webp";
import schoolAgeScience from "@/assets/school-age-science.webp";
import summerCampHorse from "@/assets/summer-camp-horse.webp";
import summerCampIcecream from "@/assets/summer-camp-icecream.webp";
import summerCamp from "@/assets/summer-camp.webp";
import toddlerPlay from "@/assets/toddler-play.webp";
import trsFourStarBadge from "@/assets/trs-four-star-badge.webp";

// Smaller copies made by scripts/make-photo-sizes.mjs, e.g. "infant-room-480.webp".
const smaller = import.meta.glob<string>("../assets/sized/*.webp", { eager: true, query: "?url", import: "default" });

interface Photo {
  width: number;
  height: number;
  srcSet?: string;
}

const photos = new Map<string, Photo>(
  (
    [
    [aboutMissionBasketball, 1920, 1280, "about-mission-basketball"],
    [ccpCertification, 1920, 1071, "ccp-certification"],
    [classroomInterior, 1920, 1280, "classroom-interior"],
    [differenceHero, 1920, 1278, "difference-hero"],
    [enrichmentActivities, 1920, 1280, "enrichment-activities"],
    [expertManagement, 602, 412, "expert-management"],
    [infantClassroom, 1920, 1280, "infant-classroom"],
    [infantRoom, 765, 1020, "infant-room"],
    [leadershipTrivedi, 1920, 1314, "leadership-trivedi"],
    [lovingEnvironment, 1367, 911, "loving-environment"],
    [musicActivities, 1920, 1280, "music-activities"],
    [prekClassroom, 1920, 1280, "prek-classroom"],
    [prekSmallHands, 1920, 1280, "prek-small-hands"],
    [preschoolClassroom, 1920, 1280, "preschool-classroom"],
    [preschoolLetters, 1920, 1280, "preschool-letters"],
    [preschoolStudent, 600, 800, "preschool-student"],
    [programsPrek, 1920, 1439, "programs-prek"],
    [programsPreschool, 1439, 1920, "programs-preschool"],
    [programsToddler, 1360, 1020, "programs-toddler"],
    [provenCurriculum, 1920, 1280, "proven-curriculum"],
    [roboticsAnatomyStation, 1920, 1280, "robotics-anatomy-station"],
    [roboticsGearbotTable, 1920, 1280, "robotics-gearbot-table"],
    [roboticsKiboBlocks, 1920, 1280, "robotics-kibo-blocks"],
    [roboticsMicroscope, 1920, 1280, "robotics-microscope"],
    [roboticsSteamRoom, 1920, 1280, "robotics-steam-room"],
    [roboticsWelcomeSteam, 1920, 1280, "robotics-welcome-steam"],
    [safetyCamera, 581, 520, "safety-camera"],
    [schoolAgePlayground, 1824, 1216, "school-age-playground"],
    [schoolAgeProgram, 1920, 1280, "school-age-program"],
    [schoolAgeScience, 1920, 1280, "school-age-science"],
    [summerCampHorse, 1440, 1920, "summer-camp-horse"],
    [summerCampIcecream, 1368, 1824, "summer-camp-icecream"],
    [summerCamp, 600, 450, "summer-camp"],
    [toddlerPlay, 600, 800, "toddler-play"],
    [trsFourStarBadge, 1080, 1080, "trs-four-star-badge"],
    ] as const
  ).map(([src, width, height, name]) => {
    const copies = [480, 800, 1120, 1600].flatMap((w) => {
      const url = smaller[`../assets/sized/${name}-${w}.webp`];
      return url ? [`${url} ${w}w`] : [];
    });
    return [src, { width, height, srcSet: copies.length ? [...copies, `${src} ${width}w`].join(", ") : undefined }];
  }),
);

/** How wide photos are shown: "half" the page on computers, a "third", or the "full" width. */
const shownWidths = {
  full: "(max-width: 767px) 95vw, 100vw",
  half: "(min-width: 1024px) 50vw, 92vw",
  third: "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 92vw",
};

/**
 * Attributes for an imported photo: its size, plus smaller copies so phones
 * download less. Returns {} if the photo isn't listed above.
 */
export function imageSize(
  src: string,
  shown: keyof typeof shownWidths = "half",
): { width?: number; height?: number; srcSet?: string; sizes?: string } {
  const photo = photos.get(src);
  if (!photo) return {};
  return photo.srcSet ? { ...photo, sizes: shownWidths[shown] } : { width: photo.width, height: photo.height };
}
