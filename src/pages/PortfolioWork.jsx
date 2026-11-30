import './portfolio-work.css';
import { Fragment } from 'react';
import PortfolioSearch from './PortfolioSearch';

const groups = {
  "Windows livestream software": [
    [
      "La Ruleta Embrujada",
      "Released privately",
      "An installable Windows app for stream hosts to approve viewer requests, manage credits and present a controlled spin on a separate broadcast screen.",
      "Hosts need to handle gifts, taps and entry requests while running a broadcast. I specified a private dashboard, human approval, three independent wheels and a small Windows control that stays available alongside the broadcast.",
      "Node.js, Express, React and TypeScript run the controls. SQLite keeps the queue and credit ledger. WebSockets keep the host and audience views synchronized. A native WinForms panel supports the host.",
      "I defined the operating rules and verification targets and directed AI-assisted coding and troubleshooting. The event and credit logic is deterministic. Forty-six automated checks passed, with recorded installer, browser, persistence and native-control verification. Live chat on the intended setup remains unverified.",
      "wheel"
    ]
  ],
  "AI-powered applications": [
    [
      "Operator English",
      "Released privately",
      "An offline Windows speaking tutor that gives Spanish-speaking beginners feedback on individual English words.",
      "A learner needed Spanish instructions and private microphone processing. When recognition missed a word, an exercise could require the whole sentence again. I specified correction of the missed word and verified it in the installed app.",
      "Vosk recognizes speech on the device. Kokoro and Piper provide teacher audio. PySide6, sounddevice, WASAPI and SQLite support the Windows interface, capture and local progress.",
      "I set privacy and learner constraints, directed implementation with coding agents, tested speech behavior and approved the release. It has 24 guided sessions and 436 prompts. The final archived report lists 4,319 passing tests. Learner proficiency remains unverified.",
      "english"
    ]
  ],
  "Small-business digital infrastructure": [
    [
      "Outright Landscape",
      "Live website · workflow in source",
      "A landscape contractor's website for service discovery, estimate requests and organized follow-up.",
      "Owners in the field need a way to see incoming inquiries and assign the next action. The implementation combines local landing pages and intake with an owner view, email attempts and retries, and appointment handling.",
      "React, Base44, GitHub and Google Search Console. Traditional search and clearer service information support discovery. AI coding assistance helped deliver the workflows.",
      "I directed website and lead workflow improvements and reviewed the intake, owner triage and delivery retry behavior. Source and smoke checks are recorded on GitHub. Google Search recorded 442 clicks and 64,575 impressions through November 28, 2026. Private workflow adoption and attributable conversions remain unverified.",
      "outright"
    ],
    [
      "Dental Core Instruments / Coretix",
      "Live catalog · checkout checks",
      "My dental-supply business uses an online catalog, cart and order workflow built around reliable product identifiers.",
      "Different prices and product variants can break checkout or fulfillment. I directed catalog, price, checkout and order recovery work and decided what to release.",
      "React, Base44 and Stripe. Checkout and related events use explicit product identifiers, price checks and recovery behavior. AI coding agents helped implement and test changes.",
      "The public catalog is reachable. Offline and Stripe test-mode checks establish specific engineering behavior. Google recorded 334 generative Search impressions from May 18 to November 28, 2026. Live paid fulfillment results remain unverified.",
      "coretix"
    ],
    [
      "Blaze Dental",
      "Live website",
      "A mobile-friendly dental-practice website with service, contact and professional training pages.",
      "The practice needed a clear public presentation of services and education. I worked on responsive structure and media in the separate practice repository.",
      "React and Base44. AI-assisted implementation supported the web work.",
      "I contributed to the responsive presentation and media work. The public site and Google Search Console property are verified.",
      "blaze"
    ],
    [
      "Residential cleaning inquiry system",
      "Working test",
      "A service website where quote requests reach a private inbox.",
      "The operator needed a single place for requests and an easy way for customers to follow up via WhatsApp.",
      "A web intake, backend inquiry storage and a private dashboard. AI development tools assisted implementation.",
      "A recorded test inquiry reached the management inbox. Adoption and public deployment details remain unverified."
    ]
  ],
  "Creator technology": [
    [
      "Operator Live",
      "Local storefront prototype",
      "A product preview where creators can try interactive broadcast tools with simulated events.",
      "Creators need to see how a tool behaves before adding it to a broadcast. The local preview provides filtering and desktop/mobile product demonstrations.",
      "The storefront embeds the same overlay components with isolated demonstration state. A management app, licensing and subscriptions are planned.",
      "I specified product direction and verification. The local preview was tested in desktop and phone layouts with sample inputs.",
      "operator-live"
    ],
    [
      "Xylothia",
      "Hosted test scene",
      "A fantasy scene that converts livestream gifts into motion, effects and visual acknowledgments.",
      "Large objects could stick at the jar entrance. The renderer now queues large arrivals, manages re-entry and recovers prior state after a reload.",
      "Canvas, JavaScript, browser storage and an optional supported event bridge. AI coding tools assisted the fixes.",
      "I directed the queue and reload recovery fixes and checked the hosted preview. Seventy-five archived scene checks passed. Recipient streaming acceptance remains open.",
      "xylothia"
    ],
    [
      "Top Taps",
      "Working overlay",
      "A transparent leaderboard that tracks taps, pace and streaks and highlights audience leaders.",
      "Creators need to recognize participants without counting interactions manually.",
      "A JavaScript event model, transparent browser presentation and demo controls.",
      "I directed the leaderboard and visual feedback and reviewed synthetic checks. Ten model and effects checks passed.",
      "top-taps"
    ],
    [
      "Tap Tap",
      "Working local overlay",
      "A timed on-stream nudge that reminds viewers to tap without interrupting the host.",
      "Hosts need to prompt interaction while staying focused on the show.",
      "A transparent browser overlay supports timing, placement, sizing and a manual trigger.",
      "I directed the reminder behavior and host controls. The local prototype was exercised with manual triggers.",
      "tap-tap"
    ],
    [
      "Quiéreme",
      "Working overlay preview",
      "A recurring animated heart and arrow that draw attention to a channel’s follow or support control.",
      "Creators needed a short visual cue they could position over their own scene.",
      "A transparent animation repeats on a timer and supports preview controls.",
      "I directed the motion, visibility and timing requirements and reviewed the working preview.",
      "quiereme"
    ],
    [
      "Blender character development",
      "Local 3D production study",
      "A custom Mimic chest and heart character with modeled materials, rigging and animation.",
      "The creator effects needed original characters and a way to revise materials while preserving the motion.",
      "Versioned Blender files preserve the Mimic and heart models, the rig, animation actions and lighting alternatives.",
      "I directed the look development and reviewed preservation checks covering 113 objects, 13 actions and 897 sampled motion values.",
      "blender"
    ],
    [
      "Fireworks",
      "Working standalone preview",
      "A browser effect that celebrates gifts with different fireworks and a host-triggered finale.",
      "Creators needed a visible reward that would leave the scene clear between events.",
      "Transparent rendering maps gift tiers to effects and provides a manual finale.",
      "I directed effect tiers and the host override. Standalone sample inputs were exercised.",
      "fireworks"
    ],
    [
      "Battle Strength",
      "Simulated overlay",
      "A competitive livestream display that visualizes contributions during a battle.",
      "The creator needed a legible way to show contribution momentum on screen.",
      "Browser overlay logic maps sample contribution events to a strength display.",
      "I defined the display behavior and reviewed simulation. Live opponent scores remain unverified.",
      "battle-strength"
    ],
    [
      "Gift Cinematics",
      "Working standalone preview",
      "A cinematic reaction layer that stays transparent until a supported gift triggers a sequence.",
      "The host needed a prominent reward without permanently covering the broadcast.",
      "A browser overlay separates idle state, gift triggers and playback.",
      "I directed the trigger and idle rules and reviewed standalone reaction behavior.",
      "gift-cinematics"
    ],
    [
      "Rose Curtain",
      "Working local preview",
      "A transparent curtain of roses that reacts to gifts and identifies the sender.",
      "A large gift combo needed visible credit and effects that stay within a manageable rendering budget.",
      "Event handling maps gift values to floral variants with a density cap and sender credit.",
      "I directed the floral presentation and the visual cap. Local sample events exercised the effect.",
      "rose-curtain"
    ],
    [
      "Moonstone Cascade",
      "Working local variant",
      "A fantasy gift reaction that turns the floral effect into a cascade of illustrated stones.",
      "Creators wanted a different theme while keeping the same host and event behavior.",
      "The rose combo logic was reused with stone visuals, bounded effects and sender display.",
      "I directed the retheme, sizing controls and presentation checks in the local variant.",
      "moonstone-cascade"
    ],
    [
      "Mimic Curtain",
      "Working local variant",
      "A treasure-themed gift overlay that drops animated chests and uses a spell-scroll finale for a larger event.",
      "The same gift workflow needed a second theme with a distinct higher-tier response.",
      "Browser rendering reuses the curtain event model and maps a higher gift tier to a separate effect.",
      "I directed the theme and checked a synthetic higher-tier event in preview.",
      "mimic-curtain"
    ],
    [
      "Batallas",
      "Hosted test overlay",
      "An integrated competition scene that combines a battle presentation, animated prompts and gift alerts.",
      "A host needed several live presentation functions in one overlay.",
      "The hosted browser overlay combines competition presentation and alerts with sample event controls.",
      "I directed the integration and reviewed a published test checkpoint with synthetic inputs. Recipient streaming acceptance remains open.",
      "batallas"
    ]
  ],
  "Business automation and acquisition": [
    [
      "G8 Solar",
      "Live website · research evidence",
      "An estimate site with service-area content and a savings calculator for prospective solar customers.",
      "The business needed to explain its service and gather quote requests across relevant California markets. Research informed local pages and a plan for measuring calls and forms.",
      "React, Base44, keyword forecasting and Search Console. AI-assisted research and coding supported the implementation.",
      "I contributed to search research, local page planning and review. The site is public. November 1–28, 2026 recorded five organic clicks and 801 impressions. Paid acquisition results were unavailable.",
      "g8"
    ]
  ],
  "Knowledge and operating infrastructure": [
    [
      "VCORE-HQ",
      "Internal operating workspace",
      "A linked workspace that records requirements, implementation decisions, tests and release approvals.",
      "Separate projects and coding agents need a reliable place to find the latest decision and supporting evidence.",
      "Obsidian navigates canonical documentation. Git and GitHub track releases and source. Shared records support handoffs among ChatGPT, Codex and Cursor. Retrieval experiments are exploratory.",
      "I organize decisions and review gates. Eight Obsidian notes and 50 local link occurrences verified. Roles and handoffs are documented.",
      "method"
    ]
  ],
  "Historical prototypes and research": [
    [
      "Streamer Analytics",
      "Historical prototype",
      "A dashboard for exploring creator performance with sample data and Twitch integration code.",
      "Creators need a consolidated view of performance signals.",
      "React dashboard, provider adapters, Twitch Helix hook and local proxy configuration.",
      "Historical GitHub source verifies implementation. Production usage is unverified."
    ],
    [
      "Inventory Dashboard",
      "Historical prototype",
      "A searchable inventory interface with key indicators and accessibility work.",
      "An operator needed a faster way to find and understand inventory records.",
      "React search, filters and a sample data presentation.",
      "Historical GitHub source verifies interaction and data presentation."
    ],
    [
      "Admissions / Census Board",
      "Historical mock-data demo",
      "A practice interface for visualizing admissions, administrative status and case stages.",
      "Teams need to see where a case is in a workflow and what needs attention.",
      "React components provide a pipeline, case drawer and analytics views with sample records.",
      "Historical source exists. The demo used fictional records."
    ],
    [
      "operator.ink Firebase Pilot",
      "Historical prototype",
      "A sign-in and Kanban-style board for organizing operational tasks.",
      "Teams need shared task status and controlled access.",
      "React, Firebase authentication and Firestore access rules.",
      "The private repository records the implementation."
    ],
    [
      "Zen Glass",
      "Local prototype",
      "An interactive terrarium simulator with terrain editing, sound and automatic saving.",
      "A prototype exploring how users build and maintain a small digital environment.",
      "Responsive browser interaction, climate behavior and Web Audio.",
      "Local source and build establish the demo."
    ],
    [
      "Mouse and Keyboard DJ",
      "Historical source",
      "A browser audio interaction prototype with input, analysis and audio-processing code.",
      "The prototype explores creative audio interactions from desktop input.",
      "Browser audio modules and worker-based processing.",
      "Source-level evidence. Live performance and adoption remain unverified."
    ]
  ]
};
const englishSteps = ['Speak a practice phrase', 'Review the flagged word', 'Repeat just that word'];
const ruletaStill = 'https://media.base44.com/images/public/69a891df439583825e4f7f0e/548f5b8c4e5df879c8b5b47a637be488_ruleta-audience.jpg';
const creatorStills = {
  'operator-live': ['https://media.base44.com/images/public/69a891df439583825e4f7f0e/ebaa9a912ce9e842ad45bfcc0163c79e_operator-live.jpg', 'Original Operator Live catalog with a gift jar, tap leaderboard and gift notification'],
  'top-taps': ['https://media.base44.com/images/public/69a891df439583825e4f7f0e/8d1c583b26f38f3f30c29ea095d5c30b_top-taps.jpg', 'Original Top Taps interface with a one-tap lead visible on the scoreboard'],
};
const liveSites = {
  outright: 'https://outrightlandscape.com/',
  coretix: 'https://dentalcoreinstruments.com/',
  blaze: 'https://blazedental.com/',
  g8: 'https://g8solarenergy.com/',
};
const demoIds = new Set(['wheel', 'english', 'outright', 'method', ...groups['Creator technology'].map(project => project[6])]);

function Project({ project, featured = false }) {
  const [name, status, description, problem, implementation, evidence, demo] = project;
  const creatorStill = creatorStills[demo];
  return (
    <article className={`ow-project${featured ? ' ow-project--featured' : ''}`}>
      {creatorStill && <img className="ow-project__creator-still" src={creatorStill[0]} alt={creatorStill[1]} width="1100" height="660" loading="lazy" />}
      {demo === 'wheel' && (
        <figure className="ow-project__capture">
          <img src={ruletaStill} alt="La Ruleta Embrujada broadcast view with the free, 1K gift and 10K taps wheels" width="1280" height="720" />
          <figcaption>Captured from the app’s broadcast view</figcaption>
        </figure>
      )}
      {demo === 'english' && (
        <div className="ow-workflow">
          <p>How it works</p>
          <ol>{englishSteps.map(step => <li key={step}>{step}</li>)}</ol>
        </div>
      )}
      <div className="ow-project__content">
        <p className="ow-status">{status}</p>
        <h3>{name}</h3>
        <p className="ow-project__summary">{description}</p>
        <details>
          <summary>Case details</summary>
          <dl>
            <dt>Problem and decisions</dt><dd>{problem}</dd>
            <dt>How it works</dt><dd>{implementation}</dd>
            <dt>My role and verified evidence</dt><dd>{evidence}</dd>
          </dl>
        </details>
        <div className="ow-actions">
          {demoIds.has(demo) && <a href={`/openworks/demos.html#${demo}`}>{demo === 'wheel' ? 'Watch La Ruleta Embrujada in the app' : name + ' demo'}</a>}
          {liveSites[demo] && <a href={liveSites[demo]} aria-label={'Visit the ' + name + ' website'}>Visit the website</a>}
        </div>
      </div>
    </article>
  );
}

export default function PortfolioWork() {
  const sections = Object.entries(groups);
  const anchor = title => title.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-');
  return (
    <div className="ow-work">
      <header className="ow-hero">
        <div className="operator-container">
          <h1>Selected work</h1>
          <p>I’m Francisco Alba. I build software and AI-assisted workflows for small businesses and independent creators. I work in English and Spanish across Greater Los Angeles and the Inland Empire.</p>
          <nav className="ow-index" aria-label="Work categories">
            <a href="#search-and-ai">Search and AI discovery</a>
            {sections.map(([title]) => <a key={title} href={`#${anchor(title)}`}>{title}</a>)}
          </nav>
        </div>
      </header>
      <div className="operator-container ow-collection">
        {sections.map(([title, projects], index) => (
          <Fragment key={title}>
            {index === 3 && <PortfolioSearch />}
            <section className="ow-group" aria-labelledby={anchor(title)}>
              <h2 id={anchor(title)}>{title}</h2>
              {title === 'Creator technology' && (
                <p className="ow-group__media-link"><a href="/openworks/demos.html#creator">See the original TikTok LIVE overlays in action</a></p>
              )}
              <div className="ow-projects">
                {projects.map(project => <Project key={project[0]} project={project} featured={index < 2} />)}
              </div>
            </section>
          </Fragment>
        ))}
        <section className="ow-group ow-workshop">
          <h2>Build and test a workflow with AI</h2>
          <p>Use the original La Ruleta app to write and check an AI-assisted workflow. Then apply the same method to a real estimate intake. Available in English and Spanish.</p>
          <a href="/openworks/workshop.html">Open the hands-on workshop</a>
        </section>
      </div>
    </div>
  );
}
