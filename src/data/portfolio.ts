export type PortfolioCategory =
  | 'All'
  | 'Event Edits'
  | 'Speed Ramp & Cutout'
  | 'Intro Edits';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  aspectLabel: '9:16 Vertical' | '16:9 Widescreen' | '4:5 Portrait';
  duration: string;
  tools: string;
  summary: string;
  editingHighlights: string[];
  videoUrl: string;
  /** Timestamp (in seconds) used to display a crisp representative still frame on the card */
  previewTime: number;
}

export const portfolioCategories: PortfolioCategory[] = [
  'All',
  'Event Edits',
  'Speed Ramp & Cutout',
  'Intro Edits',
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'vibe-function-event-edit',
    title: 'Vibe Function Event Edit',
    category: 'Event Edits',
    aspectLabel: '9:16 Vertical',
    duration: '00:46',
    tools: 'CapCut · Beat Sync · Whip Transitions',
    summary:
      'High-energy campus function recap capturing stage performances, crowd atmosphere, and vibrant group moments cut tightly to an upbeat rhythmic track.',
    editingHighlights: [
      'Fast whip-pan & zoom transitions between clips',
      'Color tint flash overlays synced to beat drops',
      'Dynamic multi-scene event storytelling',
    ],
    videoUrl: '/assets/aistudio/Vibe_function_event__edit_fae1412b.mp4',
    previewTime: 10.5,
  },
  {
    id: 'vibe-cutout-speed-ramp',
    title: 'Vibe Cutout & Speed Ramp',
    category: 'Speed Ramp & Cutout',
    aspectLabel: '9:16 Vertical',
    duration: '00:24',
    tools: 'CapCut · Subject Cutout · Speed Ramps',
    summary:
      'Rhythmic stage highlight reel combining freeze-frame subject cutouts, monochrome-to-color pops, diagonal split wipes, and smooth velocity speed ramps.',
    editingHighlights: [
      'Freeze-frame subject cutouts on key poses',
      'Diagonal split-screen & mirror transitions',
      'Smooth optical-flow speed ramps on beat hits',
    ],
    videoUrl: '/assets/aistudio/Vibe_cutout_and_speed_ramp_51e3775c.mp4',
    previewTime: 11.5,
  },
  {
    id: 'intro-for-person-edit',
    title: 'Intro for Person Edit',
    category: 'Intro Edits',
    aspectLabel: '9:16 Vertical',
    duration: '00:10',
    tools: 'CapCut · Masking · Kinetic Typography',
    summary:
      'Bold personal branding intro sequence featuring layered subject masking, glowing rim highlights, animated brush typography, and fiery atmospheric smoke.',
    editingHighlights: [
      'Clean subject cutout with glowing rim outline',
      'Layered background typography behind subject',
      'Dramatic smoke backdrop & beat-timed intro reveal',
    ],
    videoUrl: '/assets/aistudio/Intro_for_person_edit_8489f498.mp4',
    previewTime: 6.5,
  },
];
