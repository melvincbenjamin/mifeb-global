
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Building2,
  BriefcaseBusiness,
  Users,
  HardHat,
  Check,
  ChevronDown,
  MoveUpRight,
  Sparkles,
  Target,
  Compass,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  Facebook,
  Linkedin,
  Instagram,
  Youtube
} from "lucide-react";
import "./styles.css";

const logo = "/images/logo.png";
const logo2 = "/images/logo2.png";

// Add each staff member's real details and image path here.
// Example image path: "/images/team/ada-okafor.jpg"
const teamMembers = [
  {
    name: "Michael Kevin Ifebuche",
    role: "President & Chief Executive",
    bio: "Provides leadership and strategic direction for MIFEB GLOBAL, guiding the company's vision, business development and commitment to delivering quality construction and professional development services.",
    image: "/images/kevin2.jpg"
  },
  {
    name: "Chinedu Melvin Benjamin",
    role: "Vice President & Technology Lead",
    bio: "Supports organisational leadership and digital development at MIFEB GLOBAL, contributing to the company's technology, online presence and efforts to improve communication and service delivery.",
    image: "/images/melvin3.jpg"
  },
  {
    name: "Chigbo Emmanuel Michael",
    role: "Operations Manager",
    bio: "Coordinates operational activities and supports the effective delivery of the company's services, helping ensure smooth workflows, team collaboration and client satisfaction.",
    image: "/images/chigbo.jpg"
  },
  {
    name: "Agbo Ifeanyi Nobert",
    role: "Graphic Designer & Creative Lead",
    bio: "Supports the company's visual identity and creative communication through graphic design, promotional materials and visual content that strengthen the MIFEB GLOBAL brand.",
    image: "/images/agbo.jpg"
  }
];

const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/share/1ETB1g399W/", icon: Facebook },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/mifeb-global/", icon: Linkedin },
  { name: "Instagram", href: "https://www.instagram.com/mifebglobal?evlk=M2Z0NzRpZ2tjZDFm", icon: Instagram },
  { name: "YouTube", href: "https://youtube.com/@mifebgroup6214?si=da80TAZxsZG-Qmti", icon: Youtube }
];

// Selected photographs and architectural visuals supplied in the MIFEB GLOBAL brochure.
// Keep these files in public/images/mifeb/ when deploying the website.
const projectGallery = [
  { image: "/images/mifeb/project-house-front.jpg", title: "Residential building concept", type: "Architectural design" },
  { image: "/images/mifeb/project-residential-design-1.jpg", title: "Residential property design", type: "Architectural design" },
  { image: "/images/mifeb/project-residential-design-2.jpg", title: "House design concept", type: "Architectural design" },
  { image: "/images/mifeb/project-residential-design-3.jpg", title: "Residential exterior concept", type: "Architectural design" },
  { image: "/images/mifeb/project-site-survey.jpg", title: "Site survey and assessment", type: "Construction activity" },
  { image: "/images/mifeb/project-construction-worker.jpg", title: "On-site construction work", type: "Construction activity" },
  { image: "/images/mifeb/project-building-site.jpg", title: "Building under construction", type: "Construction activity" },
  { image: "/images/mifeb/project-site-materials.jpg", title: "Construction site operations", type: "Construction activity" }
];

const graduateGallery = [
  { image: "/images/mifeb/graduate-portrait-1.jpg", alt: "MIFEB GLOBAL graduate at a graduation ceremony" },
  { image: "/images/mifeb/graduate-portrait-2.jpg", alt: "MIFEB GLOBAL graduate holding a certificate" },
  { image: "/images/mifeb/graduate-portrait-3.jpg", alt: "MIFEB GLOBAL graduate in graduation attire" },
  { image: "/images/mifeb/graduate-event-1.jpg", alt: "MIFEB GLOBAL graduation presentation" },
  { image: "/images/mifeb/graduate-event-2.jpg", alt: "MIFEB GLOBAL graduation event" }
];

const offerings = [
  {
    id: "real-estate",
    number: "01",
    category: "INDIVIDUAL DEVELOPMENT",
    title: "Real Estate & Leadership Development",
    duration: "6 weeks",
    price: "₦165,000",
    description:
      "Build a practical understanding of real estate investment while strengthening the leadership and entrepreneurial skills to turn opportunities into action.",
    icon: Building2,
    points: [
      "Real estate investment fundamentals",
      "Land acquisition & property documentation",
      "Property marketing, sales & management",
      "Leadership and entrepreneurship"
    ],
    audience:
      "Aspiring investors, real estate agents, entrepreneurs, graduates and emerging leaders."
  },
  {
    id: "mba",
    number: "02",
    category: "PROFESSIONAL DEVELOPMENT",
    title: "Professional MBA Programme",
    duration: "3 months",
    price: "₦265,000",
    description:
      "Strengthen your business judgement with structured learning across management, strategy, people, finance, marketing and operations.",
    icon: BriefcaseBusiness,
    points: [
      "Business management & strategic leadership",
      "Human resource management",
      "Financial and marketing management",
      "Operations, projects & corporate governance"
    ],
    audience:
      "Business owners, managers, administrators, supervisors and professionals preparing for leadership."
  },
  {
    id: "workplace",
    number: "03",
    category: "ORGANISATIONAL SOLUTIONS",
    title: "Workplace Staff Training",
    duration: "Tailored to your team",
    price: "By consultation",
    description:
      "Equip your people with the practical skills, professional standards and confidence needed to improve workplace performance.",
    icon: Users,
    points: [
      "Customer service and sales excellence",
      "Leadership and supervisory development",
      "Workplace professionalism and ethics",
      "Productivity and performance management"
    ],
    audience:
      "Companies, government institutions, schools, NGOs, SMEs and other organisations."
  },
  {
    id: "construction",
    number: "04",
    category: "CONSTRUCTION & REAL ESTATE",
    title: "Construction & Real Estate Development",
    duration: "Project-based",
    price: "Project quotation",
    description:
      "MIFEB GLOBAL is first and foremost a construction and real estate company, providing building, infrastructure, renovation and property development solutions shaped around each client's requirements.",
    icon: HardHat,
    points: [
      "Residential and commercial building projects",
      "Building and infrastructure solutions",
      "Real estate and property development",
      "Renovation, project coordination and consultation"
    ],
    audience:
      "Property owners, landowners, investors, developers, businesses and organisations."
  }
];

const faqs = [
  {
    q: "Can I take the training programmes online?",
    a: "Yes. Both the Real Estate and Leadership Development Programme and the Professional MBA Programme are offered online and offline. Confirm the current timetable and delivery arrangements with the MIFEB GLOBAL team before registering."
  },
  {
    q: "Do I need previous experience to join a programme?",
    a: "No. The programmes are suitable for beginners as well as people who want to strengthen existing knowledge and professional skills."
  },
  {
    q: "Is the Professional MBA a university-awarded MBA degree?",
    a: "It is presented as a Professional MBA training programme. It should not be represented as an accredited university postgraduate degree or a university-awarded MBA unless the relevant authorisation is confirmed."
  },
  {
    q: "How is workplace staff training priced?",
    a: "Workplace training is customised. Pricing is agreed with the organisation after consultation, taking into account the number of participants, subjects, duration, facilitators, venue, materials and reporting requirements."
  },
  {
    q: "How do I get a construction quotation?",
    a: "Share your project type, location, requirements and available specifications. The team can arrange an initial discussion and assessment before preparing a project-specific quotation, subject to service capacity."
  },
  {
    q: "Can I pay the programme fees in instalments?",
    a: "Payment arrangements should be confirmed directly with MIFEB GLOBAL. Only arrangements officially approved by the company should be relied on."
  }
];

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [selectedService, setSelectedService] = useState(
    "Real Estate & Leadership Development"
  );
  const [submitted, setSubmitted] = useState(false);

  const goTo = (id) => {
    setMobileOpen(false);
    const element = document.getElementById(id);

    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const submitEnquiry = (event) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const service = form.get("service");
    const message = form.get("message");

    const subject = encodeURIComponent(`Website enquiry: ${service}`);

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nInterested in: ${service}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:mifebglobal@gmail.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-cream pt-[88px] text-ink">

      {/* Top announcement bar */}
      <div className="bg-forest text-white/80 text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2.5 sm:px-8">
          <span className="tracking-[.16em] uppercase">
            Construction. Knowledge. Professional development.
          </span>

          <span className="hidden items-center gap-2 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-lime"></span>
            Empowering Creative Leaders
          </span>
        </div>
      </div>

      {/* Header and navigation */}
      <header className="fixed inset-x-0 top-0 z-[100] w-full border-b border-black/5 bg-cream/95 shadow-sm backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">

          <button
            onClick={() => goTo("home")}
            className="flex items-center gap-3 text-left"
            aria-label="MIFEB GLOBAL home"
          >
            <img
              src={logo2}
              alt="MIFEB GLOBAL Logo"
              className="h-12 w-12 object-contain"
            />

            <span>
              <span className="block font-display text-lg font-extrabold leading-none tracking-[-.06em] text-forest">
                MIFEB GLOBAL
              </span>

              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[.22em] color-gold">
  Empowering Creative Leaders
</span>
            </span>
          </button>

          <div className="hidden items-center gap-8 md:flex">
            {["home", "about", "projects", "team", "offerings", "process", "faq"].map((item) => (
              <button
                key={item}
                onClick={() => goTo(item)}
                className="nav-link"
              >
                {item === "faq" ? "FAQs" : item === "projects" ? "Projects" : item}
              </button>
            ))}

            <button
              onClick={() => goTo("contact")}
              className="rounded-full bg-forest px-5 py-3 text-sm font-bold text-white transition hover:bg-forest2"
            >
              Talk to our team
              <ArrowUpRight className="ml-2 inline h-4 w-4" />
            </button>
          </div>

          <button
            className="rounded-lg p-2 text-forest md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {mobileOpen && (
          <div className="max-h-[calc(100vh-88px)] overflow-y-auto border-t border-black/5 bg-cream px-5 py-4 shadow-lg md:hidden">
            {["home", "about", "projects", "team", "offerings", "process", "faq", "contact"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => goTo(item)}
                  className="block w-full border-b border-black/5 py-3 text-left text-sm font-semibold capitalize text-forest"
                >
                  {item === "faq" ? "FAQs" : item === "projects" ? "Projects" : item}
                </button>
              )
            )}
          </div>
        )}
      </header>

      <main>

        {/* Hero section */}
        <section
          id="home"
          className="hero relative overflow-hidden bg-forest text-white"
        >
          <div className="hero-grid absolute inset-0 opacity-30"></div>

          <div className="absolute -right-32 -top-36 h-[34rem] w-[34rem] rounded-full border border-white/10"></div>
          <div className="absolute -right-10 -top-14 h-[24rem] w-[24rem] rounded-full border border-white/10"></div>

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:py-28">

            
<div className="max-w-3xl">
  <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-gold-light">
    <Sparkles className="h-3.5 w-3.5 text-gold" />
    BUILDING PEOPLE. DEVELOPING BUSINESSES.
  </div>

  <h1 className="font-display text-5xl font-extrabold leading-[1.06] tracking-[-.065em] sm:text-6xl lg:text-[4.65rem] text-white">
    Building people. Developing businesses.{" "}
    <span className="text-gold-light">
      Creating opportunities.
    </span>
  </h1>

  <p className="mt-7 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
      "Impacting our world through construction, knowledge building, and professional development services."
  </p>

  <div className="mt-10 flex flex-col gap-3 sm:flex-row">
    <button
      onClick={() => goTo("offerings")}
      className="rounded-full bg-gold px-7 py-4 text-sm font-extrabold text-navy-dark transition hover:-translate-y-0.5 hover:bg-gold-light"
    >
      Explore our offerings
      <ArrowRight className="ml-2 inline h-4 w-4" />
    </button>

    <button
      onClick={() => goTo("contact")}
      className="rounded-full border border-gold/50 px-7 py-4 text-sm font-bold text-white transition hover:bg-gold hover:text-navy-dark"
    >
      Start a conversation
    </button>
  </div>

  <div className="mt-14 flex flex-wrap gap-x-9 gap-y-4 border-t border-white/20 pt-7 text-sm text-white/75">
    <span className="flex items-center gap-2">
      <Check className="h-4 w-4 text-gold" />
      Individual development
    </span>

    <span className="flex items-center gap-2">
      <Check className="h-4 w-4 text-gold" />
      Organisational growth
    </span>

    <span className="flex items-center gap-2">
      <Check className="h-4 w-4 text-gold" />
      Project support
    </span>
  </div>
</div>

            {/* Hero image */}
            <div className="relative mx-auto w-full max-w-[31rem]">
              <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-navy-light shadow-2xl sm:min-h-[500px]">
                <img
                  src="/images/kevin.jpg"
                  alt="Residential building featured in the MIFEB GLOBAL corporate brochure"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  loading="eager"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-forest/95 via-forest/20 to-transparent" />
                <div className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />

                <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                  <p className="text-xs font-bold uppercase tracking-[.25em] text-lime">
                    Our commitment
                  </p>
                  <p className="mt-3 max-w-sm font-display text-3xl font-bold leading-tight tracking-[-.04em] text-white sm:text-4xl">
                    Building people. Developing businesses. Creating opportunities.
                  </p>
                  <p className="mt-3 max-w-xs text-sm leading-6 text-white/80">
                    Professional training, real estate education and building construction.
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-3 rounded-2xl bg-white px-5 py-4 text-forest shadow-soft sm:-left-6">
                <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-muted">
                  One clear direction
                </p>
                <p className="mt-1 font-display text-lg font-extrabold">
                  Growth with purpose.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Focus areas */}
        <section className="border-b border-black/5 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-8 sm:px-8 md:grid-cols-4">
            {[
              ["01", "Professional education"],
              ["02", "Leadership development"],
              ["03", "Workforce capability"],
              ["04", "Construction solutions"]
            ].map(([n, label]) => (
              <div key={n} className="flex items-center gap-3">
                <span className="font-display text-sm font-extrabold text-gold-dark">
                  {n}
                </span>

                <span className="text-sm font-semibold text-forest">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* About section */}
        <section
          id="about"
          className="scroll-mt-24 px-5 py-24 sm:px-8 lg:py-28"
        >
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <p className="eyebrow">WHO WE ARE</p>

              <h2 className="section-title mt-5">
                We help people and organisations{" "}
                <span className="text-gold-dark">move forward.</span>
              </h2>
            </div>

            <div className="pt-1">
              <p className="max-w-2xl text-lg leading-8 text-muted">
                MIFEB GLOBAL is a development-focused organisation committed to
                helping individuals, professionals and organisations grow through
                practical learning, leadership development, real estate education
                and building construction services. Our core focus is construction
                and real estate, providing building and infrastructure solutions
                shaped around client needs.
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-muted">
                We value practical knowledge, professional conduct and dependable
                service. We work closely with our clients to understand their goals
                and provide thoughtful solutions that support lasting value.
              </p>

              <div className="mt-10 grid gap-7 sm:grid-cols-2">
                <div className="border-l-2 border-lime pl-5">
                  <ShieldCheck className="h-6 w-6 text-forest" />

                  <h3 className="mt-4 font-display text-lg font-extrabold">
                    Professional standards
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    Professional conduct, dependable service and clear expectations
                    throughout every engagement.
                  </p>
                </div>

                <div className="border-l-2 border-lime pl-5">
                  <Target className="h-6 w-6 text-forest" />

                  <h3 className="mt-4 font-display text-lg font-extrabold">
                    Practical direction
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    Understanding each client's goals and providing thoughtful
                    solutions that support lasting value.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Construction and project portfolio */}
        <section
          id="projects"
          className="scroll-mt-24 bg-[#F5F6FA] px-5 py-24 sm:px-8 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="eyebrow">CONSTRUCTION & PROJECT PORTFOLIO</p>
              <h2 className="section-title mt-5">
                Building with <span className="text-gold-dark">purpose.</span>
              </h2>
              <p className="mt-5 text-sm leading-7 text-muted">
                Explore selected building concepts, architectural visuals and
                construction activities featured in the MIFEB GLOBAL corporate
                brochure. The gallery distinguishes design concepts from site
                activities for clarity.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projectGallery.map((item) => (
                <figure key={item.image} className="group overflow-hidden rounded-2xl bg-white shadow-sm">
                  <div className="aspect-[4/3] overflow-hidden bg-[#E8EAF0]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-5">
                    <span className="text-[10px] font-extrabold uppercase tracking-[.16em] text-gold-dark">{item.type}</span>
                    <h3 className="mt-2 font-display text-base font-extrabold text-forest">{item.title}</h3>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section
          id="team"
          className="scroll-mt-24 bg-white px-5 py-24 sm:px-8 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">THE PEOPLE BEHIND THE WORK</p>
              <h2 className="section-title mt-5">
                Meet the <span className="text-gold-dark">MIFEB GLOBAL team.</span>
              </h2>
              <p className="mt-5 text-sm leading-7 text-muted">
                Our people bring together the experience, ideas and commitment
                that support our construction, real estate and professional
                development work.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member, index) => (
                <article
                  key={`${member.name}-${index}`}
                  className="overflow-hidden rounded-[1.5rem] border border-black/[.07] bg-cream shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft"
                >
                  <div className="grid aspect-[4/4.2] place-items-center overflow-hidden bg-[#E8E2D6]">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-forest/50">
                        <Users className="h-12 w-12" />
                        <span className="text-xs font-bold uppercase tracking-[.16em]">Team photo</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-gold-dark">
                      {member.role}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-extrabold text-forest">
                      {member.name}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted">{member.bio}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 text-center text-xs leading-6 text-muted">
              Replace the sample names, roles, biographies and image paths in the teamMembers array with the approved team information before publishing.
            </p>
          </div>
        </section>

        {/* Graduation and learning milestones */}
        <section className="px-5 py-24 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="eyebrow">GRADUATION & LEARNING MILESTONES</p>
              <h2 className="section-title mt-5">
                Celebrating <span className="text-gold-dark">achievement.</span>
              </h2>
              <p className="mt-5 text-sm leading-7 text-muted">
                Celebrating MIFEB GLOBAL graduands who have completed their
                learning journey. Their achievements reflect dedication,
                personal growth and a commitment to applying the knowledge and
                skills gained.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
              {graduateGallery.map((item) => (
                <div key={item.image} className="overflow-hidden rounded-2xl bg-[#F1F2F6] p-3">
                  <img src={item.image} alt={item.alt} loading="lazy" className="h-64 w-full rounded-xl object-cover object-top" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Offerings */}
        <section
          id="offerings"
          className="scroll-mt-24 bg-[#F1EDE4] px-5 py-24 sm:px-8 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="eyebrow">WHAT WE DO</p>

                <h2 className="section-title mt-5">
                  Four ways to{" "}
                  <span className="text-gold-dark">make progress.</span>
                </h2>
              </div>

              <p className="max-w-sm text-sm leading-7 text-muted">
                Choose the programme or service that matches your goals. Our
                team can help you understand the right next step.
              </p>
            </div>

            <div className="mt-14 grid gap-5 lg:grid-cols-2">
              {offerings.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.id}
                    className="group flex flex-col rounded-[1.7rem] border border-black/[.06] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-9"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-xs font-extrabold tracking-[.2em] text-gold-dark">
                        {item.number} / {item.category}
                      </span>

                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#F6EEDC] text-forest">
                        <Icon className="h-6 w-6" />
                      </span>
                    </div>

                    <h3 className="mt-7 max-w-lg font-display text-2xl font-extrabold leading-tight tracking-[-.04em] sm:text-[1.8rem]">
                      {item.title}
                    </h3>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
                      {item.description}
                    </p>

                    <div className="mt-7 grid grid-cols-2 gap-3 border-y border-black/[.07] py-5">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[.15em] text-muted">
                          Duration
                        </p>

                        <p className="mt-1 text-sm font-bold text-forest">
                          {item.duration}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[.15em] text-muted">
                          Fee / pricing
                        </p>

                        <p className="mt-1 text-sm font-bold text-forest">
                          {item.price}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 grid gap-2 sm:grid-cols-2">
                      {item.points.map((point) => (
                        <div
                          key={point}
                          className="flex items-start gap-2 text-xs leading-5 text-muted"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" />
                          {point}
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-col justify-between gap-4 border-t border-black/[.07] pt-5 sm:flex-row sm:items-center">
                      <p className="max-w-sm text-xs leading-5 text-muted">
                        <strong className="text-forest">For:</strong>{" "}
                        {item.audience}
                      </p>

                      <button
                        onClick={() => {
                          setSelectedService(item.title);
                          goTo("contact");
                        }}
                        className="shrink-0 text-left text-sm font-extrabold text-forest transition group-hover:text-gold-dark"
                      >
                        Enquire now
                        <ArrowUpRight className="ml-1 inline h-4 w-4" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="mt-6 text-xs leading-6 text-muted">
              Programme fees shown are the published totals in the product
              information provided. Confirm current fees, schedules and service
              availability with MIFEB GLOBAL before making payment or
              commitments.
            </p>
          </div>
        </section>

        {/* Process */}
        <section
          id="process"
          className="scroll-mt-24 bg-forest px-5 py-24 text-white sm:px-8 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="eyebrow text-lime">HOW WE WORK</p>

              <h2 className="section-title mt-5 text-white">
                A clear path from{" "}
                <span className="text-lime">interest to action.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/60">
                We start by understanding what you need, then guide you through
                the relevant programme or service arrangements.
              </p>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-4">
              {[
                [
                  "01",
                  "Tell us your goal",
                  "Share what you want to learn, improve, build or achieve."
                ],
                [
                  "02",
                  "Explore the right fit",
                  "We discuss the relevant programme or service and its scope."
                ],
                [
                  "03",
                  "Agree the details",
                  "Confirm fees or quotation, timetable, deliverables and arrangements."
                ],
                [
                  "04",
                  "Move forward",
                  "Proceed with registration or an approved service engagement."
                ]
              ].map(([n, title, desc], i) => (
                <div key={n} className="relative border-t border-white/20 pt-6">
                  <span className="font-display text-4xl font-extrabold tracking-[-.06em] text-lime">
                    {n}
                  </span>

                  <h3 className="mt-5 font-display text-lg font-extrabold">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-white/60">
                    {desc}
                  </p>

                  {i !== 3 && (
                    <MoveUpRight className="absolute right-0 top-7 hidden h-5 w-5 text-white/30 md:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Programme fees */}
        <section className="px-5 py-24 sm:px-8 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="eyebrow">PROGRAMME FEES</p>

              <h2 className="section-title mt-5">
                Straightforward{" "}
                <span className="text-gold-dark">programme pricing.</span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-muted">
                The two individual training programmes have published fees.
                Corporate training and construction projects are priced
                according to agreed requirements.
              </p>
            </div>

            <div className="overflow-hidden rounded-[1.5rem] border border-black/10 bg-white">
              <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-black/10 bg-[#F1EDE4] px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-muted">
                <span>Programme</span>
                <span>Total fee</span>
              </div>

              <div className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-black/[.07] px-6 py-6">
                <div>
                  <p className="font-display font-extrabold">
                    Real Estate & Leadership
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    6 weeks · Application ₦15,000 + training ₦150,000
                  </p>
                </div>

                <p className="font-display text-lg font-extrabold text-forest">
                  ₦165,000
                </p>
              </div>

              <div className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-black/[.07] px-6 py-6">
                <div>
                  <p className="font-display font-extrabold">
                    Professional MBA
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    3 months · Application ₦15,000 + training ₦250,000
                  </p>
                </div>

                <p className="font-display text-lg font-extrabold text-forest">
                  ₦265,000
                </p>
              </div>

              <div className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-black/[.07] px-6 py-6">
                <div>
                  <p className="font-display font-extrabold">
                    Workplace Staff Training
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Customised to organisational requirements
                  </p>
                </div>

                <p className="text-sm font-bold text-forest">
                  By agreement
                </p>
              </div>

              <div className="grid grid-cols-[1fr_auto] items-center gap-4 px-6 py-6">
                <div>
                  <p className="font-display font-extrabold">
                    Construction & Real Estate Development
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Project assessment and quotation
                  </p>
                </div>

                <p className="text-sm font-bold text-forest">
                  Project-based
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section
          id="faq"
          className="scroll-mt-24 bg-white px-5 py-24 sm:px-8 lg:py-28"
        >
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.75fr_1.25fr]">
            <div>
              <p className="eyebrow">HELP & INFORMATION</p>

              <h2 className="section-title mt-5">
                Good questions.{" "}
                <span className="text-gold-dark">Clear answers.</span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-muted">
                Need more detail about a programme or service? Send an enquiry
                and our team can guide you.
              </p>

              <button
                onClick={() => goTo("contact")}
                className="mt-7 text-sm font-extrabold text-forest transition hover:text-gold-dark"
              >
                Ask us a question
                <ArrowUpRight className="ml-1 inline h-4 w-4" />
              </button>
            </div>

            <div className="divide-y divide-black/10 border-y border-black/10">
              {faqs.map((faq, index) => (
                <div key={faq.q} className="py-5">
                  <button
                    className="flex w-full items-center justify-between gap-6 text-left"
                    onClick={() =>
                      setActiveFaq(activeFaq === index ? -1 : index)
                    }
                    aria-expanded={activeFaq === index}
                  >
                    <span className="font-display text-base font-extrabold leading-6">
                      {faq.q}
                    </span>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-muted transition ${
                        activeFaq === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {activeFaq === index && (
                    <p className="max-w-2xl pr-8 pt-4 text-sm leading-7 text-muted">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-24 bg-[#F1EDE4] px-5 py-24 sm:px-8 lg:py-28"
        >
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <p className="eyebrow">LET'S TALK</p>

              <h2 className="section-title mt-5">
                Your next step starts with{" "}
                <span className="text-gold-dark">a conversation.</span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-muted">
                Tell us what you are looking to achieve. Share a few details and
                we will help direct your enquiry to the right offering.
              </p>

              <div className="mt-10 space-y-6">

                {/* Email */}
                <a
                  href="mailto:mifebglobal@gmail.com"
                  className="group flex items-center gap-4"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-forest transition group-hover:bg-gold">
                    <Mail className="h-5 w-5" />
                  </span>

                  <span>
                    <span className="block text-xs text-muted">Email address</span>
                    <span className="block text-sm font-bold text-forest">
                      mifebglobal@gmail.com
                    </span>
                  </span>
                </a>

                {/* Phone */}
                <a
                  href="tel:+2348121771002"
                  className="group flex items-center gap-4"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-forest transition group-hover:bg-gold">
                    <Phone className="h-5 w-5" />
                  </span>

                  <span>
                    <span className="block text-xs text-muted">Phone number</span>
                    <span className="block text-sm font-bold text-forest">
                      08121771002
                    </span>
                  </span>
                </a>

                {/* Office address */}
                <a
                  href="https://www.google.com/maps/search/?api=1&query=No+1+Mifeb+Avenue+by+Berith+Specialist+Hospital+F01+Estate+Kubwa+Abuja+Nigeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-forest transition group-hover:bg-gold">
                    <MapPin className="h-5 w-5" />
                  </span>

                  <span>
                    <span className="block text-xs text-muted">Office address</span>

                    <span className="block max-w-sm text-sm font-bold leading-6 text-forest">
                      No. 1 Mifeb Avenue, by Berith Specialist Hospital, F01 Estate,
                      Kubwa, FCT Abuja, Nigeria.
                    </span>
                  </span>
                </a>

                {/* Social Media Links */}
<div className="pt-3">
  <p className="mb-4 text-xs font-bold uppercase tracking-[.15em] text-muted">
    Connect with us
  </p>

  <div className="flex flex-wrap items-center gap-3">

    <a
      href="https://www.facebook.com/share/1ETB1g399W/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="MIFEB GLOBAL on Facebook"
      className="grid h-11 w-11 place-items-center rounded-xl bg-white text-[#1877F2] shadow-sm transition hover:-translate-y-1 hover:bg-[#1877F2] hover:text-white"
    >
      <Facebook className="h-5 w-5" />
    </a>

    <a
      href="https://www.linkedin.com/company/mifeb-global/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="MIFEB GLOBAL on LinkedIn"
      className="grid h-11 w-11 place-items-center rounded-xl bg-white text-[#0A66C2] shadow-sm transition hover:-translate-y-1 hover:bg-[#0A66C2] hover:text-white"
    >
      <Linkedin className="h-5 w-5" />
    </a>

    <a
      href="https://www.instagram.com/mifebglobal?evlk=M2Z0NzRpZ2tjZDFm"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="MIFEB GLOBAL on Instagram"
      className="grid h-11 w-11 place-items-center rounded-xl bg-white text-[#E4405F] shadow-sm transition hover:-translate-y-1 hover:bg-[#E4405F] hover:text-white"
    >
      <Instagram className="h-5 w-5" />
    </a>

    <a
      href="https://youtube.com/@mifebgroup6214?si=da80TAZxsZG-Qmti"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="MIFEB GLOBAL on YouTube"
      className="grid h-11 w-11 place-items-center rounded-xl bg-white text-[#FF0000] shadow-sm transition hover:-translate-y-1 hover:bg-[#FF0000] hover:text-white"
    >
      <Youtube className="h-5 w-5" />
    </a>

  </div>

  <p className="mt-3 text-xs text-muted">
    Follow MIFEB GLOBAL for updates, opportunities and insights.
  </p>
</div>
              </div>
            </div>

            {/* Enquiry form */}
            <form
              onSubmit={submitEnquiry}
              className="rounded-[1.7rem] bg-white p-7 shadow-soft sm:p-9"
            >
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="eyebrow">ENQUIRY FORM</p>

                  <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-.04em]">
                    How can we help?
                  </h3>
                </div>

                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#F6EEDC] text-forest">
                  <Send className="h-5 w-5" />
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="field-label">
                  Full name
                  <input
                    name="name"
                    required
                    placeholder="Your name"
                    className="field-input"
                  />
                </label>

                <label className="field-label">
                  Email address
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="field-input"
                  />
                </label>
              </div>

              <label className="field-label mt-5">
                I am interested in

                <select
                  name="service"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="field-input"
                >
                  {offerings.map((item) => (
                    <option key={item.id}>{item.title}</option>
                  ))}

                  <option>General enquiry</option>
                </select>
              </label>

              <label className="field-label mt-5">
                Tell us a little about what you need

                <textarea
                  name="message"
                  required
                  rows="4"
                  placeholder="Share your goals, questions or project requirements..."
                  className="field-input resize-y"
                ></textarea>
              </label>

              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center rounded-full bg-forest px-6 py-4 text-sm font-extrabold text-white transition hover:bg-forest2"
              >
                Send enquiry
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>

              {submitted && (
                <p className="mt-4 text-xs leading-5 text-gold-dark">
                  Your email application should open with the enquiry details.
                  If it does not, contact MIFEB GLOBAL directly using the
                  contact details provided.
                </p>
              )}

              <p className="mt-4 text-center text-[11px] leading-5 text-muted">
                Your details are used to respond to this enquiry. Do not
                include confidential financial or personal information.
              </p>
            </form>
          </div>
        </section>

        {/* Call to action */}
        <section className="bg-lime px-5 py-14 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.2em] text-forest/60">
                LET'S BUILD AND GROW TOGETHER
              </p>

              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-.05em] text-forest sm:text-4xl">
                Let's make your dream home and professional development goals a reality. Contact us today.
              </h2>
            </div>

            <button
              onClick={() => goTo("contact")}
              className="rounded-full bg-forest px-7 py-4 text-sm font-extrabold text-white transition hover:bg-forest2"
            >
              Speak with MIFEB GLOBAL
              <ArrowUpRight className="ml-2 inline h-4 w-4" />
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-forest px-5 py-12 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row">

          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="MIFEB GLOBAL Logo"
                className="h-12 w-12 rounded-xl object-contain"
              />

              <span className="font-display text-lg font-extrabold tracking-[-.05em]">
                MIFEB GLOBAL
              </span>
            </div>

            <p className="mt-5 text-sm leading-7 text-white/55">
              Impacting our world through construction, knowledge building and
              professional development services. We provide building,
              infrastructure and real estate solutions while helping people
              and organisations strengthen their capabilities.
            </p>

            <div className="mt-6 space-y-3 text-sm text-white/70">
              <a
                href="mailto:mifebglobal@gmail.com"
                className="flex items-center gap-2 transition hover:text-gold"
              >
                <Mail className="h-4 w-4 text-gold" />
                mifebglobal@gmail.com
              </a>

              <a
                href="tel:+2348121771002"
                className="flex items-center gap-2 transition hover:text-gold"
              >
                <Phone className="h-4 w-4 text-gold" />
                08121771002
              </a>
            </div>

            <div className="mt-7">
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-lime">Follow MIFEB GLOBAL</p>
              <div className="mt-4 flex items-center gap-3">
                {socialLinks.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`MIFEB GLOBAL on ${name}`}
                    title={name}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/75 transition hover:border-gold hover:bg-gold hover:text-forest"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-12 sm:gap-20">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-lime">
                Explore
              </p>

              <div className="mt-5 space-y-3 text-sm text-white/65">
                {["about", "projects", "team", "offerings", "process", "faq"].map((x) => (
                  <button
                    key={x}
                    onClick={() => goTo(x)}
                    className="block capitalize transition hover:text-white"
                  >
                    {x === "faq" ? "FAQs" : x === "projects" ? "Projects" : x}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-lime">
                Our offerings
              </p>

              <div className="mt-5 space-y-3 text-sm text-white/65">
                {offerings.map((x) => (
                  <button
                    key={x.id}
                    onClick={() => goTo("offerings")}
                    className="block text-left transition hover:text-white"
                  >
                    {x.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <span>
            © {new Date().getFullYear()} MIFEB GLOBAL. All rights reserved.
          </span>

          <span>Empowering Creative Leaders</span>
        </div>
      </footer>

      {/* Floating WhatsApp contact button */}
      <a
        href="https://wa.me/2348121771002?text=Hello%20MIFEB%20GLOBAL%2C%20I%20would%20like%20to%20make%20an%20enquiry."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Connect with MIFEB GLOBAL on WhatsApp"
        className="fixed bottom-5 right-5 z-[110] inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-extrabold text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#1fbd5b] focus:outline-none focus:ring-4 focus:ring-[#25D366]/30 sm:bottom-7 sm:right-7 sm:px-5 sm:py-4"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>Connect with us</span>
      </a>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
