export const CONTACT_INFO = {
  companyName: "Anthill Champions Ltd.",
  tagline: "Building stronger people, stronger teams, and stronger organizations.",
  city: "Nairobi, Kenya",
  region: "East Africa",
  phoneDisplay: "+254 721 230 410",
  phoneLocal: "0721 230 410",
  phoneHref: "tel:+254721230410",
  whatsappNumber: "254721230410",
  // Placeholder email & address — update once confirmed by Anthill Champions
  email: "info@anthillchampions.co.ke",
  address: "Nairobi, Kenya (Meetings by appointment)",
  mapsQuery: "Nairobi, Kenya",
  googleProfileUrl: "https://www.google.com/maps/search/?api=1&query=Anthill+Champions+Nairobi+Kenya",
  socials: {
    linkedin: "https://www.linkedin.com/company/anthill-champions/home/",
    facebook: "https://www.facebook.com/anthillchampions/",
    instagram: "https://www.instagram.com/anthillchampions/",
    youtube: "https://www.youtube.com/@anthillchampionskenya6481",
  },
} as const;

export const ENGAGEMENT_BENCHMARK = [
  {
    percent: "21%",
    label: "Engaged",
    note: "Only 1 in 5 employees is fully engaged rationally, motivationally, and emotionally.",
  },
  {
    percent: "41%",
    label: "Enrolled",
    note: "Capable and rationally committed, yet lacking strong emotional connection.",
  },
  {
    percent: "30%",
    label: "Disenchanted",
    note: "Significantly lower energy across all three dimensions of engagement.",
  },
  {
    percent: "8%",
    label: "Disengaged",
    note: "Completely disconnected from team purpose and customer experience.",
  },
] as const;

export const APPROACH_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "We consult with your executives, organizers, and team members to understand organizational goals, culture gaps, and desired outcomes.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Using our Systems Thinking approach, we customize experiential activities, coaching frameworks, and learning modules to fit your realities.",
  },
  {
    step: "03",
    title: "Deliver",
    description:
      "Our seasoned facilitators run energetic, high-impact indoor and outdoor sessions that blend fun, honest dialogue, and practical insight.",
  },
  {
    step: "04",
    title: "Develop",
    description:
      "We transfer tools, action plans, and coaching methodologies—including Matrix Insights tracking—so growth continues long after the event.",
  },
] as const;

export const CORE_SERVICES = [
  {
    id: "team-building",
    title: "Team Building",
    shortDescription:
      "Customized indoor and outdoor experiences designed to strengthen trust, communication, teamwork, and collaboration.",
    fullDescription:
      "Teamwork is at the heart of great achievement and peak performance. Our experiential team-building programs help staff clarify roles, reduce workplace stress, and build stronger functional synergy to deliver on strategy.",
    targetAudience: "Corporates, SMEs, NGOs, government bodies, SACCOs, and learning institutions.",
    deliveryMethods: [
      "Outdoor obstacle & ownership challenges (Bucket Challenge, Blind Fold Land Mines)",
      "Keep-Start-Stop 360-degree workplace evaluation",
      "The Red & Green Game for attitude and team alignment",
      "Scenario building & strategic action planning",
    ],
    outcomes: [
      "Stronger trust, team spirit, and cross-functional collaboration",
      "Clearer roles, shared goals, and streamlined internal feedback",
      "Reduced workplace stress and renewed energy for service delivery",
    ],
  },
  {
    id: "leadership-coaching",
    title: "Leadership Coaching",
    shortDescription:
      "Practical leadership development programs that build confidence, decision-making, accountability, and management capabilities.",
    fullDescription:
      "In collaboration with ICF-certified partners, we design and implement leadership coaching aligned to your talent strategy—promoting the mantra of 'every manager a coach' through Accelerated Coach Training (ACT) and Matrix Insights tracking.",
    targetAudience: "Executive teams, middle to upper-middle managers, and emerging organizational leaders.",
    deliveryMethods: [
      "Accelerated Coach Training (ACT) for management tiers",
      "One-on-one executive and leadership growth coaching",
      "MBTI® personality profiling and EQ-i 2.0® emotional intelligence",
      "Matrix Insights software platform for coaching monitoring & evaluation",
    ],
    outcomes: [
      "Leaders who inspire, communicate clearly, and make confident decisions",
      "Embedded coaching culture across business segments",
      "Clear ownership and practical action points tied to performance",
    ],
  },
  {
    id: "employee-engagement",
    title: "Employee Engagement",
    shortDescription:
      "Programs that strengthen workplace culture, employee motivation, belonging, and organizational commitment.",
    fullDescription:
      "People judge an organization by the experience they receive from its employees 90% of the time. Engaged employees deliver the best customer experiences. We help teams learn, unlearn, and relearn to co-create a thriving culture.",
    targetAudience: "HR leaders, corporate divisions, distributed NGO teams, and growing enterprises.",
    deliveryMethods: [
      "Attitude & corporate culture change facilitation",
      "Brand and employer-experience alignment workshops",
      "Employee wellness and workforce support sessions",
      "Multi-generational workplace dynamics & work-life balance labs",
    ],
    outcomes: [
      "Higher emotional commitment and pride in the workplace",
      "Stronger alignment between internal culture and external customer promise",
      "Practical habits that sustain motivation and retention",
    ],
  },
  {
    id: "training-development",
    title: "Training & Development",
    shortDescription:
      "Experiential learning sessions that help individuals and teams acquire practical skills for organizational growth.",
    fullDescription:
      "From customer care ('an attitude, not a department') to customer-centric sales force training and motivational talks, our experiential workshops turn real workplace challenges into lasting behavioral change.",
    targetAudience: "Customer-facing staff, sales teams, educators, administrators, and operational teams.",
    deliveryMethods: [
      "Customer Care & Service Excellence training across touch points",
      "Sales Force Training for sustainable business channels",
      "Conflict management, communication, and self-awareness labs",
      "Motivational & inspirational talks that flip perspectives",
    ],
    outcomes: [
      "Consistent, value-driven customer service at every touch point",
      "Astute, customer-centric sales teams achieving sustainable targets",
      "Transferred skills and self-assessment tools for continuous improvement",
    ],
  },
] as const;

export const PROGRAMS = [
  {
    id: "corporate-team-building",
    category: "Corporate Team Building",
    title: "High-Energy Corporate Team Experience",
    duration: "Full Day or 2-Day Offsite",
    format: "Outdoor & Indoor Experiential",
    audience: "Corporates, SMEs & NGOs (15–300+ staff)",
    objective:
      "Strengthen trust, clear communication, and ownership through tailored energizers, obstacle challenges, Keep-Start-Stop evaluations, and scenario building.",
  },
  {
    id: "leadership-workshops",
    category: "Leadership Workshops",
    title: "Every Manager a Coach (ACT & Leadership)",
    duration: "2–5 Days + Follow-up Coaching",
    format: "In-Person Workshop & Matrix Insights Tracking",
    audience: "Middle to Upper-Middle Management & Executives",
    objective:
      "Equip managers with practical coaching frameworks, MBTI® self-awareness, and emotional intelligence to drive accountability and team performance.",
  },
  {
    id: "staff-retreats",
    category: "Staff Retreats",
    title: "Strategy Facilitation & Annual Staff Retreats",
    duration: "1–3 Days",
    format: "Facilitated Offsite Retreat",
    audience: "Leadership Teams, Departments & Full Organizations",
    objective:
      "Combine strategic planning, honest staff feedback harvesting, and team bonding so every team member buys into the organization's mandate.",
  },
  {
    id: "wellness-engagement",
    category: "Wellness & Engagement",
    title: "Attitude, Culture Change & Workplace Wellness",
    duration: "Half Day to Full Day",
    format: "Interactive Workshop & Motivational Sessions",
    audience: "HR Teams, Distributed Teams & Customer-Facing Staff",
    objective:
      "Help teams adapt to market change (learn, unlearn, relearn), manage stress, bridge generational differences, and elevate service excellence.",
  },
  {
    id: "youth-student",
    category: "Youth & Institutions",
    title: "Learning Institutions & Student Leadership",
    duration: "Half Day to 2 Days",
    format: "On-Campus or Retreat Experiential Learning",
    audience: "Schools, Colleges, Universities & Faculty Teams",
    objective:
      "Cascade institutional strategy with faculty and cultivate teamwork, personal leadership, and confidence among students.",
  },
  {
    id: "customized-programs",
    category: "Customized Programs",
    title: "Tailored CX, Sales & Organizational Programs",
    duration: "Custom Schedule",
    format: "Blended Consulting, Training & Coaching",
    audience: "Banking, Insurance, Telecoms, Healthcare, SACCOs & NGOs",
    objective:
      "Bespoke capability building covering customer care transformation, sales force effectiveness, conflict resolution, and culture creation.",
  },
] as const;

export const SAMPLE_SCHEDULE = [
  {
    session: "Warm-Up",
    activity: "Zumba & Climate Setting",
    focus: "High-energy ice breaking and setting an open, welcoming tone.",
  },
  {
    session: "Session 1",
    activity: "Team Bonding Energizers",
    focus: "Rapid connection, laughter, and cross-department camaraderie.",
  },
  {
    session: "Session 2",
    activity: "Ownership & Collaboration Challenges",
    focus: "Bucket Challenge, Touch the Client, and Blind Fold Land Mines for communication and solution-centricity.",
  },
  {
    session: "Evaluation",
    activity: "Keep · Start · Stop 360° Model",
    focus: "A constructive, fun evaluation of current workplace habits and blind spots.",
  },
  {
    session: "Session 3 & 4",
    activity: "Obstacle Course & Red/Green Game",
    focus: "Bridging 'the team we have' to 'the team we want' through attitude alignment.",
  },
  {
    session: "Session 5 & 6",
    activity: "MBTI® Profiling & Scenario Building",
    focus: "Personality lenses for conflict resolution, decision-making, and concrete action plans.",
  },
] as const;

export const PARTNER_ORGANIZATIONS = [
  { name: "Safaricom", website: "https://www.safaricom.co.ke/" },
  { name: "Toyota Kenya", website: "https://www.toyotakenya.com/" },
  {
    name: "MoneyGram",
    website: "https://www.moneygram.com/r/ke/en",
    logoUrl:
      "https://images.ctfassets.net/toryt1tt0roy/4aB0enlewq5jCf8lvwg8Bi/84c92b9b8bbf2701a2d97265b934430b/logo_mobile.svg",
  },
  { name: "Karen Country Club", website: "https://www.karencountryclub.org/" },
  { name: "International School of Kenya", website: "https://www.isk.ac.ke/" },
  { name: "Discovery Learning Alliance", website: "https://www.edc.org/" },
  {
    name: "AMACO Insurance",
    website: "https://www.amaco.co.ke/",
    logoUrl: "https://www.amaco.co.ke/wp-content/uploads/2021/10/amaco.png",
  },
  { name: "UAP Old Mutual", website: "https://oldmutual.co.ke/" },
  { name: "Save the Children", website: "https://www.savethechildren.org/" },
  {
    name: "Kenya Law Reports",
    website: "https://kenyalaw.org/",
    logoUrl: "https://kenyalaw.org/static/images/logo.8b3a5f355cb3.png",
  },
  {
    name: "Kituo Cha Sheria",
    website: "https://kituochasheria.or.ke/",
    logoUrl:
      "https://kituochasheria.or.ke/wp-content/uploads/2022/09/KITUO-CHA-SHERIA-Legal-Advice-Centre.png",
  },
  {
    name: "Co-operative Bank",
    website: "https://www.co-opbank.co.ke/",
    logoUrl:
      "https://www.co-opbank.co.ke/wp-content/uploads/2021/12/coop-bank-logo-footer.png",
  },
  {
    name: "EABL",
    website: "https://www.eabl.com/",
    logoUrl: "https://www.eabl.com/~/media/Images/E/eabl/logo/logo-small.png",
  },
  { name: "AGRA", website: "https://agra.org/" },
  { name: "AMREF Health Africa", website: "https://amref.org/" },
  { name: "Children's Investment Fund Foundation", website: "https://ciff.org/" },
  {
    name: "Smart",
    website: "https://smart.co.ke/",
    logoUrl: "https://smart.co.ke/images/smart_logo.jpg",
  },
  { name: "Stima Sacco", website: "https://www.stima-sacco.com/" },
  { name: "Ankole", website: "https://ankole.co.ke/" },
  { name: "NCBA", website: "https://ke.ncbagroup.com/" },
  { name: "Consolidated Bank", website: "https://consolidated-bank.com/" },
  { name: "Prime Bank", website: "https://www.primebank.co.ke/" },
  { name: "Family Bank", website: "https://familybank.co.ke/" },
  { name: "Ecobank", website: "https://www.ecobank.com/ke/" },
  { name: "British Council", website: "https://www.britishcouncil.or.ke/" },
  { name: "IOM", website: "https://kenya.iom.int/" },
  { name: "Safaricom Sacco" },
  { name: "Safaricom Investment Co-operative" },
  { name: "LVCT Health", website: "https://lvcthealth.org/" },
  { name: "Optiven", website: "https://www.optiven.co.ke/" },
  { name: "Jaguar Petroleum" },
  { name: "UNFPA", website: "https://kenya.unfpa.org/" },
  { name: "Oryx Energies", website: "https://www.oryxenergies.com/" },
  { name: "Fast Choice Ltd" },
  { name: "Siginon Group", website: "https://www.siginon.com/" },
  { name: "Dimkes DT Sacco" },
  { name: "CBK Pensions", website: "https://www.centralbank.go.ke/" },
] as const;

export const VERIFIED_CLIENTS = [
  "Safaricom",
  "Toyota Kenya",
  "MoneyGram",
  "Karen Country Club",
  "International School of Kenya",
  "Discovery Learning Alliance",
  "AMACO Insurance",
  "UAP Old Mutual",
  "Save the Children",
  "Kenya Law Reports",
  "Kituo Cha Sheria",
  "Co-operative Bank",
  "EABL",
] as const;

export const VERIFIED_TESTIMONIALS = [
  {
    quote: "Anthill Champions' execution was with military precision.",
    name: "George Sikulu",
    role: "HR Director",
  },
  {
    quote: "You have not done team building if you haven't been taken through by Anthill Champions.",
    name: "Jedidah Njonjo",
    role: "HR Director, Karen Country Club",
  },
  {
    quote:
      "Exquisite delivery of content with subtle approaches to difficult conversations that makes people trust and open up.",
    name: "Jonathan Wesaya",
    role: "Country Director, Discovery Learning Alliance",
  },
  {
    quote: "We have done many team building sessions—Anthill's is top notch.",
    name: "Frank Mukwanja",
    role: "Communication Specialist, MMWCA",
  },
  {
    quote:
      "Anthill Champions is the go-to organization for employee engagement & team building. We had so much fun and bonded. We are a better team.",
    name: "Elizabeth Wala",
    role: "Director, M2M",
  },
  {
    quote: "You kept us laughing and pushed the lesson right through the fun.",
    name: "Team MoneyGram",
    role: "Corporate Client",
  },
] as const;

export const TEAM_PROFILES = [
  {
    name: "Coach Duncan Juma",
    role: "Founder & Lead Consultant",
    summary:
      "Customer Experience (CX) Strategist, Leadership Coach, and Organizational Development Consultant with over 15 years of experience across East Africa. Lead Facilitator at CX Academy Africa and former Customer Experience professional at Safaricom PLC.",
    credentials: [
      "Certified Leadership & Growth Coach (LLC – USA)",
      "Higher Diploma in Human Resource Management (IHRM)",
      "Bachelor of Education, Arts (Honors) – Moi University",
      "Certified Trainer of Trainers – British Council",
      "Former Corporate Account Manager & Training Officer – Safaricom PLC",
    ],
  },
  {
    name: "Dr. Leslie H. Brickman",
    role: "Lead Coaching Consultant",
    summary:
      "Master practitioner in personality profiling, emotional intelligence, and executive coach training with over 2,500 hours of professional coaching and international leadership development experience.",
    credentials: [
      "MBTI® Master Practitioner & Certified Practitioner",
      "Certified Emotional Intelligence Consultant (EQ-i 2.0® & EQ 360®)",
      "Lifeforming Professional Certified Coach Trainer (+2,500 hours)",
      "MERIT Profile Advisor & MERIT Trainer Certification",
      "Doctor of Ministry – Regent University, Virginia Beach, USA",
    ],
  },
] as const;

export const FAQS = [
  {
    question: "How far in advance should we book a team-building or training program?",
    answer:
      "We recommend reaching out 2 to 4 weeks ahead of your preferred date so we can conduct a proper discovery consultation and tailor every activity to your team's objectives. For urgent engagements, contact us directly to check availability.",
  },
  {
    question: "Can Anthill Champions customize programs for our specific workplace challenges?",
    answer:
      "Yes. Every engagement starts with a pre-engagement consultation with your leadership or HR team. We customize indoor, outdoor, and hybrid sessions around your culture goals, team size, and strategic priorities.",
  },
  {
    question: "What team sizes can you facilitate?",
    answer:
      "We facilitate intimate executive retreats of 10–15 leaders as well as large corporate, NGO, and institutional programs of 200+ participants, scaling our team of seasoned facilitators accordingly.",
  },
  {
    question: "Do you work outside Nairobi?",
    answer:
      "Yes. While we are based in Nairobi, Kenya, our facilitators travel across Kenya and East Africa to deliver retreats, workshops, and leadership coaching at your preferred venue or office.",
  },
  {
    question: "How do you ensure the impact lasts after the event?",
    answer:
      "We pair experiential sessions with structured debriefs, Keep-Start-Stop action plans, management reports, and optional leadership coaching tracked through Matrix Insights so insights translate into everyday habits.",
  },
] as const;

export const RESOURCE_ARTICLES = [
  {
    slug: "five-ways-to-improve-employee-engagement",
    category: "Employee Engagement",
    readTime: "4 min read",
    title: "Five Ways to Improve Employee Engagement",
    excerpt:
      "Global research shows only 1 in 5 employees is truly engaged. Practical habits leaders can use to build emotional commitment and everyday motivation.",
    body: [
      "People judge an organization by the experience they have with its employees 90% of the time. Yet global workforce studies reveal that only 21% of employees are fully engaged, while 41% are merely enrolled—showing up rationally without deep emotional buy-in.",
      "Start by clarifying purpose and roles. When employees see how their daily contribution connects to customer impact and organizational goals, energy rises naturally.",
      "Create safe channels for honest feedback using simple frameworks like Keep-Start-Stop, recognize effort consistently, equip managers to coach rather than just supervise, and invest in shared team experiences that rebuild human trust.",
    ],
  },
  {
    slug: "why-team-building-matters-in-modern-organizations",
    category: "Team Building",
    readTime: "5 min read",
    title: "Why Team Building Matters in Modern Organizations",
    excerpt:
      "As organizations grow, more systems and diversity can create friction. Here is how purposeful experiential team building turns growth into synergy.",
    body: [
      "Growth brings more people, more processes, more diversity, and inevitably more workplace stress. Different backgrounds, motivations, and communication styles can either stall execution or become a competitive edge.",
      "Effective team building is never just a day of games. When designed around real workplace dynamics, experiential activities surface blind spots safely, strengthen interpersonal trust, and give teams a shared language for solving problems together.",
      "Talent wins games, but teamwork wins championships—and intentional facilitation helps individual contributors choose to become better team players.",
    ],
  },
  {
    slug: "building-effective-leaders-in-african-workplaces",
    category: "Leadership",
    readTime: "5 min read",
    title: "Building Effective Leaders in African Workplaces",
    excerpt:
      "Moving from command-and-control management to 'every manager a coach' unlocks accountability, confidence, and stronger retention.",
    body: [
      "Across East Africa's fast-evolving banking, telecoms, NGO, and SME sectors, technical brilliance alone is no longer enough to lead high-performing teams.",
      "Adopting a coaching leadership style equips middle and senior managers to ask better questions, build genuine ownership, and navigate difficult conversations with emotional intelligence.",
      "Combining tools like MBTI® personality lenses, EQ-i 2.0® insights, and structured coaching frameworks helps leaders translate strategy into consistent team execution.",
    ],
  },
  {
    slug: "how-to-improve-communication-across-teams",
    category: "Communication",
    readTime: "4 min read",
    title: "How to Improve Communication Across Teams",
    excerpt:
      "Communication gaps rarely stem from a lack of tools—they stem from unspoken assumptions and low psychological safety.",
    body: [
      "Most workplace friction happens in the handoffs between departments. When teams only interact during crises, misunderstandings multiply.",
      "Structured debriefs, personality-awareness exercises, and cross-functional scenario building help colleagues understand how others process decisions and handle conflict.",
      "When people feel heard in a respectful environment, difficult conversations become productive turning points rather than sources of disengagement.",
    ],
  },
  {
    slug: "the-importance-of-employee-recognition",
    category: "Workplace Culture",
    readTime: "4 min read",
    title: "The Importance of Employee Recognition",
    excerpt:
      "Why timely, specific recognition fuels customer excellence and helps teams push through demanding seasons.",
    body: [
      "Every team needs a cheer and a fresh perspective to push through periods of pressure. Without recognition, even high performers quietly drift toward disenchantment.",
      "Effective recognition is timely, specific to the behavior you want repeated, and connected to your organization's core values—not reserved solely for annual awards.",
      "When staff feel genuinely valued internally, they naturally extend that same warmth and excellence to every external customer they serve.",
    ],
  },
  {
    slug: "creating-a-positive-organizational-culture",
    category: "Workplace Culture",
    readTime: "5 min read",
    title: "Creating a Positive Organizational Culture",
    excerpt:
      "Culture is co-created through daily attitudes: helping your organization learn, unlearn old routines, and relearn for market relevance.",
    body: [
      "Customer care is not a department—it is an attitude shared by everyone who interacts with clients and colleagues. The same is true of organizational culture.",
      "Building a positive culture requires helping teams adapt to change (learn), let go of outdated habits (unlearn), and stay committed to continuous growth (relearn).",
      "When leadership models the desired values and involves staff in shaping 'the team we want,' culture shifts from posters on a wall to measurable daily performance.",
    ],
  },
] as const;