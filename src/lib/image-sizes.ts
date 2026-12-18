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

const sizes = new Map<string, { width: number; height: number }>(
  (
    [
    [aboutMissionBasketball, 1920, 1280],
    [ccpCertification, 1920, 1071],
    [classroomInterior, 1920, 1280],
    [differenceHero, 1920, 1278],
    [enrichmentActivities, 1920, 1280],
    [expertManagement, 602, 412],
    [infantClassroom, 1920, 1280],
    [infantRoom, 765, 1020],
    [leadershipTrivedi, 1920, 1314],
    [lovingEnvironment, 1367, 911],
    [musicActivities, 1920, 1280],
    [prekClassroom, 1920, 1280],
    [prekSmallHands, 1920, 1280],
    [preschoolClassroom, 1920, 1280],
    [preschoolLetters, 1920, 1280],
    [preschoolStudent, 600, 800],
    [programsPrek, 1920, 1439],
    [programsPreschool, 1439, 1920],
    [programsToddler, 1360, 1020],
    [provenCurriculum, 1920, 1280],
    [roboticsAnatomyStation, 1920, 1280],
    [roboticsGearbotTable, 1920, 1280],
    [roboticsKiboBlocks, 1920, 1280],
    [roboticsMicroscope, 1920, 1280],
    [roboticsSteamRoom, 1920, 1280],
    [roboticsWelcomeSteam, 1920, 1280],
    [safetyCamera, 581, 520],
    [schoolAgePlayground, 1824, 1216],
    [schoolAgeProgram, 1920, 1280],
    [schoolAgeScience, 1920, 1280],
    [summerCampHorse, 1440, 1920],
    [summerCampIcecream, 1368, 1824],
    [summerCamp, 600, 450],
    [toddlerPlay, 600, 800],
    [trsFourStarBadge, 1080, 1080],
    ] as const
  ).map(([src, width, height]) => [src, { width, height }]),
);

/** Returns { width, height } for an imported photo, or {} if unknown. */
export function imageSize(src: string): { width?: number; height?: number } {
  return sizes.get(src) ?? {};
}
