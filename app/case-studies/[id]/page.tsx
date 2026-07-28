import Link from "next/link";
import Image from "next/image";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { notFound } from "next/navigation";

// Map local header videos to Drive links. Replace placeholders with actual IDs.
const caseDriveLinks: Record<string, string> = {
  "ai_short_film_video.mp4": "https://drive.google.com/file/d/1HECp8fhcLmtqVkqUATtQLo41Cy8RvQwM/view",
};

function resolveCaseDrive(videoPath?: string) {
  if (!videoPath) return undefined;
  const parts = videoPath.split('/');
  const name = parts[parts.length - 1];
  return caseDriveLinks[name];
}

interface CaseStudy {
  id: string;
  title: string;
  shortDesc: string;
  category: string;
  headerImage: string;
  headerVideo?: string;
  
  // 1. Overview
  problem: string;
  targetUsers: string;

  // 2. Research & Insights
  research: string;
  painPoints: string[];
  keyFindings: string[];
  personas: { title: string; desc: string }[];

  // 3. UX Design Flow
  userJourney: string;
  taskFlows: string;
  informationArchitecture: string;

  // 4. Wireframing & Ideation
  wireframes: string;
  designDecisions: string;

  // 5. UI Design
  uiDesign: string;
  visualHierarchy: string;
  accessibility: string;

  // 6. Navigation & Interaction Design
  navigationStructure: string;
  userMovement: string;
  interactionPatterns: string;

  // 7. Tools Used
  toolsUsed: string[];

  // 8. Outcome & Impact
  finalOutcome: string;
  metrics: string;
  learnings: string;
}

const caseStudiesData: Record<string, CaseStudy> = {
  "student-job-finder": {
    id: "student-job-finder",
    title: "Student Job Finder App",
    shortDesc: "A mobile-first job discovery platform empowering students to seamlessly find relevant internships and track applications.",
    category: "Mobile UI/UX Design",
    headerImage: "/projects/job-finder-ui.png",
    
    // Overview
    problem: "Students struggle to find relevant internships in a highly fragmented market. Existing job platforms are overwhelming, cluttered with senior roles, and require repetitive, tedious application processes that don't fit the mobile-first behavior of Gen Z.",
    targetUsers: "Undergraduate and graduate students aged 18-24, actively seeking internships or entry-level positions.",
    
    // Research & Insights
    research: "I conducted user interviews with 50+ college students and surveyed 120 individuals using Google Forms. Competitor analysis revealed that major platforms (LinkedIn, Indeed) lacked targeted filtering for student schedules and specific graduation cohorts.",
    painPoints: [
      "Application anxiety and lack of transparency regarding application status.",
      "Irrelevant job recommendations that require senior-level experience.",
      "Lengthy, desktop-oriented application forms."
    ],
    keyFindings: [
      "80% of students preferred swiping or one-tap apply features on mobile devices.",
      "Clear salary transparency and company culture were the highest priority data points.",
      "Students drop off applications that take longer than 5 minutes on mobile."
    ],
    personas: [
      { title: "Alex (21) - The Tech Major", desc: "Seeks software engineering internships. Values transparent salary data, remote flexibility, and quick application turnaround." },
      { title: "Samantha (20) - The Busy Student", desc: "Looking for part-time graphic design gigs near campus. Needs highly specific location-based filters and schedule matching." },
    ],

    // UX Design Flow
    userJourney: "The journey maps out the student's emotional arc: from the anxiety of the job hunt to the dopamine hit of discovering a matching role, applying with one tap, and receiving a clear status tracking update.",
    taskFlows: "Focused primarily on the 'Discovery to Apply' flow. The user opens the app, sees a tailored feed based on their major, reviews a job card with key details highlighted, and taps 'Apply'—using their pre-saved universal profile.",
    informationArchitecture: "A flat, bottom-navigation architecture with 4 core pillars: Home (Feed), Search (Filters), Messages (Recruiter Chat), and Profile (Saved data/Applications Status).",

    // Wireframing & Ideation
    wireframes: "Initial low-fidelity sketches explored a Tinder-style swiping interface vs. a standard vertical feed. User testing on paper prototypes revealed that vertical scrolling felt more professional for jobs, while swiping felt too casual.",
    designDecisions: "I opted for a card-based vertical feed. To minimize cognitive load, each card only displays Role, Company, Salary, and Match Percentage. Further details are progressively disclosed upon tapping the card.",

    // UI Design
    uiDesign: "Applied a clean, modern dark theme styling with glowing neon purple and blue accents to appeal to the Gen-Z demographic without looking overly playful.",
    visualHierarchy: "Used the 'F-pattern' for readability. Large, bold typography for job titles, secondary muted colors for company details, and high-contrast primary buttons for the 'Apply' action.",
    accessibility: "Ensured a minimum contrast ratio of 4.5:1 for all text. Touch targets were standardized to 48x48dp to ensure comfortable mobile tapping.",

    // Navigation & Interaction Design
    navigationStructure: "Persistent bottom navigation bar utilizing glassmorphism to maximize vertical screen real estate for the job feed.",
    userMovement: "Screen transitions utilize a smooth slide-in from the right to simulate moving deeper into a job description, and a swipe-back gesture for intuitive reverse navigation.",
    interactionPatterns: "Haptic feedback on application submission. Micro-interactions like the 'Save/Bookmark' icon turning filled with a subtle pop animation to provide satisfying immediate feedback.",

    // Tools Used
    toolsUsed: ["Figma (UI Design & Prototyping)", "FigJam (User Journeys & IA)", "Typeform (User Research)"],

    // Outcome & Impact
    finalOutcome: "A high-fidelity interactive prototype that successfully streamlined the application process down to three taps.",
    metrics: "In usability testing, the 'Time-to-Apply' decreased by 75% compared to traditional mobile web forms. The prototype achieved a System Usability Scale (SUS) score of 88.",
    learnings: "Minimalism is critical in stressful user workflows. Progressive disclosure effectively eliminated the overwhelming feeling students experienced on traditional job boards.",
  },
  "edtech-ai-tutor": {
    id: "edtech-ai-tutor",
    title: "AI Tutor Lab",
    shortDesc: "An AI-powered adaptive learning dashboard that personalizes educational content based on real-time user behavior.",
    category: "EdTech Dashboard UI/UX",
    headerImage: "/projects/edtech-dashboard.png",
    
    // Overview
    problem: "Traditional online learning platforms offer a 'one-size-fits-all' curriculum. This lack of personalization leads to learner fatigue, frustration when stuck, and ultimately high course drop-off rates.",
    targetUsers: "High school students struggling with complex subjects and adult learners upskilling in tech.",
    
    // Research & Insights
    research: "Analyzed behavioral data from existing MOOCs and conducted 1-on-1 interviews with 20 frequent online learners to understand why they abandon courses.",
    painPoints: [
      "Feeling completely stuck on a concept with no immediate help available.",
      "Overwhelm from facing a massive list of 1-hour long lecture videos.",
      "Lack of clear, actionable progress tracking."
    ],
    keyFindings: [
      "Learners prefer bite-sized (5-10 minute) interactive segments over long videos.",
      "Having conversational access to a mentor or tutor significantly reduces drop-off rates.",
      "Gamified progress indicators boost daily return rates."
    ],
    personas: [
      { title: "Jake (15)", desc: "High schooler struggling with fundamental math concepts. Needs step-by-step guidance and immediate, judgment-free feedback." },
      { title: "Maria (28)", desc: "Adult learner upskilling for a career change. Has highly limited study time and needs a highly efficient, focused curriculum." }
    ],

    // UX Design Flow
    userJourney: "The journey focuses on the 'Stuck to Solved' loop. A user watches a short interactive module, attempts a quiz, fails, and seamlessly transitions into a guided AI chat session to resolve the misunderstanding.",
    taskFlows: "The core flow is: Dashboard Entry -> AI Recommended Next Lesson -> Interactive Learning Widget -> Contextual AI Questioning -> Mastery Confirmed.",
    informationArchitecture: "A split-pane architecture. The left rail houses fixed navigation (Courses, Analytics, Settings), the main body serves the dynamic learning path, and an expandable right rail houses the persistent AI Tutor.",

    // Wireframing & Ideation
    wireframes: "Early wireframes explored how to integrate the AI tutor. Initially, it was a pop-up modal, but users found it disruptive. It evolved into a persistent, resizable side-panel, allowing side-by-side learning.",
    designDecisions: "Decided to use a card-based layout for the learning path to make the curriculum feel like achievable 'stepping stones' rather than a daunting list.",

    // UI Design
    uiDesign: "Implemented a premium dark theme presentation to reduce eye strain during late-night study sessions, augmented with neon purple and blue accents to highlight interactable elements.",
    visualHierarchy: "The 'Next Suggested Action' has the highest visual weight. Analytical data (time studied, streaks) is pushed to the secondary peripheral vision areas.",
    accessibility: "Support for dynamic text resizing and high-contrast focus states for keyboard navigation, catering to diverse learner accessibility needs.",

    // Navigation & Interaction Design
    navigationStructure: "Persistent sidebar for macro-navigation, with horizontal breadcrumbs applied to specific course drill-downs to prevent the user from feeling lost.",
    userMovement: "Seamless, single-page application (SPA) feeling. Clicking a module doesn't load a new page, but expands the card into a focused theater mode.",
    interactionPatterns: "Floating interactive elements. When the AI tutor suggests a hint, a subtle glowing animation draws the eye without forcing an intrusive popup.",

    // Tools Used
    toolsUsed: ["Figma (UI & Component Library)", "Miro (User Flow Diagrams)", "Notion (Research Synthesis)"],

    // Outcome & Impact
    finalOutcome: "A highly engaging dashboard prototype that successfully mimics the experience of having a responsive, personal 1-on-1 tutor.",
    metrics: "User testing indicated a projected 40% increase in course completion rates due to the immediate resolution of learning roadblocks.",
    learnings: "Balancing data density is the hardest part of dashboard design. I learned that progressively disclosing analytics keeps the user focused on learning rather than stats.",
  },
  "hospital-management": {
    id: "hospital-management",
    title: "Hospital Management System",
    shortDesc: "A modernized patient management interface designed to drastically reduce administrative overhead and clinical waiting times.",
    category: "Healthcare UI/UX",
    headerImage: "/projects/hospital-dashboard.png",
    
    // Overview
    problem: "Hospital receptionists and clinic staff face constant burnout due to dealing with inefficient, scattered legacy software. This results in slow patient intakes, chaotic queueing, and ultimately, frustrated patients.",
    targetUsers: "Hospital administrative staff (receptionists, intake managers) and triage nurses.",
    
    // Research & Insights
    research: "Conducted field observations at 3 local clinics. Watched staff interact with their current systems and mapped out the exact number of clicks required to check in a patient.",
    painPoints: [
      "Staff having to keep 5+ tabs open to view a single patient's holistic profile.",
      "High visual clutter and tiny text leading to data entry errors.",
      "Complete lack of real-time visibility into the current waiting room queue."
    ],
    keyFindings: [
      "The average check-in took 4 minutes, largely due to software lag and tab-switching.",
      "Staff rely heavily on keyboard shortcuts because using the mouse is too slow.",
      "Color-coding severity levels on screen drastically speeds up triage response times."
    ],
    personas: [
      { title: "Nurse Sarah (34)", desc: "Manages triage for a busy ER. Highly stressed, needs fast, error-free data entry and clear visibility of critical patients." },
      { title: "Admin David (45)", desc: "Handles front-desk check-ins. Needs to quickly verify insurance and schedule follow-ups without system crashes." }
    ],

    // UX Design Flow
    userJourney: "Mapped the 'Patient Arrival to Doctor Handoff' flow. Focused the UX on the staff's perspective, ensuring that at every touchpoint, the system proactively surfaced the most needed piece of information.",
    taskFlows: "Redesigned the intake flow: Search Patient -> Unified Profile View -> One-Click Check In -> Auto-assign to available queue.",
    informationArchitecture: "Shifted from a fragmented multi-page architecture to a 'Pane-of-Glass' dashboard model where Queue, Patient Details, and Quick Actions exist on a single, intelligently segmented screen.",

    // Wireframing & Ideation
    wireframes: "Created low-fidelity whiteboard sketches to negotiate screen real estate. The challenge was fitting Patient History, Current Vitals, and the Live Queue on one screen without it looking cluttered.",
    designDecisions: "Prioritized large, high-contrast typography and utilized a strict 12-column grid. I decided to tuck secondary administrative actions behind a 'Quick Actions' floating menu to save space.",

    // UI Design
    uiDesign: "Adopted a calm, minimal dark theme using soft teal, deep blue, and muted grey. Healthcare software shouldn't cause anxiety; the color palette was chosen specifically to reduce eye strain over 12-hour shifts.",
    visualHierarchy: "Critical alerts (allergies, extreme vitals) use standard medical red/orange severity colors, breaking the calm palette intentionally to command immediate attention.",
    accessibility: "Strict adherence to WCAG 2.1 AA standards. Verified that color-coding was always accompanied by clear iconography for color-blind staff.",

    // Navigation & Interaction Design
    navigationStructure: "Collapsible left-hand sidebar for main hospital departments, freeing up maximum horizontal width for large data tables.",
    userMovement: "Modals are used for quick data entry (like adding a blood pressure reading) so the user never loses context of the main queue behind it.",
    interactionPatterns: "Keyboard-first design. Ensured every major primary action (Check-in, Save, Print) was clearly labeled with its corresponding keyboard shortcut (e.g., Ctrl+Enter) to speed up workflows.",

    // Tools Used
    toolsUsed: ["Figma (UI Design)", "Balsamiq (Initial low-fi wireframes)", "Optimal Workshop (Card sorting for IA)"],

    // Outcome & Impact
    finalOutcome: "A clean, highly functional intake prototype that consolidated 4 fragmented workflows into a single cohesive screen.",
    metrics: "Simulated task-completion testing showed a 30% reduction in average check-in times and a near 0% severity-rating error rate.",
    learnings: "In enterprise and healthcare UX, clarity, predictability, and efficiency absolutely trump flashy interactions. "
  },
  "ai-chatbot": {
    id: "ai-chatbot",
    title: "AI Assistant Chatbot",
    shortDesc: "A futuristic conversational UI aiming to bridge the gap between rigid prompt-interfaces and natural human dialogue.",
    category: "Conversational UI",
    headerImage: "/projects/chatbot-ui.png",
    
    // Overview
    problem: "Current AI and customer service chatbots often feel rigid, mechanical, and frustrating. Users don't know what the AI is 'thinking,' leading to impatience when responses take longer than a split second.",
    targetUsers: "General tech-savvy consumers interacting with an AI assistant for productivity and problem-solving.",
    
    // Research & Insights
    research: "Analyzed 100+ user interactions across ChatGPT, Claude, and traditional support bots. Mapped out the emotional peaks and valleys of a typical chat session.",
    painPoints: [
      "The 'dead air' feeling when an AI is processing a complex request with no visual feedback.",
      "Difficulty recalling past context or scrolling up through massive walls of generated text.",
      "Uncertainty on how to structure a prompt to get the desired result."
    ],
    keyFindings: [
      "Visual feedback of 'processing' dramatically increases user patience.",
      "Contextual quick-replies or suggested next questions keep the user engaged.",
      "Users prefer clearly delineated visual containers for code, lists, and plain text."
    ],
    personas: [
      { title: "The Power User", desc: "Wants fast, dense information. Frequently uses code snippets and needs the UI to organize complex outputs neatly." },
      { title: "The Frustrated Customer", desc: "Just wants a quick answer. Needs the interface to guide them seamlessly without requiring them to 'learn how to prompt'." }
    ],

    // UX Design Flow
    userJourney: "Focused on the micro-journey of a single query: Prompt Input -> AI 'Thinking' State -> Structured Output -> Suggested Follow-ups.",
    taskFlows: "Designed a smooth onboarding flow introducing the AI's capabilities, followed by the core chat loop.",
    informationArchitecture: "A highly simplified structure. A central chat feed, a sticky bottom input area, and a collapsible side drawer for 'Chat History' and 'AI Personas/Settings'.",

    // Wireframing & Ideation
    wireframes: "Mapped out different chat bubble styles. Decided against traditional 'left/right' iMessage style bubbles because AI outputs are often long documents. Instead, opted for a stacked, inline block approach.",
    designDecisions: "Introduced a central 'AI glowing orb' status indicator. Rather than a standard loading spinner, the orb morphs and pulses based on whether the AI is 'listening', 'searching', or 'typing'.",

    // UI Design
    uiDesign: "Sleek, futuristic dark mode interface. Implemented smooth gradients, glassmorphic panels for the sticky headers, and neon purple/blue accents to give the AI a distinct, premium identity.",
    visualHierarchy: "The output text is the absolute primary focus, using high-quality sans-serif typography (Inter). AI constraints and system text remain highly muted.",
    accessibility: "Generous line-height and line-width restrictions (max 70 characters per line) to ensure long-form reading comfort.",

    // Navigation & Interaction Design
    navigationStructure: "Minimal navigation. The focus is entirely on the conversational interface. Settings and history are intentionally tucked away to reduce cognitive load.",
    userMovement: "Auto-scrolling mechanics dynamically adjust so the user isn't abruptly snapped to the bottom when reading a streaming response.",
    interactionPatterns: "Micro-animations heavily utilized: typing indicators, smooth fading in of streaming text, and hover states on code blocks allowing instant 'Copy to Clipboard' actions.",

    // Tools Used
    toolsUsed: ["Figma (UI & Advanced Prototyping)", "After Effects (Orb Animation Mockups)"],

    // Outcome & Impact
    finalOutcome: "A highly polished conversational UI that feels alive, responsive, and trustworthy.",
    metrics: "Qualitative feedback indicated the 'pulsing orb' and structured output blocks made the AI feel 50% more capable and reliable compared to a standard text wall.",
    learnings: "Micro-animations are not just visual flair in conversational UI; they are a critical functional communication tool that manages user expectations of latency."
  },
  "data-analytics": {
    id: "data-analytics",
    title: "Sales Data Dashboard",
    shortDesc: "A clear, actionable Business Intelligence tool translating complex sales spreadsheets into an intuitive visual story.",
    category: "Business Intelligence",
    headerImage: "/projects/data-dashboard.png",
    
    // Overview
    problem: "Sales teams and regional managers are drowning in raw spreadsheet data. Extracting meaningful, time-sensitive insights takes too long, delaying critical business decisions.",
    targetUsers: "Sales Directors, Regional Managers, and Account Executives.",
    
    // Research & Insights
    research: "Conducted contextual inquiries with 5 Sales Directors. Watched them manually compile weekly reports from various CRM exports.",
    painPoints: [
      "Data paralysis: too many numbers presented with no clear hierarchy.",
      "Inability to easily drill-down from a macro view to a specific poorly-performing region.",
      "Dashboards feeling clunky and visually dated."
    ],
    keyFindings: [
      "Executives only look at 3 main KPIs: Total Revenue, Pipeline Velocity, and Churn.",
      "Visual anomalies (drastic spikes or drops) need to be instantly identifiable.",
      "Users need robust date and region filtering built directly into the widget level."
    ],
    personas: [
      { title: "Sarah - Sales Director", desc: "Needs an at-a-glance view of the entire global pipeline to report to the CEO every Monday morning." },
      { title: "Mark - Regional Manager", desc: "Needs to drill down into specific product performance metrics within the Asian market." }
    ],

    // UX Design Flow
    userJourney: "Catered to the 'Morning Brief' journey. The user logs in, instantly sees the health of the business via macro KPIs, spots a red indicator in a specific region, clicks to drill down, and exports a specific insight.",
    taskFlows: "Global Overview -> Filter by Parameter (Date/Region) -> Identify Outlier -> Expand Chart Detail -> Export Data.",
    informationArchitecture: "A modular, grid-based dashboard layout. Macro KPIs live strictly at the top, trend charts in the middle, and raw tabular data (for deep dives) lives at the bottom.",

    // Wireframing & Ideation
    wireframes: "Experimented with various data visualization types (Pie vs. Bar vs. Line). Decided to heavily restrict Pie charts as they are notoriously bad for comparing tight data margins.",
    designDecisions: "Decided to implement a 'Summary First, Details on Demand' UX pattern. The charts default to high-level trends but offer interactive hover-states to reveal exact data points.",

    // UI Design
    uiDesign: "Minimalist dark mode interface utilizing deep backgrounds to make the brightly colored data lines pop. Leveraged a tight palette of purple, pink, and cyan gradients for data distinction.",
    visualHierarchy: "Scale and color intensity dictate importance. The topmost KPIs are large and bold. Secondary charts use softer lines to establish a clear reading order.",
    accessibility: "Ensured data visualizations did not rely on color alone; utilized patterns and distinct tooltips for color-blind accessibility.",

    // Navigation & Interaction Design
    navigationStructure: "Top-level tab navigation for switching between major divisions (Sales, Marketing, Churn), with localized, sticky filter bars for manipulating the specific view.",
    userMovement: "Charts animate in smoothly upon load. Drilling down triggers a modal or a slide-over panel rather than navigating away, keeping the user grounded.",
    interactionPatterns: "Interactive scrubbing on line charts. Selecting a specific date range on one chart dynamically updates all other widgets on the screen to reflect that context.",

    // Tools Used
    toolsUsed: ["Figma (UI Design)", "Power BI (Technical constraints research)"],

    // Outcome & Impact
    finalOutcome: "A high-end, visually striking, and technically viable BI dashboard design that makes identifying business trends effortless.",
    metrics: "Reduced the time needed to compile a weekly sales summary from 2 hours to exactly zero, as the dashboard provided the exact needed views natively.",
    learnings: "Using a consistent and restricted secondary color palette for data visualization is the only way to prevent a dashboard from looking chaotic."
  },
  "medical-appointment-booking": {
    id: "medical-appointment-booking",
    title: "Redesigning Hospital Appointment Booking",
    shortDesc: "Simplifying how patients find doctors and book appointments with less waiting time for stress-free access to healthcare.",
    category: "Healthcare UI/UX",
    headerImage: "/projects/medical-booking-web.jpg", // Using web dashboard image as hero
    
    // Overview
    problem: "Patients face long waiting times, confusing booking systems, and a complete lack of clarity regarding doctor availability in traditional hospital ecosystems.",
    targetUsers: "Working professionals needing quick scheduling, elderly users who require extremely accessible interfaces, and first-time hospital visitors seeking easy guidance.",
    
    // Research & Insights
    research: "Analyzed existing patient portals and conducted interviews with frequent healthcare users to determine the exact friction points in booking.",
    painPoints: [
      "Overwhelming amount of text and confusing calendar UI components.",
      "No clear indication if a doctor is actually available or just listed.",
      "Anxious users get frustrated when confirmation screens are ambiguous."
    ],
    keyFindings: [
      "Users need to see top doctors directly filtered by specialty without digging.",
      "Clear, upfront visual indication of available time slots dramatically increases booking completion rates.",
      "Dark mode interfaces are strongly preferred for late-night symptom checking and booking."
    ],
    personas: [
      { title: "Alex (30)", desc: "Working professional who needs to instantly see available evening slots without calling the reception." },
      { title: "Martha (65)", desc: "Elderly user requiring high contrast, large text, and straightforward 'Next Step' functionality." }
    ],

    // UX Design Flow
    userJourney: "Focused on an ultra-linear path: Homepage Search -> Doctor Profile -> Available Slot Selection -> Instant Confirmation.",
    taskFlows: "Search (by symptom or specialty) -> View Top Doctors -> Select 'Dr. Antonia Romero' -> Review Availability -> Book 10:00 AM -> Confirmation.",
    informationArchitecture: "A bottom-navigation anchored mobile architecure prioritizing 'Home', 'Appointments', and 'Profile'.",

    // Wireframing & Ideation
    wireframes: "Initial wireframes tested different calendar selection models (infinite scrolling vs. isolated weekly views). Decided on a focused weekly-view with tap-to-select time chips.",
    designDecisions: "Decided to prominently display reviews and ratings alongside the doctor's name on the profile screen to instantly build user trust.",

    // UI Design
    uiDesign: "Created a dual-theme system. A bright, clinical light mode for daytime administrative use, and a sleek, comforting dark mode featuring premium glow effects for mobile patient usage.",
    visualHierarchy: "Doctor avatars and status indicators (Online/Available) draw the eye first, followed immediately by bold, actionable booking buttons.",
    accessibility: "Strict adherence to high contrast ratios and large tap targets for the elderly demographic.",

    // Navigation & Interaction Design
    navigationStructure: "Simplified persistent bottom navigation allowing users to jump directly to their active appointments regardless of their current screen.",
    userMovement: "Smooth slide transitions moving hierarchically from generic specialty lists down to specific profile booking screens.",
    interactionPatterns: "Clear visual feedback states for selected time chips and instantly recognizable confirmation dialogs upon booking success.",

    // Tools Used
    toolsUsed: ["Figma (UI Design)", "FigJam (Flows & Brainstorming)"],

    // Outcome & Impact
    finalOutcome: "A highly intuitive mobile appointment system that removes the anxiety and confusion from healthcare scheduling.",
    metrics: "Expected to significantly reduce call-center volume by providing users a trustworthy self-service booking portal.",
    learnings: "Trust is the most valuable currency in healthcare design. Clear verbiage and transparent availability metrics are far more important than complex features."
  },
  "ai-short-film": {
    id: "ai-short-film",
    title: "AI Short Film",
    shortDesc: "A slow-paced, suspense-driven cinematic sequence focusing on strong lighting, mood, and tension using generative AI.",
    category: "Cinematic Sequence",
    headerImage: "/projects/ai_short_film.png",
    headerVideo: "/projects/ai_short_film_video.mp4",
    
    problem: "Creating a slow-paced, suspense-driven cinematic sequence using AI is difficult due to: Inconsistent atmosphere across shots, lack of emotional pacing in generated clips, and difficulty maintaining tension over time.",
    targetUsers: "Indie filmmakers exploring AI storytelling, cinematic content creators (YouTube / Reels), and AI video editors seeking high-quality mood-driven sequences.",

    research: "Focused on generating a scene-by-scene narrative flow rather than random visuals. Used: structured voice-over timing, frame-controlled generation, and manual pacing in editing.",
    painPoints: [
      "AI clips naturally feel too fast and unnatural.",
      "Lack of cinematic silence and pauses.",
      "Difficulty syncing visual tension with audio."
    ],
    keyFindings: [
      "Slow pacing + pauses create stronger immersion than visuals alone.",
      "Voice-over timing acts as the backbone of storytelling.",
      "Sound design (bass, silence, echoes) is more impactful than heavy music."
    ],
    personas: [
      { title: "The Visual Storyteller", desc: "Wants to create emotion-driven cinematic reels with minimal dialogue." },
      { title: "The AI Filmmaker", desc: "Focuses on combining AI visuals + human-directed pacing for storytelling." }
    ],

    userJourney: "Concept → Voice-over writing → Scene breakdown → Visual generation → Editing → Sound design → Final cinematic output",
    taskFlows: "Script Writing → Timing (seconds-based) → Shot Mapping → AI Visual Generation → Timeline Editing → Music & SFX Sync",
    informationArchitecture: "Linear cinematic structure: Mystery build-up, Exploration, Tension escalation, Reveal, Final impact.",

    wireframes: "Instead of UI wireframes, scene composition planning was used: Dark jungle tones, Volumetric light beams, Torch-based lighting for realism.",
    designDecisions: "Chose slow pacing (1.26 min) to enhance suspense. Used intentional pauses (“…”) to control breathing space. Minimal dialogue to let visuals + sound carry emotion.",

    uiDesign: "Strong use of shadows and contrast. Controlled framing to keep subject centered. Gradual reveal of environment instead of instant exposure.",
    visualHierarchy: "Light = focus, Darkness = mystery, Motion = tension. Foreground subject highlighted using torchlight, while background remains partially hidden.",
    accessibility: "Clear voice-over ensures narrative clarity. Slow pacing helps better understanding. Can be paired with subtitles for wider accessibility.",

    navigationStructure: "The story unfolds through time-based progression, not interaction: Slow scenes → curiosity, Mid pacing → tension, Final moments → impact.",
    userMovement: "Smooth fades instead of hard cuts. Slow camera movement to avoid AI jitter. Controlled zoom for cinematic feel.",
    interactionPatterns: "The engagement is emotional, not physical: Viewer curiosity → tension → suspense → realization.",

    toolsUsed: ["Higgsfield AI & Seedance", "SDXL / Midjourney Concept Design", "ComfyUI Pipelines", "DaVinci Resolve / Premiere Pro"],

    finalOutcome: "Achieved a cinematic, trailer-like experience with strong emotional engagement despite minimal dialogue, maintaining a consistent tone across all scenes.",
    metrics: "Created a high-quality short film using minimal resources. Demonstrated that AI + direction > AI alone. Reduced production complexity while maintaining cinematic feel.",
    learnings: "Pacing is more important than visuals in storytelling. Silence is a powerful cinematic tool. AI needs human timing and control to feel real."
  },
  "cartoon-series": {
    id: "cartoon-series",
    title: "Cartoon Series",
    shortDesc: "Vibrant character and environment creation tailored for animated storytelling and children's content.",
    category: "Animated Visual Showcase",
    headerImage: "/projects/ai_demo_reel.png",
    headerVideo: "/projects/cartoon_series.mp4",
    
    problem: "Traditional animation for children's series is highly labor-intensive. Attempting to use AI often results in inconsistent, unappealing characters that lack expressive warmth.",
    targetUsers: "Children aged 4-10, parents seeking quality content, and animation studios needing rapid visual development.",

    research: "Analyzed popular children's media to identify exactly what visual traits create empathetic, appealing characters.",
    painPoints: [
      "AI models easily steer towards hyper-realism over soft cartoon styling.",
      "Maintaining 'cuteness' proportions across expressive emotional poses.",
      "Scenes outputting as too gritty or chaotic for smooth viewing."
    ],
    keyFindings: [
      "Simplified shapes with high-saturation, low-contrast palettes are crucial.",
      "Targeted style-transfer immediately solves aesthetic confusion in generations.",
      "Lighting must remain cheerful, warm, and consistent."
    ],
    personas: [
      { title: "The Young Viewer", desc: "Reacts purely to color, movement, and expressive character faces." },
      { title: "The Animator", desc: "Values clean, recognizable, and reproducible character assets." }
    ],

    userJourney: "Character sketching -> AI Style Transfer -> Pose Sheet Generation -> Environment Generation -> Final Compositing.",
    taskFlows: "Model Fine-Tuning -> Base Character Generation -> Iterative Emotional Variations -> Scene Integration.",
    informationArchitecture: "A structured asset library categorizing generated props, character turnarounds, and background plates to ensure the series maintain stylistic unity.",

    wireframes: "Concept sketches focused purely on silhouettes. We ensured every main character could be identified securely by their shadow.",
    designDecisions: "Heavily restricted the prompt vocabulary to phrases like 'flat shading' and 'soft vinyl aesthetic' to force the AI into an approachable boundary.",

    uiDesign: "Applied a soft, inviting color palette of warm yellows, sky blues, and gentle pinks to stimulate joy.",
    visualHierarchy: "Characters are rendered with slightly thicker outlines to distinctly pop out from the softer, watercolor-style backgrounds.",
    accessibility: "High visual clarity with minimal busy textures, ensuring that the visual narrative is easily understandable.",

    navigationStructure: "The narrative flow of the animation acts as the user guide, using clear visual cues and pointing gestures.",
    userMovement: "Virtual camera work is intentionally static or employs very slow, predictable pans.",
    interactionPatterns: "Characters frequently using widened eyes and direct camera framing to create an engaging feedback loop with the audience.",

    toolsUsed: ["Midjourney Concept Design", "Flora AI (Node-Based)", "Seedance", "SDXL (Custom LoRAs & ComfyUI)"],

    finalOutcome: "A robust, scalable pipeline generating extremely appealing and emotionally resonant cartoon content.",
    metrics: "Produced a volume of animated assets that would traditionally require a large studio layout department.",
    learnings: "Constraining the AI is more important than unleashing it. Precise boundaries yield the friendliest results."
  }
};

export default async function CaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const caseStudy = caseStudiesData[id];

  if (!caseStudy) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#110720] text-white overflow-x-hidden font-sans">
      <Header />
      
      <main className="pt-24 pb-20">
        <article className="container mx-auto px-6 max-w-5xl">
          
          {/* Header Section */}
          <div className="mb-10 text-center mt-8">
            <p className="text-purple-400 font-semibold tracking-widest mb-3 uppercase text-sm">{caseStudy.category}</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">{caseStudy.title}</h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">{caseStudy.shortDesc}</p>
          </div>

          {/* Hero Image / Video */}
          <div className="relative w-full aspect-[16/9] lg:aspect-[21/9] rounded-3xl overflow-hidden mb-20 shadow-[0_0_40px_rgba(168,85,247,0.15)] border border-white/10 group">
            {caseStudy.headerVideo ? (
              <>
                <a
                  href={resolveCaseDrive(caseStudy.headerVideo) || caseStudy.headerVideo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 w-full h-full bg-transparent"
                  aria-label="Open case study video in new tab"
                />
                <Image 
                  src={caseStudy.headerImage}
                  alt={caseStudy.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                  priority
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-lg">
                    <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3v18l15-9L5 3z"></path></svg>
                  </div>
                </div>
              </>
            ) : (
              <Image 
                src={caseStudy.headerImage}
                alt={caseStudy.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                priority
              />
            )}
          </div>

          {/* Content Wrapper */}
          <div className="max-w-4xl mx-auto space-y-24 text-lg text-white/80 leading-relaxed">
            
            {/* 1. Overview */}
            <section className="grid md:grid-cols-[1fr_2fr] gap-8 border-b border-white/10 pb-16">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Overview</h2>
                <div className="h-1 w-12 bg-purple-500 rounded mt-4"></div>
              </div>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">The Problem</h3>
                  <p>{caseStudy.problem}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Target Users</h3>
                  <p>{caseStudy.targetUsers}</p>
                </div>
              </div>
            </section>

            {/* 2. Research & Insights */}
            <section className="grid md:grid-cols-[1fr_2fr] gap-8 border-b border-white/10 pb-16">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Research & Insights</h2>
                <div className="h-1 w-12 bg-blue-500 rounded mt-4"></div>
              </div>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Methodology</h3>
                  <p>{caseStudy.research}</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                    <h4 className="text-lg font-medium text-white mb-3">Key Pain Points</h4>
                    <ul className="list-disc pl-5 space-y-2 text-base">
                      {caseStudy.painPoints.map((point, idx) => (
                        <li key={idx} className="text-white/70">{point}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                    <h4 className="text-lg font-medium text-white mb-3">Key Findings</h4>
                    <ul className="list-disc pl-5 space-y-2 text-base">
                      {caseStudy.keyFindings.map((finding, idx) => (
                        <li key={idx} className="text-white/70">{finding}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-purple-300 mb-4">User Personas</h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {caseStudy.personas.map((persona, idx) => (
                      <div key={idx} className="border-l-2 border-purple-500 pl-4 py-1">
                        <h4 className="font-semibold text-white mb-1">{persona.title}</h4>
                        <p className="text-sm">{persona.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 3. UX Design Flow */}
            <section className="grid md:grid-cols-[1fr_2fr] gap-8 border-b border-white/10 pb-16">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">UX Design Flow</h2>
                <div className="h-1 w-12 bg-teal-500 rounded mt-4"></div>
              </div>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">User Journey Mapping</h3>
                  <p>{caseStudy.userJourney}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Task Flows</h3>
                  <p>{caseStudy.taskFlows}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Information Architecture</h3>
                  <p>{caseStudy.informationArchitecture}</p>
                </div>
              </div>
            </section>

            {/* 4. Wireframing & Ideation & 5. UI Design */}
            <section className="grid md:grid-cols-[1fr_2fr] gap-8 border-b border-white/10 pb-16">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Design Execution</h2>
                <div className="h-1 w-12 bg-pink-500 rounded mt-4"></div>
              </div>
               <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Wireframing & Ideation</h3>
                  <p className="mb-3">{caseStudy.wireframes}</p>
                  <p className="p-4 bg-purple-900/20 border border-purple-500/20 rounded-xl mb-6"><strong>Design Decision:</strong> {caseStudy.designDecisions}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Final UI Design</h3>
                  <p className="mb-3">{caseStudy.uiDesign}</p>
                  <div className="grid sm:grid-cols-2 gap-6 mt-4 mb-8">
                     <div className="bg-white/5 p-5 rounded-xl">
                        <h4 className="font-semibold text-white mb-2">Visual Hierarchy</h4>
                        <p className="text-sm">{caseStudy.visualHierarchy}</p>
                     </div>
                     <div className="bg-white/5 p-5 rounded-xl">
                        <h4 className="font-semibold text-white mb-2">Accessibility</h4>
                        <p className="text-sm">{caseStudy.accessibility}</p>
                     </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 6. Navigation & Interaction */}
            <section className="grid md:grid-cols-[1fr_2fr] gap-8 border-b border-white/10 pb-16">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Interaction UX</h2>
                <div className="h-1 w-12 bg-orange-500 rounded mt-4"></div>
              </div>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-purple-300 mb-2">Navigation Structure</h3>
                  <p>{caseStudy.navigationStructure}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-purple-300 mb-2">Screen Transitions</h3>
                  <p>{caseStudy.userMovement}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-purple-300 mb-2">Interaction Patterns</h3>
                  <p>{caseStudy.interactionPatterns}</p>
                </div>
              </div>
            </section>

            {/* 7. Tools, 8. Outcome & Impact */}
            <section className="grid md:grid-cols-[1fr_2fr] gap-8 pb-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">The Outcome</h2>
                <div className="h-1 w-12 bg-green-500 rounded mt-4"></div>
              </div>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Results & Metrics</h3>
                  <p className="mb-3">{caseStudy.finalOutcome}</p>
                  <p className="p-4 bg-green-900/20 border border-green-500/20 rounded-xl text-green-100/90 shadow-sm"><strong>Impact:</strong> {caseStudy.metrics}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Key Learnings</h3>
                  <p>{caseStudy.learnings}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Tools Used</h3>
                  <div className="flex flex-wrap gap-3">
                    {caseStudy.toolsUsed.map((tool, idx) => (
                      <span key={idx} className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium text-white/90 border border-white/10">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

          </div>

          {/* Back Action */}
          <div className="mt-20 pt-10 border-t border-white/10 flex justify-center">
            <Link 
              href="/#case-studies"
              className="inline-flex items-center justify-center px-10 py-4 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)]"
            >
              ← View More Projects
            </Link>
          </div>

        </article>
      </main>

      <Footer />
    </div>
  );
}
