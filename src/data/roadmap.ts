import { pythonMasteryTrack, sweBackendCsTrack } from './tracks-swe-design';
import { aiEngineeringTrack, teachingCraftTrack } from './tracks-marketing-remote';
import { instructorPlaybook } from './instructor-playbook';
import type { Track } from './types';

export const tracks: Track[] = [
  pythonMasteryTrack,
  sweBackendCsTrack,
  aiEngineeringTrack,
  teachingCraftTrack,
];

export { instructorPlaybook };
export type { Track, RoadmapStage, QuestionAnswer, CourseraCourse, PlaybookPillar } from './types';

export function getTrackBySlug(slug: string): Track | undefined {
  return tracks.find((t) => t.slug === slug);
}

export function getTotalTopicsCount(): number {
  return tracks.reduce(
    (sum, track) => sum + track.stages.reduce((s, stage) => s + stage.topics.length, 0),
    0
  );
}

export function getTotalCoursesCount(): number {
  return tracks.reduce(
    (sum, track) => sum + track.stages.reduce((s, stage) => s + stage.courseraCourses.length, 0),
    0
  );
}
