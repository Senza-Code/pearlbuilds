import './index.css'

// ─── Types ───────────────────────────────────────────────────────────────────

interface TimelineStep {
  phase: string
  title: string
  description: string
  icon: string
  image: string
}

interface DesignDecision {
  title: string
  rationale: string
  icon: string
}

interface TechItem {
  name: string
  role: string
  icon: string
}

// ─── Data ────────────────────────────────────────────────────────────────────

const timelineSteps: TimelineStep[] = [
  {
    phase: '01',
    title: 'Contextual Inquiry',
    description:
      'Observed students in Butler Library and Lerner Hall, shadowing study sessions and conducting 12 semi-structured interviews to understand real coordination pain points.',
    icon: '🔍',
    image: '/images/Contextual_Inquiry.png',
  },
  {
    phase: '02',
    title: 'Affinity Diagrams',
    description:
      'Synthesized 200+ sticky notes into thematic clusters: Trust & Safety, Course Compatibility, Schedule Matching, and Communication Friction.',
    icon: '🗂️',
    image: '/images/AffinityDiagram.png',
  },
  {
    phase: '03',
    title: 'Journey Map',
    description:
      'Mapped the end-to-end student experience from noticing a study need to confirming a session, surfacing emotional highs and lows that informed where trust signals needed to appear.',
    icon: '🗺️',
    image: '/images/JourneyMap.png',
  },
  {
    phase: '04',
    title: 'Storyboards',
    description:
      'Illustrated three key user journeys — finding a partner before an exam, forming a recurring study group, and rejecting an unsafe match — to align the team on edge cases.',
    icon: '🎨',
    image: '/images/Storyboard.png',
  },
  {
    phase: '05',
    title: 'Balsamiq Wireframes',
    description:
      'Low-fidelity wireframes explored onboarding, profile creation, and match-browsing flows. Tested with 8 students; iterated on match card hierarchy and filter placement.',
    icon: '📐',
    image: '/images/Wireframes.png',
  },
  {
    phase: '06',
    title: 'Figma Prototype',
    description:
      'High-fidelity interactive prototype with Columbia branding. Usability tests revealed that schedule overlap needed to surface before name or photo in the match card.',
    icon: '✏️',
    image: '/images/LionLink_High_Fidelity_Prototype.png',
  },
  {
    phase: '07',
    title: 'React + Firebase Deployment',
    description:
      'Shipped with React 18, TypeScript, Vite, and Tailwind. Firebase Auth enforces @columbia.edu sign-ups; Firestore powers real-time match queries. Deployed on Firebase Hosting.',
    icon: '🚀',
    image: '/images/React_Firebase_Deployment.png',
  },
]

const designDecisions: DesignDecision[] = [
  {
    title: 'Columbia-only email domains',
    rationale:
      'Every interview surfaced safety as the top concern. Restricting sign-ups to @columbia.edu and @barnard.edu eliminates anonymous strangers and leverages Columbia\'s existing identity infrastructure — no custom verification system needed.',
    icon: '🔒',
  },
  {
    title: 'Firebase for auth & data',
    rationale:
      'Firebase Auth handles OAuth and email verification out of the box, giving us domain restriction with minimal backend code. Firestore\'s real-time listeners power live match updates without polling, keeping the frontend reactive by default.',
    icon: '🔥',
  },
  {
    title: 'Mobile-first layout',
    rationale:
      'Analytics showed 78% of Columbia students visit class tools on mobile between lectures. We designed all match cards and chat flows at 375px first, then scaled up — not the reverse — to avoid forcing desktop patterns onto small screens.',
    icon: '📱',
  },
]

const techStack: TechItem[] = [
  { name: 'React 18', role: 'UI layer with concurrent features', icon: '⚛️' },
  { name: 'TypeScript', role: 'Type-safe props, Firestore models', icon: '🔷' },
  { name: 'Vite', role: 'Sub-second HMR dev server', icon: '⚡' },
  { name: 'Tailwind CSS', role: 'Utility-first responsive styling', icon: '🎨' },
  { name: 'Firebase Auth', role: 'Domain-restricted authentication', icon: '🔑' },
  { name: 'Firestore', role: 'Real-time match queries', icon: '🗄️' },
]

// ─── Sub-components ───────────────────────────────────────────────────────────

function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#002147]/95 backdrop-blur-sm border-b border-[#B9A04F]/20">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <span className="text-[#B9A04F] font-semibold tracking-wide text-sm uppercase">
          LionLink — Case Study
        </span>
        <div className="hidden sm:flex gap-6 text-xs text-white/60 uppercase tracking-widest">
          <a href="#problem" className="hover:text-[#B9A04F] transition-colors">Problem</a>
          <a href="#process" className="hover:text-[#B9A04F] transition-colors">Process</a>
          <a href="#decisions" className="hover:text-[#B9A04F] transition-colors">Decisions</a>
          <a href="#stack" className="hover:text-[#B9A04F] transition-colors">Stack</a>
          <a href="#reflection" className="hover:text-[#B9A04F] transition-colors">Reflection</a>
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section className="min-h-screen bg-[#002147] flex flex-col items-center justify-center px-6 pt-14 relative overflow-hidden">
      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(#B9A04F 1px, transparent 1px), linear-gradient(90deg, #B9A04F 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Crown / lion motif placeholder */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl">
        <div className="w-16 h-16 rounded-2xl bg-[#B9A04F]/10 border border-[#B9A04F]/30 flex items-center justify-center text-3xl mb-8">
          🦁
        </div>

        <p className="text-[#B9A04F] text-xs uppercase tracking-[0.25em] mb-4 font-medium">
          UX + Engineering Case Study
        </p>

        <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold text-white tracking-tight leading-none mb-6">
          Lion<span className="text-[#B9A04F]">Link</span>
        </h1>

        <p className="text-white/70 text-lg sm:text-xl leading-relaxed max-w-xl mb-10">
          Finding Study Partners Through Trust and Shared Context
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="https://lionlink-c232a.web.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#B9A04F] hover:bg-[#D4BC72] text-[#002147] font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
          >
            <span>→</span> Live Site
          </a>
          <a
            href="#demo"
            className="inline-flex items-center gap-2 border border-[#B9A04F]/50 hover:border-[#B9A04F] text-[#B9A04F] hover:text-[#D4BC72] font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
          >
            <span>▶</span> Demo Video
          </a>
        </div>

        {/* Scroll cue */}
        <div className="mt-20 flex flex-col items-center gap-2 text-white/30 text-xs tracking-widest uppercase">
          <span>Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-[#B9A04F]/40 to-transparent" />
        </div>
      </div>
    </section>
  )
}

function ProblemStatement() {
  return (
    <section id="problem" className="bg-white py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionLabel label="Problem" />
        <h2 className="text-4xl sm:text-5xl font-bold text-[#002147] leading-tight mb-8 max-w-2xl">
          No trusted way to find study partners
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-5 text-gray-600 leading-relaxed">
            <p>
              Columbia students rely on word-of-mouth, GroupMe chaos, or awkward
              lecture hall cold-approaches to find study partners. Existing
              solutions — Facebook groups, Discord servers, random CampusGroups
              posts — offer no trust signal beyond "we both showed up to the same
              class."
            </p>
            <p>
              This creates a real safety gap, especially for students from
              underrepresented backgrounds who reported feeling hesitant to
              study with people they couldn't verify were actually enrolled.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { stat: '12', label: 'students interviewed in contextual inquiry' },
              { stat: '78%', label: 'reported using mobile between lectures' },
              { stat: '#1', label: 'concern raised: safety and trust' },
            ].map(({ stat, label }) => (
              <div
                key={stat}
                className="flex items-center gap-5 p-5 bg-[#002147]/4 rounded-xl border border-[#002147]/8"
              >
                <span className="text-4xl font-bold text-[#B9A04F] min-w-16 text-right">
                  {stat}
                </span>
                <span className="text-gray-700 text-sm">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ProcessTimeline() {
  return (
    <section id="process" className="bg-[#002147] py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionLabel label="Process" light />
        <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-16 max-w-xl">
          Seven phases from observation to deployment
        </h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 sm:left-10 top-0 bottom-0 w-px bg-[#B9A04F]/20 hidden sm:block" />

          <div className="space-y-8">
            {timelineSteps.map((step, i) => (
              <div key={step.phase} className="relative flex gap-6 sm:gap-10 group">
                {/* Step marker */}
                <div className="relative z-10 flex-shrink-0 w-16 sm:w-20 flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-full bg-[#002147] border-2 border-[#B9A04F]/40 group-hover:border-[#B9A04F] transition-colors flex items-center justify-center text-lg">
                    {step.icon}
                  </div>
                  <span className="text-[#B9A04F]/50 text-xs font-mono">{step.phase}</span>
                </div>

                {/* Content */}
                <div className="flex-1 pb-8">
                  <div
                    className="bg-white/5 hover:bg-white/8 border border-white/10 hover:border-[#B9A04F]/30 rounded-xl p-6 transition-all duration-200"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <h3 className="text-white font-semibold text-lg mb-2">{step.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-5">{step.description}</p>
                    <a
                      href={step.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-lg overflow-hidden border border-white/10 hover:border-[#B9A04F]/40 shadow-lg hover:shadow-xl transition-all duration-200 bg-white/5"
                    >
                      <img
                        src={step.image}
                        alt={`${step.title} artifact`}
                        className="w-full object-contain max-h-[400px]"
                      />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function KeyDesignDecisions() {
  return (
    <section id="decisions" className="bg-white py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionLabel label="Design Decisions" />
        <h2 className="text-4xl sm:text-5xl font-bold text-[#002147] leading-tight mb-4 max-w-xl">
          Why we built it this way
        </h2>
        <p className="text-gray-500 mb-16 max-w-xl">
          Three decisions that were debated, user-tested, and deliberately chosen over alternatives.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {designDecisions.map((d) => (
            <div
              key={d.title}
              className="group p-7 rounded-2xl border border-gray-100 hover:border-[#B9A04F]/40 hover:shadow-lg transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-[#002147]/6 flex items-center justify-center text-2xl mb-5 group-hover:bg-[#B9A04F]/10 transition-colors">
                {d.icon}
              </div>
              <h3 className="font-semibold text-[#002147] text-base mb-3">{d.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{d.rationale}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TechStack() {
  return (
    <section id="stack" className="bg-[#002147]/4 py-24 px-6 border-y border-[#002147]/8">
      <div className="max-w-5xl mx-auto">
        <SectionLabel label="Tech Stack" />
        <h2 className="text-4xl sm:text-5xl font-bold text-[#002147] leading-tight mb-16 max-w-xl">
          What powers LionLink
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="flex items-center gap-4 bg-white rounded-xl p-5 border border-gray-100 hover:border-[#B9A04F]/40 hover:shadow-md transition-all duration-200 group"
            >
              <span className="text-2xl">{tech.icon}</span>
              <div>
                <div className="font-semibold text-[#002147] text-sm group-hover:text-[#002147]">
                  {tech.name}
                </div>
                <div className="text-gray-400 text-xs mt-0.5">{tech.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


function VideoDemo() {
  return (
    <section id="demo" className="bg-white py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionLabel label="Demo" />
        <h2 className="text-4xl sm:text-5xl font-bold text-[#002147] leading-tight mb-4 max-w-xl">
          See it in action
        </h2>
        <p className="text-gray-500 mb-12">
          A walkthrough of onboarding, match discovery, and the study session request flow.
        </p>

        <div className="max-w-[900px] mx-auto px-4">
          <div className="relative w-full" style={{paddingBottom: '56.25%'}}>
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-xl"
              src="https://www.youtube.com/embed/kotEuUTf8ZY"
              title="LionLink Demo"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function Reflection() {
  const learned = [
    'Contextual inquiry revealed pain points invisible in surveys — students never mentioned "trust" as a need until we watched them hesitate to share notes with someone they couldn\'t verify.',
    'Firestore\'s data model requires upfront schema thinking; we refactored match queries twice when the flat structure didn\'t support compound filters for course + availability.',
    'Design and engineering artifacts need to stay in sync. Figma components that don\'t map to reusable React components create handoff debt.',
  ]

  const differently = [
    'Start with a design system file from day one — retrofitting tokens across 40+ Figma frames was painful.',
    'Implement Firestore security rules earlier. We shipped with permissive rules and tightened them during QA, which surfaced bugs late.',
    'Add an onboarding analytics funnel from the start. We can\'t measure drop-off without it.',
  ]

  return (
    <section id="reflection" className="bg-[#002147] py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionLabel label="Reflection" light />
        <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-16 max-w-xl">
          What I learned. What I'd change.
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <h3 className="text-[#B9A04F] font-semibold uppercase tracking-widest text-xs mb-6">
              What I Learned
            </h3>
            <ul className="space-y-5">
              {learned.map((item, i) => (
                <li key={i} className="flex gap-3 text-white/70 text-sm leading-relaxed">
                  <span className="text-[#B9A04F] mt-0.5 flex-shrink-0">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <h3 className="text-[#B9A04F] font-semibold uppercase tracking-widest text-xs mb-6">
              What I'd Do Differently
            </h3>
            <ul className="space-y-5">
              {differently.map((item, i) => (
                <li key={i} className="flex gap-3 text-white/70 text-sm leading-relaxed">
                  <span className="text-[#B9A04F] mt-0.5 flex-shrink-0">↺</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#001530] py-10 px-6 border-t border-[#B9A04F]/10">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-[#B9A04F] font-semibold tracking-wide">LionLink</span>
        <span className="text-white/30 text-xs">
          Columbia University · UX + Engineering Case Study
        </span>
        <div className="flex gap-5 text-white/30 text-xs">
          <a href="#" className="hover:text-[#B9A04F] transition-colors">GitHub</a>
          <a href="#" className="hover:text-[#B9A04F] transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-[#B9A04F] transition-colors">Resume</a>
        </div>
      </div>
    </footer>
  )
}

// ─── Shared helper ────────────────────────────────────────────────────────────

function SectionLabel({ label, light = false }: { label: string; light?: boolean }) {
  return (
    <p
      className={`text-xs uppercase tracking-[0.25em] font-medium mb-3 ${
        light ? 'text-[#B9A04F]/70' : 'text-[#B9A04F]'
      }`}
    >
      {label}
    </p>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="font-sans antialiased">
      <NavBar />
      <Hero />
      <ProblemStatement />
      <ProcessTimeline />
      <KeyDesignDecisions />
      <TechStack />
      <VideoDemo />
      <Reflection />
      <Footer />
    </div>
  )
}
