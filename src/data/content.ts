import heroStudentsMentors from '../assets/images/hero_students_mentors_1798469961162.jpg';
import pathwayWorkshop from '../assets/images/pathway_workshop_session_1798469962114.jpg';
import kidsCreativeStem from '../assets/images/kids_creative_stem_1798469964034.jpg';
import kidsReadingStudio from '../assets/images/kids_reading_studio_1798469963124.jpg';
import mentorPortrait from '../assets/images/story_mentor_portrait_1798469962527.jpg';
import liveMeetSessionUser from '../assets/images/live_meet_session_user_1798478289592.jpg';
import headerStudentsMobileMeet from '../assets/images/header_students_mobile_meet_1798480912536.jpg';
import headerStudentsMobileMeetTwo from '../assets/images/hero_students_cafe_meet_1798551454921.jpg';
import headerStudentsMobileMeetThree from '../assets/images/hero_students_outdoor_courtyard_1798551454086.jpg';

const publicAsset = (relativePath: string) =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

export const APP_LINKS = {
  talentFlow: 'https://talent-flow-s.vercel.app/',
  talentFlowKids: 'https://talentflowkids.vercel.app/',
} as const;

export const IMAGES = {
  heroStudentsMentors,
  pathwayWorkshop,
  kidsCreativeStem,
  kidsReadingStudio,
  mentorPortrait,
  liveMeetSessionUser,
  headerStudentsMobileMeet,
  headerStudentsMobileMeetTwo,
  headerStudentsMobileMeetThree,
} as const;

export const ILLUSTRATIONS = {
  booksLearning: publicAsset('assets/aistudio/4807_7523a300.jpg'),
  instructorClass: publicAsset('assets/aistudio/4420721_1803dfac.jpg'),
  assignmentsChecklist: publicAsset('assets/aistudio/6206973_32856d43.jpg'),
} as const;

export interface PathwayStage {
  id: 'connect' | 'submit' | 'grow';
  index: string;
  label: string;
  title: string;
  summary: string;
  pace: string;
  outcome: string;
  milestones: string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export const PATHWAY_STAGES: PathwayStage[] = [
  {
    id: 'connect',
    index: '01',
    label: 'Enroll and connect',
    title: 'Stay close to your instructor beyond campus',
    summary:
      'Enroll in a focused course and keep every announcement, lesson outline, and live Google Meet session together in one dependable home outside school hours.',
    pace: 'Google Meet API built in',
    outcome: 'Shared course workspace',
    milestones: [
      'Join enrolled courses with clear weekly structure',
      'Meet instructors live on Google Meet without hunting for links',
      'Keep class momentum moving between physical sessions',
    ],
    image: IMAGES.heroStudentsMentors,
    imageAlt: 'University students and an instructor collaborating over laptops and notebooks at a sunlit oak table',
    imageCaption: 'Connected cohort · Live Google Meet check ins and course notes',
  },
  {
    id: 'submit',
    index: '02',
    label: 'Learn and submit work',
    title: 'Turn every lesson into submitted coursework',
    summary:
      'Real skills stick when students practice them. Open assignment briefs, complete practical exercises, and submit your finished work straight inside each enrolled course.',
    pace: 'Direct course submissions',
    outcome: 'Organized assignment record',
    milestones: [
      'Read clear task expectations right inside your course',
      'Submit completed assignments directly to your instructor',
      'Review feedback clearly so every next draft improves',
    ],
    image: IMAGES.pathwayWorkshop,
    imageAlt: 'Two young adult students presenting a project sketchbook and laptop prototype to an instructor',
    imageCaption: 'Coursework review · From draft exercise to finished submission',
  },
  {
    id: 'grow',
    index: '03',
    label: 'Grow lasting skills',
    title: 'Step into real opportunities with confidence',
    summary:
      'With completed courses, live instructor guidance, and a track record of submitted work, students graduate each stage ready to apply practical skills in the real world.',
    pace: 'Practical skill growth',
    outcome: 'Confidence built on real work',
    milestones: [
      'Build habits of meeting deadlines and presenting ideas clearly',
      'Look back on finished coursework that proves real effort',
      'Carry practical skills forward into school, work, or new ventures',
    ],
    image: IMAGES.mentorPortrait,
    imageAlt: 'Mentor seated beside a smiling university student reviewing a printed portfolio near sunlit windows',
    imageCaption: 'Mentoring milestone · Preparing skills for real opportunities',
  },
];

export interface KidsAgeTrack {
  id: 'curiosity' | 'builders' | 'explorers';
  ageRange: string;
  label: string;
  title: string;
  summary: string;
  rhythm: string;
  parentNote: string;
  projects: {
    title: string;
    detail: string;
  }[];
  image: string;
  imageAlt: string;
}

export const KIDS_AGE_TRACKS: KidsAgeTrack[] = [
  {
    id: 'curiosity',
    ageRange: 'Ages 6 to 8',
    label: 'Curiosity',
    title: 'Turn early wonder into creative habits',
    summary:
      'Short visual activities help young learners read, spot patterns, and express bold ideas with warm encouragement and zero classroom stress.',
    rhythm: '20 min sessions · Parent friendly',
    parentNote: 'Built for relaxed co learning at home or in early classrooms using paper sketches and the screen together.',
    projects: [
      {
        title: 'Picture storyboard journal',
        detail: 'Sketch a three frame adventure and talk through how each character solves a small puzzle.',
      },
      {
        title: 'Pattern and shape hunt',
        detail: 'Find everyday geometry around home and sort favorite discoveries onto a visual board.',
      },
    ],
    image: IMAGES.kidsReadingStudio,
    imageAlt: 'Two young students collaborating with colored pencils, paper storyboards, and a tablet near a sunny window',
  },
  {
    id: 'builders',
    ageRange: 'Ages 9 to 11',
    label: 'Builders',
    title: 'Hands on projects that spark real problem solving',
    summary:
      'Growing builders test simple ideas, collaborate with classmates, and practice explaining what they created in clear, confident language.',
    rhythm: '35 min sessions · Team or solo',
    parentNote: 'Weekly progress highlights let parents and teachers celebrate genuine effort and curiosity after every build.',
    projects: [
      {
        title: 'Craft and cardboard engineering',
        detail: 'Design a simple working mechanism, test where it bends, and improve the build after one trial.',
      },
      {
        title: 'Mini science explainer deck',
        detail: 'Choose a favorite question from nature and present the answer in four clear visual slides.',
      },
    ],
    image: IMAGES.kidsCreativeStem,
    imageAlt: 'Children building a hands on wooden robotics kit together with a supportive teacher in natural light',
  },
  {
    id: 'explorers',
    ageRange: 'Ages 12 to 14',
    label: 'Explorers',
    title: 'Ready for structured courses and early portfolios',
    summary:
      'Explorers practice managing longer projects, sharing thoughtful updates, and building strong study habits right before stepping into TalentFlow.',
    rhythm: '45 min sessions · Guided independence',
    parentNote: 'Clear milestones nurture ownership while keeping parents and instructors informed at every step.',
    projects: [
      {
        title: 'Community problem brief',
        detail: 'Pick one school or neighborhood challenge, sketch practical solutions, and pitch a clear plan.',
      },
      {
        title: 'First digital portfolio page',
        detail: 'Gather favorite drawings, early code experiments, or essays inside one clean personal showcase.',
      },
    ],
    image: IMAGES.kidsCreativeStem,
    imageAlt: 'Young learners collaborating on a creative engineering project with an instructor watching closely',
  },
];

export const BENEFITS = [
  {
    id: 'meet',
    title: 'Live classes on Google Meet',
    detail:
      'With the Google Meet API built right in, instructors host live classes and check ins while enrolled students join straight from TalentFlow.',
  },
  {
    id: 'assignments',
    title: 'Assignments inside every course',
    detail:
      'Students submit coursework directly inside their enrolled courses so nothing gets buried in email threads or chat groups.',
  },
  {
    id: 'outside',
    title: 'Connected outside physical meetings',
    detail:
      'Keep courses, reminders, and discussions moving smoothly between school hours, weekends, and remote study sessions.',
  },
  {
    id: 'kids',
    title: 'Built for growing learners too',
    detail:
      'Younger learners aged 6 to 14 build creative confidence inside TalentFlow Kids before advancing into full career courses.',
  },
];

export interface ProcessStepItem {
  step: string;
  title: string;
  detail: string;
  output: string;
  illustration: string;
  illustrationAlt: string;
  illustrationBg: string;
}

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    step: '01',
    title: 'Enroll in your course',
    detail:
      'Students join their assigned or chosen course inside TalentFlow, with lessons and expectations laid out cleanly from day one.',
    output: 'Enrolled course home ready',
    illustration: ILLUSTRATIONS.booksLearning,
    illustrationAlt:
      'Three students reading books on top of a tall stack of colorful textbooks under a bright lightbulb',
    illustrationBg: 'bg-white',
  },
  {
    step: '02',
    title: 'Join live Google Meet sessions',
    detail:
      'When it is time to meet outside the physical classroom, instructors launch a Google Meet session directly through TalentFlow.',
    output: 'Real time class connection',
    illustration: ILLUSTRATIONS.instructorClass,
    illustrationAlt:
      'Instructor holding a book and speaking with two students raising hands and taking notes at desks',
    illustrationBg: 'bg-[#f5f5f5]',
  },
  {
    step: '03',
    title: 'Submit work and build skills',
    detail:
      'Complete practical tasks, turn in assignments inside the course, and keep improving real skills that prepare you for what comes next.',
    output: 'Submitted coursework and skill growth',
    illustration: ILLUSTRATIONS.assignmentsChecklist,
    illustrationAlt:
      'Student holding a large pencil checking off completed tasks on a clipboard beside a lightbulb and hourglass',
    illustrationBg: 'bg-white',
  },
];

export interface PlatformHighlight {
  id: 'meet' | 'assignments' | 'continuity';
  kicker: string;
  title: string;
  detail: string;
}

export const PLATFORM_HIGHLIGHTS: PlatformHighlight[] = [
  {
    id: 'meet',
    kicker: 'Google Meet API integration',
    title: 'Host live sessions right where your course lives',
    detail:
      'TalentFlow integrates directly with the Google Meet API so instructors can schedule and run live lectures, office hours, and group reviews without pasting random links across separate apps.',
  },
  {
    id: 'assignments',
    kicker: 'Course assignment workflow',
    title: 'Submit assignments directly inside enrolled courses',
    detail:
      'Students access task briefs and turn in completed coursework straight into the right course, making it simple for instructors to track submissions and guide real progress.',
  },
  {
    id: 'continuity',
    kicker: 'Outside school collaboration',
    title: 'Keep instructors and students aligned after class',
    detail:
      'When physical meetings end, learning keeps moving. Course updates, live conversations, and hands on practice stay united in one calm workspace built for serious skill growth.',
  },
];

export interface PlayStoreAppItem {
  id: 'talentflow' | 'kids';
  name: string;
  status: string;
  description: string;
  webUrl: string;
  webLabel: string;
}

export const PLAY_STORE_APPS: PlayStoreAppItem[] = [
  {
    id: 'talentflow',
    name: 'TalentFlow',
    status: 'Coming soon to Google Play · Live on web',
    description:
      'Join live Google Meet classes, follow enrolled courses, and submit assignments from your phone once our Android release launches.',
    webUrl: APP_LINKS.talentFlow,
    webLabel: 'Open TalentFlow on web',
  },
  {
    id: 'kids',
    name: 'TalentFlow Kids',
    status: 'Coming soon to Google Play · Live on web',
    description:
      'Bring guided projects and creative skill building for ages 6 to 14 to Android devices as our developers finish preparing the Play Store release.',
    webUrl: APP_LINKS.talentFlowKids,
    webLabel: 'Open TalentFlow Kids on web',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How does TalentFlow keep classes connected outside physical meetings?',
    answer:
      'TalentFlow gives instructors and students one shared space outside school hours. Classes can gather for live sessions on Google Meet, review course lessons, and turn in assignments without jumping across separate apps.',
  },
  {
    question: 'Is Google Meet built directly into TalentFlow?',
    answer:
      'Yes. TalentFlow integrates with the Google Meet API so instructors can schedule and host live classes, workshops, and check ins while enrolled students join smoothly from their workspace.',
  },
  {
    question: 'Can students submit assignments inside their courses?',
    answer:
      'Yes. Students enrolled in a course can open each brief and submit their completed assignments directly inside that course, keeping submissions organized and easy for instructors to review.',
  },
  {
    question: 'Are TalentFlow and TalentFlow Kids available on the Google Play Store?',
    answer:
      'Not yet. Both apps are live on the web right now, and our developers are actively working to make TalentFlow and TalentFlow Kids available on the Google Play Store soon.',
  },
  {
    question: 'How are TalentFlow and TalentFlow Kids different?',
    answer:
      'TalentFlow serves older students, instructors, and skill builders with live Google Meet sessions, enrolled courses, and assignment submissions. TalentFlow Kids offers playful, guided projects tailored for children aged 6 to 14.',
  },
  {
    question: 'What ages does TalentFlow Kids support?',
    answer:
      'TalentFlow Kids groups activities into three clear bands: Curiosity for ages 6 to 8, Builders for ages 9 to 11, and Explorers for ages 12 to 14.',
  },
  {
    question: 'Do students need prior experience to start?',
    answer:
      'No prior experience is required. Courses begin with clear foundations and practical steps so learners build real capability week by week.',
  },
  {
    question: 'How can I open TalentFlow or TalentFlow Kids right now?',
    answer:
      'Both apps run immediately in any modern browser. Click Start learning in the top bar or use the direct launch links across the TalentFlow Kids, Play Store preview, and footer sections.',
  },
];

export const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy policy',
    updated: 'Updated December 2026',
    paragraphs: [
      'This landing page does not collect personal information or load third party advertising trackers or marketing profiles.',
      'When you launch TalentFlow or TalentFlow Kids directly, review the privacy controls inside each live application for account, Google Meet session, and coursework handling.',
    ],
  },
  terms: {
    title: 'Terms of use',
    updated: 'Updated December 2026',
    paragraphs: [
      'This overview site introduces the TalentFlow learning ecosystem and links directly to the live TalentFlow and TalentFlow Kids web applications.',
      'References to the Google Play Store reflect native Android apps currently in development and not yet released on Google Play.',
    ],
  },
};
