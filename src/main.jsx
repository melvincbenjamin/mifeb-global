import React, { useEffect, useState } from "react";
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
  ChevronLeft,
  ChevronRight,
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

const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/share/1ETB1g399W/", icon: Facebook },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/mifeb-global/", icon: Linkedin },
  { name: "Instagram", href: "https://www.instagram.com/mifebglobal?evlk=M2Z0NzRpZ2tjZDFm", icon: Instagram },
  { name: "YouTube", href: "https://youtube.com/@mifebgroup6214?si=da80TAZxsZG-Qmti", icon: Youtube }
];

const projectGallery = [
  { image: "/images/mifeb/project-house-front.jpg", title: "Residential building concept", type: "Architectural design" },
  { image: "/images/mifeb/project-house-front-2.jpg", title: "Residential building concept", type: "Architectural design" },
  { image: "/images/mifeb/project-residential-design-1.jpg", title: "Residential property design", type: "Architectural design" },
  { image: "/images/mifeb/houseDesign.jpg", title: "House design concept", type: "Architectural design" },
  { image: "/images/mifeb/project-residential-design-3.jpg", title: "Residential exterior concept", type: "Architectural design" },
  { image: "/images/mifeb/project-site-survey.jpg", title: "Site survey and assessment", type: "Construction activity" },
  { image: "/images/mifeb/project-construction-worker.jpg", title: "On-site construction work", type: "Construction activity" },
  { image: "/images/mifeb/project-building-site.jpg", title: "Building under construction", type: "Construction activity" },
  { image: "/images/mifeb/project-site-materials.jpg", title: "Construction site operations", type: "Construction activity" }
];

const graduateGallery = [
  { image: "/images/mifeb/graduate-portrait-1.jpg", alt: "MIFEB GLOBAL graduate at a graduation ceremony" },
  { image: "/images/mifeb/graduate-portrait-2.jpg", alt: "MIFEB GLOBAL graduate holding a certificate" },
  { image: "/images/mifeb/graduate-event-3.jpg", alt: "MIFEB GLOBAL graduate in graduation attire" },
  { image: "/images/mifeb/graduate-event-1.jpg", alt: "MIFEB GLOBAL graduation presentation" },
  { image: "/images/mifeb/graduate-event-2.jpg", alt: "MIFEB GLOBAL graduation event" },
  { image: "/images/mifeb/graduate-event-4.jpg", alt: "MIFEB GLOBAL graduation event" },
  { image: "/images/mifeb/graduate-event-5.jpg", alt: "MIFEB GLOBAL graduation event" },
  { image: "/images/mifeb/graduate-event-6.jpg", alt: "MIFEB GLOBAL graduation event" },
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


function AutoSlideshow({ images, className = "", imageClassName = "h-full w-full object-cover", interval = 4500 }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!images || images.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, interval);
    return () => window.clearInterval(timer);
  }, [images.length, interval]);

  if (!images || images.length === 0) return null;

  const showPrevious = () =>
    setActiveIndex((current) => (current - 1 + images.length) % images.length);
  const showNext = () =>
    setActiveIndex((current) => (current + 1) % images.length);

  return (
    <div className={`group relative overflow-hidden ${className}`}>
      {images.map((item, index) => (
        <img
          key={`${item.src}-${index}`}
          src={`${item.src}?v=3`}
          alt={item.alt || "MIFEB GLOBAL"}
          loading={index === 0 ? "eager" : "lazy"}
          className={`${imageClassName} absolute inset-0 transition-opacity duration-700 ${
            index === activeIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white opacity-100 backdrop-blur transition hover:bg-black/70 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white opacity-100 backdrop-blur transition hover:bg-black/70 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="absolute bottom-3 left-0 right-0 z-10 flex justify-center gap-2">
            {images.map((item, index) => (
              <button
                key={`dot-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex ? "w-6 bg-white" : "w-2 bg-white/60 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

const foundationInitiatives = [
  {
    title: "Youth Professional Skills Development and Empowerment",
    text: "One of our major commitments is sponsoring and supporting professional skills training for young people, particularly those from disadvantaged and underserved backgrounds. Through our professional training initiatives, we seek to provide access to practical, industry-relevant skills in construction, civil engineering, electrical engineering, solar installation, ICT, fashion designing, media production, entrepreneurship, hospitality, furniture production and other technical and vocational fields. By supporting professional training, we aim to bridge the gap between education and employability, reduce youth unemployment, encourage entrepreneurship and create opportunities for sustainable livelihoods. Our vision is to see young people transformed from job seekers into skilled professionals, entrepreneurs, employers and contributors to national development."
  },
  {
    title: "Educational Support and Academic Development",
    text: "We promote access to education through free educational workshops, seminars, learning opportunities and other initiatives designed to encourage academic excellence, personal development and lifelong learning."
  },
  {
    title: "Sustainable Development Goals (SDGs) Awareness",
    text: "We organise and support community education and awareness programmes on the United Nations Sustainable Development Goals (SDGs), encouraging individuals and communities to embrace sustainable practices and participate in addressing social, economic and environmental challenges."
  },
  {
    title: "Community Outreach and Humanitarian Support",
    text: "We extend compassion and support to vulnerable populations through outreach programmes targeting underprivileged individuals, disadvantaged families and less-privileged homes. Our interventions are driven by the belief that everyone deserves dignity, care and an opportunity for a better life."
  },
  {
    title: "Leadership, Mentorship and Personal Development",
    text: "We encourage positive leadership, responsible citizenship, entrepreneurship and personal growth by creating opportunities for young people to develop their confidence, discover their potential and become agents of positive change."
  }
];

const professionalPrograms = [
  { number: 1, title: "Construction and Building Design Services", kind: "Professional service", duration: "Project-based", registration: "By consultation", training: "By quotation" },
  { number: 2, title: "Real Estate Development Services", kind: "Professional service", duration: "Project-based", registration: "By consultation", training: "By quotation" },
  { number: 3, title: "Real Estate and Leadership Development Training", kind: "Professional training", duration: "Confirm with the Foundation", registration: "Contact for details", training: "Contact for details" },
  { number: 4, title: "MBA Professional Training", kind: "Professional training", duration: "Confirm with the Foundation", registration: "Contact for details", training: "Contact for details" },
  { number: 5, title: "Workplace Staff Training", kind: "Professional training", duration: "By arrangement", registration: "By consultation", training: "By consultation" },
  { number: 6, title: "Forklift Driving and Operation Department", kind: "Technical department", duration: "1 month", registration: "₦15,000", training: "₦250,000" },
  { number: 7, title: "Civil Engineering and Architecture Department", kind: "Technical department", duration: "6 months", registration: "₦15,000", training: "₦350,000" },
  { number: 8, title: "Solar Installation and Electrical Engineering Department", kind: "Technical department", duration: "6 months", registration: "₦15,000", training: "₦350,000" },
  { number: 9, title: "Plumbing and Pipe Fittings Department", kind: "Technical department", duration: "6 months", registration: "₦15,000", training: "₦350,000" },
  { number: 10, title: "Furniture and Carpentry Department", kind: "Technical department", duration: "6 months", registration: "₦15,000", training: "₦350,000" },
  { number: 11, title: "Media and Videography Department", kind: "Technical department", duration: "6 months", registration: "₦15,000", training: "₦350,000" },
  { number: 12, title: "Information Communication Technology (ICT) Department", kind: "Technical department", duration: "6 months", registration: "₦15,000", training: "₦350,000" },
  { number: 13, title: "Fashion Designing and Tailoring Department", kind: "Technical department", duration: "6 months", registration: "₦15,000", training: "₦350,000" },
  { number: 14, title: "Leather Work (Shoes and Bags) Department", kind: "Technical department", duration: "6 months", registration: "₦15,000", training: "₦350,000" },
  { number: 15, title: "Catering and Hospitality Department", kind: "Technical department", duration: "6 months", registration: "₦15,000", training: "₦350,000" },
  { number: 16, title: "Cosmetology and Hairdressing Department", kind: "Technical department", duration: "6 months", registration: "₦15,000", training: "₦350,000" },
  { number: 17, title: "Vehicle Body Building / Auto Mechanic Department", kind: "Technical department", duration: "6 months", registration: "₦15,000", training: "₦350,000" },
  { number: 18, title: "Welding and Fabrication Department", kind: "Technical department", duration: "6 months", registration: "₦15,000", training: "₦350,000" },
  { number: 19, title: "GSM Repair Department", kind: "Technical department", duration: "Confirm with the Foundation", registration: "Confirm with the Foundation", training: "Confirm with the Foundation" }
];


function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [selectedService, setSelectedService] = useState(
    "Real Estate & Leadership Development"
  );
  const [submitted, setSubmitted] = useState(false);
  const [showFullBio, setShowFullBio] = useState(false);
  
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
    const fields = [
      ["Applicant Full name", "applicantName"],
      ["Applicant Phone no", "applicantPhone"],
      ["Email", "email"],
      ["Gender", "gender"],
      ["Date of birth", "dateOfBirth"],
      ["Home Address", "homeAddress"],
      ["State of Residence", "state"],
      ["Country of Residence", "country"],
      ["Parents/Guardians Name", "guardianName"],
      ["Parents/Guardians Phone number", "guardianPhone"],
      ["How did you hear about us?", "heardAboutUs"],
      ["Referral Name & Phone no", "referralDetails"],
      ["I am interested in", "service"],
      ["Tell us a little about what you need", "message"],
    ];

    const details = fields
      .map(([label, key]) => `${label}: ${form.get(key) || "Not provided"}`)
      .join("\n");

    const service = form.get("service");
    const subject = encodeURIComponent(`Registration & Booking: ${service}`);
    const body = encodeURIComponent(
      `REGISTRATION & BOOKING FORM\n\n${details}`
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
            Construction. Real Estate. Professional Training. Youth Empowerment.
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
            {["home", "about", "projects", "trainings", "foundation", "offerings", "process", "faq"].map((item) => (
              <button
                key={item}
                onClick={() => goTo(item)}
                className="nav-link"
              >
                {item === "faq" ? "FAQs" : item === "projects" ? "Projects" : item === "trainings" ? "Trainings" : item === "foundation" ? "Foundation" : item}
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
            {["home", "about", "projects", "trainings", "foundation", "offerings", "process", "faq", "contact"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => goTo(item)}
                  className="block w-full border-b border-black/5 py-3 text-left text-sm font-semibold capitalize text-forest"
                >
                  {item === "faq" ? "FAQs" : item === "projects" ? "Projects" : item === "trainings" ? "Professional Trainings" : item === "foundation" ? "Michael Kevin Foundation" : item}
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
  <div className="relative min-h-[620px] overflow-hidden rounded-[2rem] border border-white/10 bg-navy-light shadow-2xl sm:min-h-[680px]">

    {/* Static CEO image */}
    <img
      src="/images/kevin2.jpeg"
      alt="Engr. Michael Kevin Ifebuche"
      className="absolute inset-0 h-full w-full object-cover object-center"
    />

    {/* Border overlay */}
    <div className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />

    {/* CEO biography */}
    <div className="absolute bottom-0 left-0 right-0 z-10 p-5 sm:p-7">

      <p className="text-[10px] font-bold uppercase tracking-[.25em] text-lime sm:text-xs">
        About the CEO
      </p>

      <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-[-.03em] text-white sm:text-3xl">
        Engr. Michael Kevin Ifebuche
      </h3>

      <p className="mt-2 text-[10px] font-semibold uppercase leading-relaxed tracking-wide text-lime sm:text-xs">
        Business Leader | Engineer | Entrepreneur | Visionary
      </p>

      <div className="mt-3 max-w-lg space-y-2 text-[11px] leading-[1.6] text-white/90 sm:text-xs">

        <p>
          A Civil Engineering professional, entrepreneur, and Real Estate and Leadership Expert passionate about business development, professional excellence, and transformational leadership.
        </p>

        {showFullBio && (
          <>
            <p>
              Through MIFEB GLOBAL, he champions professional development, recruitment, skills development, quality assurance, and human capital advancement.
            </p>

            <p>
              Driven by a vision for meaningful impact and sustainable development, he believes in knowledge, innovation, strategic thinking, and purposeful leadership.
            </p>
          </>
        )}

      </div>

      <button
        type="button"
        onClick={() => setShowFullBio((prev) => !prev)}
        aria-expanded={showFullBio}
        className="mt-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-lime transition-colors hover:text-white sm:text-xs"
      >
        {showFullBio ? "View Less" : "View More"}
        <span>{showFullBio ? "↑" : "→"}</span>
      </button>

      <p className="mt-4 text-[10px] font-extrabold uppercase tracking-[.18em] text-lime sm:text-xs">
        "Empowering Creative Leaders."
      </p>

    </div>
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

            <div className="mt-12 grid gap-8 lg:grid-cols-[1.25fr_.75fr] lg:items-center">
              <AutoSlideshow
                images={projectGallery.map((item) => ({ src: item.image, alt: item.title }))}
                className="aspect-[4/3] rounded-[1.7rem] bg-[#E8EAF0] shadow-lg"
                imageClassName="h-full w-full object-cover"
                interval={4200}
              />
              <div className="rounded-[1.7rem] bg-white p-7 shadow-sm sm:p-9">
                <p className="eyebrow">PROJECT HIGHLIGHTS</p>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-forest">Ideas, design and construction in progress.</h3>
                <p className="mt-4 text-sm leading-7 text-muted">
                  Browse selected building concepts, architectural visuals and construction activities featured in the MIFEB GLOBAL portfolio. Use the arrows or slide indicators to move through the images, or let the slideshow play automatically.
                </p>
              </div>
            </div>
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
            <div className="mt-12">
              <AutoSlideshow
                images={graduateGallery.map((item) => ({ src: item.image, alt: item.alt }))}
                className="mx-auto aspect-[16/9] max-w-5xl rounded-[1.7rem] bg-[#F1F2F6] shadow-lg sm:aspect-[2/1]"
                imageClassName="h-full w-full object-contain bg-[#F1F2F6]"
                interval={4000}
              />
            </div>
          </div>
        </section>

        {/* Professional trainings and services */}
        <section
          id="trainings"
          className="scroll-mt-24 bg-[#F4F1E9] px-5 py-24 sm:px-8 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="relative overflow-hidden rounded-[2rem] bg-forest px-7 py-10 text-white shadow-xl sm:px-10 sm:py-12 lg:px-14">
              <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
              <div className="absolute -right-5 -top-12 h-52 w-52 rounded-full border border-gold/25" />
              <div className="relative max-w-3xl">
                <span className="inline-flex items-center rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[.2em] text-lime">
                  Skills • Professional Growth • Project Services
                </span>
                <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-[-.04em] sm:text-4xl lg:text-5xl">
                  PROFESSIONAL TRAININGS <span className="text-lime">& SERVICES</span>
                </h2>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                  Build practical skills, advance your career and access professional services through MIFEB GLOBAL. Explore our programmes and technical departments below.
                </p>
                <p className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-lime sm:text-sm">
                  <span className="h-2 w-2 rounded-full bg-lime" />
                  We offer internationally recognized certifications.
                </p>
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">EXPLORE OUR PROGRAMMES</p>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-forest sm:text-3xl">Find the right path for your goals.</h3>
              </div>
              <p className="max-w-xl text-xs leading-6 text-muted">
                Select a programme to enquire about admission, fees, training schedules and requirements.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {professionalPrograms.map((program) => (
                <article
                  key={program.number}
                  className="group relative flex flex-col overflow-hidden rounded-[1.4rem] border border-forest/10 bg-white p-6 shadow-[0_8px_30px_rgba(20,50,40,0.06)] transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_18px_40px_rgba(20,50,40,0.12)]"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-forest via-gold to-lime" />
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-3xl font-extrabold tracking-tight text-gold-dark">{String(program.number).padStart(2, "0")}</span>
                    <span className="rounded-full bg-[#EAF0EB] px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[.12em] text-forest">{program.kind}</span>
                  </div>
                  <h4 className="mt-5 min-h-[3.5rem] font-display text-lg font-extrabold leading-snug text-forest">{program.title}</h4>
                  <div className="mt-6 space-y-3 rounded-xl bg-[#F7F8F5] p-4 text-xs">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-muted">Duration</span>
                      <strong className="text-right text-forest">{program.duration}</strong>
                    </div>
                    <div className="h-px bg-forest/10" />
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-muted">Registration fee</span>
                      <strong className="text-right text-forest">{program.registration}</strong>
                    </div>
                    <div className="h-px bg-forest/10" />
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-muted">Training fee</span>
                      <strong className="text-right text-forest">{program.training}</strong>
                    </div>
                  </div>
                  <button
                    onClick={() => { setSelectedService(program.title); goTo("contact"); }}
                    className="mt-6 inline-flex items-center justify-between gap-2 border-t border-forest/10 pt-4 text-left text-xs font-extrabold uppercase tracking-wide text-forest transition hover:text-gold-dark"
                  >
                    Enquire about programme <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </button>
                </article>
              ))}
            </div>

            <div className="mt-9 grid gap-4 rounded-2xl border border-gold/30 bg-white p-6 shadow-sm sm:grid-cols-3 sm:p-7">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-gold-dark">Forklift • No. 06</p>
                <p className="mt-2 text-sm font-bold text-forest">1 month</p>
                <p className="mt-1 text-xs text-muted">₦15,000 registration · ₦250,000 training</p>
              </div>
              <div className="border-y border-forest/10 py-4 sm:border-x sm:border-y-0 sm:px-6 sm:py-0">
                <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-gold-dark">Departments • Nos. 07–18</p>
                <p className="mt-2 text-sm font-bold text-forest">6 months</p>
                <p className="mt-1 text-xs text-muted">₦15,000 registration · ₦350,000 training</p>
              </div>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-gold-dark">GSM Repair • No. 19</p>
                <p className="mt-2 text-sm font-bold text-forest">Details on request</p>
                <p className="mt-1 text-xs text-muted">Please confirm duration and fees with the Foundation.</p>
              </div>
            </div>
            <p className="mt-5 text-xs leading-6 text-muted">
              Fees and durations for programmes 1–5 were not specified in the supplied details. Please contact MIFEB GLOBAL for confirmation. Programme schedules, certification arrangements and admission requirements should also be confirmed before registration.
            </p>
          </div>
        </section>

        {/* Michael Kevin Foundation */}
        <section
          id="foundation"
          className="scroll-mt-24 bg-forest px-5 py-24 text-white sm:px-8 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-12">
              <figure className="mx-auto max-w-5xl overflow-hidden rounded-[1.7rem] border border-white/15 bg-white/5 shadow-2xl">
                <img
                  src="/images/mifeb/michael-kevin-foundation-community.jpg"
                  alt="The Michael Kevin Foundation team engaging with school children during a community education outreach"
                  className="block aspect-[16/9] w-full object-cover object-center sm:aspect-[2/1]"
                  loading="lazy"
                />
              </figure>
              <p className="mt-3 text-center text-xs tracking-wide text-white/55">
                Empowering young people through education, skills development and community outreach
              </p>
            </div>
            <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <p className="eyebrow text-lime">THE MICHAEL KEVIN FOUNDATION</p>
                <h2 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-[-.05em] sm:text-5xl">
                  Empowering <span className="text-lime">Creative Leaders.</span>
                </h2>
                <p className="mt-6 text-sm leading-7 text-white/70">
                  A grassroots, Christian-based, non-governmental organisation committed to empowering young people, supporting education, promoting human development and transforming underserved communities through sustainable initiatives.
                </p>
                <div className="mt-8 rounded-2xl border border-white/15 bg-white/[.06] p-6">
                  <p className="text-xs font-extrabold uppercase tracking-[.18em] text-lime">Our vision</p>
                  <p className="mt-3 text-sm leading-7 text-white/80">
                    To empower a generation of educated, skilled, innovative and responsible individuals who contribute meaningfully to sustainable community and national development.
                  </p>
                  <p className="mt-6 text-xs font-extrabold uppercase tracking-[.18em] text-lime">Our mission</p>
                  <p className="mt-3 text-sm leading-7 text-white/80">
                    To empower young people and underserved communities through education, professional skills development, leadership training, humanitarian outreach and sustainable development initiatives.
                  </p>
                </div>
                <div className="mt-8">
                  <p className="text-xs font-extrabold uppercase tracking-[.18em] text-lime">Founder / President</p>
                  <h3 className="mt-2 font-display text-xl font-extrabold">Engr. Michael Kevin Ifebuche</h3>
                  <p className="mt-1 text-xs text-white/60">The Michael Kevin Foundation</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-extrabold uppercase tracking-[.18em] text-lime">About the Foundation</p>
                <p className="mt-4 text-sm leading-7 text-white/75">
                  Founded on the principles of compassion, service, integrity and equal opportunity, the Foundation believes that every young person deserves access to quality education, practical skills, mentorship and opportunities that can help them achieve their full potential.
                </p>
                <h3 className="mt-10 font-display text-2xl font-extrabold">Our core initiatives</h3>
                <div className="mt-6 space-y-4">
                  {foundationInitiatives.map((initiative, index) => (
                    <article key={initiative.title} className="rounded-2xl border border-white/10 bg-white/[.05] p-5">
                      <div className="flex gap-4">
                        <span className="font-display text-xl font-extrabold text-lime">{String(index + 1).padStart(2, "0")}</span>
                        <div>
                          <h4 className="font-display text-base font-extrabold">{initiative.title}</h4>
                          <p className="mt-2 text-xs leading-6 text-white/65">{initiative.text}</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-16 grid gap-8 border-t border-white/15 pt-12 lg:grid-cols-2">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[.18em] text-lime">Our commitment to professional skills sponsorship</p>
                <p className="mt-4 text-sm leading-7 text-white/70">
                  The Michael Kevin Foundation recognises that talent is everywhere, but opportunities are not always accessible to everyone. Many young people possess the desire and ability to succeed but lack the financial resources to acquire professional and technical skills. To address this challenge, the Foundation is committed to sponsoring, facilitating and supporting professional skills training for deserving youths. Through partnerships with training institutions, corporate organisations, philanthropists and development agencies, we seek to make quality vocational and professional training more accessible.
                </p>
                <p className="mt-4 text-sm leading-7 text-white/70">
                  We welcome individuals and organisations willing to sponsor trainees, provide training equipment, offer scholarships, facilitate internships, support practical learning and create employment opportunities for our beneficiaries. We believe that investing in skills development is investing in the future of our communities.
                </p>
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[.18em] text-lime">Partnership and support</p>
                <p className="mt-4 text-sm leading-7 text-white/70">
                  Transforming communities requires collective responsibility. We recognise that sustainable impact cannot be achieved in isolation. The Michael Kevin Foundation therefore invites corporate organisations and private companies, international development organisations and NGOs, government agencies and public institutions, philanthropists and charitable individuals, educational and professional training institutions, faith-based organisations and community leaders, and local and international development partners.
                </p>
                <p className="mt-4 text-sm leading-7 text-white/70">
                  We welcome financial sponsorships, scholarship opportunities, technical support, training materials, equipment donations, institutional collaborations, mentorship programmes and other forms of strategic partnerships. Your support can help a young person acquire a valuable skill, secure employment, establish a business and become a source of positive change within their community.
                </p>
              </div>
            </div>

            <div className="mt-12 rounded-[1.7rem] bg-lime p-7 text-forest sm:p-10">
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-forest/60">Join us in creating lasting impact</p>
              <h3 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">
                One individual. One skill. One community at a time.
              </h3>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-forest/75">
                Changing one life can positively influence an entire family, community and generation. Partner with us, support our initiatives, sponsor a young person or participate in our empowerment programmes. Together, we can create opportunities, restore hope and build a more sustainable future.
              </p>
              <button onClick={() => { setSelectedService("Michael Kevin Foundation partnership and sponsorship"); goTo("contact"); }} className="mt-6 rounded-full bg-forest px-6 py-3 text-sm font-extrabold text-white transition hover:bg-forest2">
                Partner with the Foundation <ArrowUpRight className="ml-2 inline h-4 w-4" />
              </button>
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

            <div className="mt-16 border-t border-black/10 pt-10">
              <div className="max-w-3xl">
                <p className="eyebrow">PROFESSIONAL TRAININGS AND SERVICES</p>
                <h3 className="mt-4 font-display text-2xl font-extrabold tracking-[-.04em] text-forest sm:text-3xl">
                  More ways to build, learn and grow.
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  Explore these additional services and programmes offered by MIFEB GLOBAL.
                </p>
              </div>
              <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                {[
                  "Construction and Building Design Services",
                  "Real Estate Development Services",
                  "Real Estate and Leadership Development Training",
                  "MBA Professional Training",
                  "Workplace Staff Training"
                ].map((title, index) => (
                  <button
                    key={title}
                    type="button"
                    onClick={() => { setSelectedService(title); goTo("contact"); }}
                    className="group flex min-h-44 flex-col rounded-2xl border border-black/[.07] bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
                  >
                    <span className="font-display text-2xl font-extrabold text-gold-dark">{String(index + 1).padStart(2, "0")}</span>
                    <span className="mt-5 text-sm font-extrabold leading-6 text-forest">{title}</span>
                    <span className="mt-auto pt-4 text-xs font-bold text-gold-dark">Enquire now <ArrowUpRight className="ml-1 inline h-3.5 w-3.5 transition group-hover:translate-x-1" /></span>
                  </button>
                ))}
              </div>
            </div>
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

            {/* Registration & booking form */}
            <form
              onSubmit={submitEnquiry}
              className="rounded-[1.7rem] bg-white p-7 shadow-soft sm:p-9"
            >
              <div className="mb-8 flex items-center justify-between gap-4">
                <div>
                  <p className="eyebrow">REGISTRATION & BOOKING FORM</p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-.04em]">
                    Complete your application
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    Fill in your details and select the programme or service you are interested in.
                  </p>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#F6EEDC] text-forest">
                  <Send className="h-5 w-5" />
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="field-label">
                  Applicant Full name
                  <input name="applicantName" type="text" required autoComplete="name" placeholder="Enter your full name" className="field-input" />
                </label>

                <label className="field-label">
                  Applicant Phone no
                  <input name="applicantPhone" type="tel" required autoComplete="tel" placeholder="e.g. 08012345678" className="field-input" />
                </label>

                <label className="field-label">
                  Email
                  <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="field-input" />
                </label>

                <label className="field-label">
                  Gender
                  <select name="gender" required defaultValue="" className="field-input">
                    <option value="" disabled>Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </label>

                <label className="field-label">
                  Date of birth
                  <input name="dateOfBirth" type="date" required autoComplete="bday" className="field-input" />
                </label>

                <label className="field-label">
                  State of Residence
                  <input name="state" type="text" required placeholder="Enter your state" autoComplete="address-level1" className="field-input" />
                </label>

                <label className="field-label sm:col-span-2">
                  Home Address
                  <textarea name="homeAddress" required rows="2" autoComplete="street-address" placeholder="Enter your residential address" className="field-input resize-y"></textarea>
                </label>

                <label className="field-label">
                  Country of Residence
                  <input name="country" type="text" required defaultValue="Nigeria" autoComplete="country-name" placeholder="Enter your country" className="field-input" />
                </label>

                <label className="field-label">
                  Parents/Guardians Name
                  <input name="guardianName" type="text" placeholder="Enter parent/guardian name (if applicable)" className="field-input" />
                </label>

                <label className="field-label">
                  Parents/Guardians Phone number
                  <input name="guardianPhone" type="tel" placeholder="Enter parent/guardian phone (if applicable)" className="field-input" />
                </label>

                <label className="field-label">
                  How did you hear about us?
                  <select name="heardAboutUs" required defaultValue="" className="field-input">
                    <option value="" disabled>Select an option</option>
                    <option>Social media</option>
                    <option>Google / Internet search</option>
                    <option>Friend or family</option>
                    <option>Referral</option>
                    <option>Event / Seminar</option>
                    <option>Flyer / Advertisement</option>
                    <option>Other</option>
                  </select>
                </label>

                <label className="field-label sm:col-span-2">
                  Referral Name & Phone no
                  <input name="referralDetails" type="text" placeholder="Enter referrer's name and phone number (if applicable)" className="field-input" />
                </label>
              </div>

              <label className="field-label mt-5">
                I am interested in
                <select
                  name="service"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  required
                  className="field-input"
                >
                  {offerings.map((item) => (
                    <option key={item.id}>{item.title}</option>
                  ))}
                  {professionalPrograms.map((program) => (
                    <option key={`program-${program.number}`}>{program.title}</option>
                  ))}
                  <option>Michael Kevin Foundation partnership and sponsorship</option>
                  <option>General enquiry</option>
                </select>
              </label>

              <label className="field-label mt-5">
                Tell us a little about what you need
                <textarea name="message" required rows="4" placeholder="Share your goals, questions or project requirements..." className="field-input resize-y"></textarea>
              </label>

              <button type="submit" className="mt-6 flex w-full items-center justify-center rounded-full bg-forest px-6 py-4 text-sm font-extrabold text-white transition hover:bg-forest2">
                Submit registration
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>

              {submitted && (
                <p className="mt-4 text-xs leading-5 text-gold-dark">
                  Your email application should open with your registration details.
                  Please send the email to complete your submission. If it does not
                  open, contact MIFEB GLOBAL directly.
                </p>
              )}

              <p className="mt-4 text-center text-[11px] leading-5 text-muted">
                Your information will be used to process your registration or booking
                and respond to your enquiry. Please provide accurate details.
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
                src={logo2}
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
                {["about", "projects", "trainings", "foundation", "offerings", "process", "faq"].map((x) => (
                  <button
                    key={x}
                    onClick={() => goTo(x)}
                    className="block capitalize transition hover:text-white"
                  >
                    {x === "faq" ? "FAQs" : x === "projects" ? "Projects" : x === "trainings" ? "Professional Trainings" : x === "foundation" ? "Michael Kevin Foundation" : x}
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
            © {new Date().getFullYear()} MIFEB GLOBAL & The Michael Kevin Foundation. All rights reserved.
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