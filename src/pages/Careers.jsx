import { useEffect, useRef, useState } from "react";
import {
  FaArrowRight,
  FaBriefcase,
  FaBullhorn,
  FaChartLine,
  FaCheckCircle,
  FaCode,
  FaEnvelope,
  FaGlobe,
  FaGraduationCap,
  FaHandshake,
  FaLaptopCode,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaRobot,
  FaShieldAlt,
  FaTimes,
  FaUsers,
  FaVideo,
} from "react-icons/fa";
import { EMAILJS_TEMPLATES, sendEmail } from "../utils/emailService";
import { validateField, validateForm } from "../utils/formValidation";
import "./Careers.scss";

const STATUS_AUTO_DISMISS_MS = 6000;

const CURRENT_STATUS_OPTIONS = [
  "Final Year Student",
  "Recent Graduate",
  "Experienced Professional",
];

const PREFERRED_ROLE_OPTIONS = [
  "Web App Development",
  "Mobile App Development",
  "UI/UX Design",
  "Data Science & AI",
  "Digital Marketing",
  "Business Development",
  "Other",
];

const ROLE_CATEGORIES = [
  {
    id: "all",
    label: "All Roles",
    vacancies: 17,
    subtitle: "All Open Tracks",
  },
  {
    id: "technical",
    label: "Technical Roles",
    vacancies: 10,
    subtitle: "Computer Science / IT",
  },
  {
    id: "business",
    label: "Business Roles",
    vacancies: 5,
    subtitle: "Growth & Operations",
  },
  {
    id: "creative",
    label: "Creative Roles",
    vacancies: 2,
    subtitle: "Media & Production",
  },
];

const JOBS = [
  {
    id: "programming-software",
    category: "technical",
    categoryLabel: "Technical Roles",
    department: "Computer Science / IT",
    title: "Programming (Software)",
    preferredRole: "Other",
    icon: "code",
    eligibility: "Final Year Students & Recent Graduates",
    location: "Banepa, Nepal",
    summary:
      "Build reliable software systems, write clean and maintainable code, and collaborate with engineers on real-world products.",
    highlights: [
      "Strong fundamentals in programming, data structures, and problem-solving",
      "Hands-on coding in Python, Java, C/C++, JavaScript, or similar languages",
      "Collaborate on architecture, debugging, testing, and code reviews",
    ],
  },
  {
    id: "data-science-ml",
    category: "technical",
    categoryLabel: "Technical Roles",
    department: "Computer Science / IT",
    title: "Data Science & ML (Machine Learning)",
    preferredRole: "Data Science & AI",
    icon: "ml",
    eligibility: "Final Year Students & Recent Graduates",
    location: "Banepa, Nepal",
    summary:
      "Analyze datasets, train and evaluate machine learning models, and turn data-driven insights into intelligent features.",
    highlights: [
      "Familiarity with Python, NumPy, Pandas, scikit-learn, or deep learning tools",
      "Data preprocessing, feature engineering, model training, and evaluation",
      "Interest in applied AI, predictive analytics, and automation",
    ],
  },
  {
    id: "web-app-development",
    category: "technical",
    categoryLabel: "Technical Roles",
    department: "Computer Science / IT",
    title: "Web App Development",
    preferredRole: "Web App Development",
    icon: "web",
    eligibility: "Final Year Students & Recent Graduates",
    location: "Banepa, Nepal",
    summary:
      "Design and develop responsive, modern web applications with clean UI/UX, APIs, and scalable frontend/backend architecture.",
    highlights: [
      "Experience with HTML, CSS/SCSS, JavaScript, React, or modern web frameworks",
      "Understanding of REST APIs, databases, and responsive design",
      "Passion for fast, accessible, and user-friendly web experiences",
    ],
  },
  {
    id: "digital-marketing",
    category: "business",
    categoryLabel: "Business Roles",
    department: "Marketing & Growth",
    title: "Digital Marketing",
    preferredRole: "Digital Marketing",
    icon: "marketing",
    eligibility: "Final Year Students & Recent Graduates",
    location: "Banepa, Nepal",
    summary:
      "Plan and execute digital campaigns across social media, search, and content channels to grow brand reach and engagement.",
    highlights: [
      "Content planning, social media management, and campaign execution",
      "Basic understanding of SEO, analytics, and audience targeting",
      "Creative storytelling paired with data-informed optimization",
    ],
  },
  {
    id: "business-development-officer",
    category: "business",
    categoryLabel: "Business Roles",
    department: "Client & Partnerships",
    title: "Business Development Officer (BDO)",
    preferredRole: "Business Development",
    icon: "bdo",
    eligibility: "Final Year Students & Recent Graduates",
    location: "Banepa, Nepal",
    summary:
      "Identify new business opportunities, build strong client relationships, and represent TechSphereX solutions to partners.",
    highlights: [
      "Lead generation, client outreach, and partnership coordination",
      "Strong communication, presentation, and negotiation skills",
      "Collaborate with technical teams to align client needs with solutions",
    ],
  },
  {
    id: "business-strategy",
    category: "business",
    categoryLabel: "Business Roles",
    department: "Strategy & Planning",
    title: "Business Strategy",
    preferredRole: "Business Development",
    icon: "strategy",
    eligibility: "Final Year Students & Recent Graduates",
    location: "Banepa, Nepal",
    summary:
      "Conduct market research, evaluate growth initiatives, and support strategic planning across products and services.",
    highlights: [
      "Market & competitor analysis, business modeling, and reporting",
      "Identify operational improvements and new market opportunities",
      "Structured thinking and clear analytical communication",
    ],
  },
  {
    id: "video-editor",
    category: "creative",
    categoryLabel: "Creative Roles",
    department: "Media & Content",
    title: "Video Editor",
    preferredRole: "Other",
    icon: "video",
    eligibility: "Final Year Students & Recent Graduates",
    location: "Banepa, Nepal",
    summary:
      "Craft compelling tech, educational, and promotional videos with sharp pacing, clean motion graphics, and visual storytelling.",
    highlights: [
      "Proficiency in Premiere Pro, DaVinci Resolve, After Effects, or CapCut",
      "Short-form reels, product showcases, and educational video editing",
      "Strong eye for visual rhythm, audio sync, typography, and branding",
    ],
  },
];

const APPLICATION_RULES = {
  full_name: { required: true, minLength: 3, label: "Full Name" },
  email: { required: true, email: true, label: "Email Address" },
  mobile_number: {
    required: true,
    phone: true,
    digitsOnly: true,
    label: "Mobile Number",
  },
  current_status: { required: true, label: "Current Status" },
  preferred_role: { required: true, label: "Preferred Role" },
  education: { required: true, minLength: 2, label: "Education" },
  skills_and_interest: {
    required: true,
    minLength: 10,
    label: "Skills & Why You're Interested",
  },
};

const ROLE_ICONS = {
  code: <FaCode />,
  ml: <FaRobot />,
  web: <FaLaptopCode />,
  marketing: <FaBullhorn />,
  bdo: <FaHandshake />,
  strategy: <FaChartLine />,
  video: <FaVideo />,
};

const INITIAL_FORM_STATE = {
  full_name: "",
  email: "",
  mobile_number: "",
  current_status: CURRENT_STATUS_OPTIONS[0],
  preferred_role: PREFERRED_ROLE_OPTIONS[0],
  education: "",
  resume_url: "",
  skills_and_interest: "",
};

export default function Careers() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [detailJob, setDetailJob] = useState(null);

  const applicationSectionRef = useRef(null);

  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    if (!submitStatus) return undefined;
    const timer = setTimeout(() => setSubmitStatus(null), STATUS_AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, [submitStatus]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setDetailJob(null);
      }
    };
    if (detailJob) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [detailJob]);

  const filteredJobs =
    activeCategory === "all"
      ? JOBS
      : JOBS.filter((job) => job.category === activeCategory);

  const scrollToApplicationForm = (preferredRole = PREFERRED_ROLE_OPTIONS[0]) => {
    setDetailJob(null);
    setFormData((prev) => ({
      ...prev,
      preferred_role: preferredRole,
    }));
    setErrors((prev) => ({ ...prev, preferred_role: "" }));
    applicationSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name] && APPLICATION_RULES[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(value, APPLICATION_RULES[name], name),
      }));
    }
    if (submitStatus) setSubmitStatus(null);
  };

  const handleFieldBlur = (e) => {
    const { name, value } = e.target;
    if (!APPLICATION_RULES[name]) return;
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(value, APPLICATION_RULES[name], name),
    }));
  };

  const handleApplicationSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const validationErrors = validateForm(formData, APPLICATION_RULES);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus(null);
      return;
    }

    setIsSending(true);
    setSubmitStatus(null);

    const resumeUrl =
      String(formData.resume_url ?? "").trim() || "Not provided";
    const skillsText = String(formData.skills_and_interest ?? "").trim();

    const templateParams = {
      form_type: "Job Application",
      name: String(formData.full_name ?? "").trim(),
      email: String(formData.email ?? "").trim(),
      phone: String(formData.mobile_number ?? "").trim(),
      current_status: formData.current_status,
      preferred_role: formData.preferred_role,
      education: String(formData.education ?? "").trim(),
      resume_url: resumeUrl,
      message: skillsText,
    };

    try {
      await sendEmail(templateParams, EMAILJS_TEMPLATES.CAREER);

      setSubmitStatus({
        type: "success",
        text: "Application submitted successfully! Our team will review your profile and get back to you soon.",
      });
      setFormData(INITIAL_FORM_STATE);
      setErrors({});
    } catch (error) {
      console.error("Job application error:", error);
      setSubmitStatus({
        type: "error",
        text: "Failed to submit application. Please try again or email your resume to info@techspherex.online.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="careers-page">
      {/* Hero Banner */}
      <section className="careers-hero">
        <div className="container careers-hero__inner">
          <div className="careers-hero__brand-pill">
            <span>TECHSPHEREX</span>
            <span className="dot">•</span>
            <span>Learn • Build • Innovate</span>
          </div>

          <h1 className="careers-hero__title">
            WE&apos;RE <span>HIRING!</span>
          </h1>

          <div className="careers-hero__ribbons">
            <div className="careers-ribbon careers-ribbon--primary">
              <FaBriefcase />
              <span>17 VACANCIES AVAILABLE</span>
            </div>
            <div className="careers-ribbon careers-ribbon--secondary">
              <FaGraduationCap />
              <span>Open for Final Year Students &amp; Recent Graduates</span>
            </div>
          </div>

          <p className="careers-hero__lead">
            Kickstart your career across Technical, Business, and Creative
            tracks at TechSphereX in Banepa, Nepal. Learn from builders, ship
            real-world solutions, and grow with our team.
          </p>

          <div className="careers-hero__actions">
            <button
              type="button"
              className="btn-apply btn-apply--lg"
              onClick={() => scrollToApplicationForm(PREFERRED_ROLE_OPTIONS[0])}
            >
              Apply Now <FaArrowRight />
            </button>
            <a
              href="mailto:info@techspherex.online?subject=Job%20Application%20-%20TechSphereX"
              className="btn-outline-sm btn-outline-sm--lg"
            >
              <FaEnvelope /> Send Resume: info@techspherex.online
            </a>
          </div>
        </div>
      </section>

      {/* Role Track Summary Cards */}
      <section className="careers-tracks">
        <div className="container">
          <div className="careers-tracks__grid">
            {ROLE_CATEGORIES.slice(1).map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`careers-track-card ${
                  activeCategory === cat.id ? "is-active" : ""
                }`}
                onClick={() =>
                  setActiveCategory((prev) => (prev === cat.id ? "all" : cat.id))
                }
              >
                <div className="careers-track-card__top">
                  <span className="careers-track-card__title">
                    {cat.label}
                  </span>
                  <span className="careers-track-card__count">
                    {cat.vacancies} Vacancies
                  </span>
                </div>
                <p className="careers-track-card__sub">{cat.subtitle}</p>
                <ul className="careers-track-card__list">
                  {JOBS.filter((j) => j.category === cat.id).map((job) => (
                    <li key={job.id}>
                      <FaCheckCircle />
                      <span>{job.title}</span>
                    </li>
                  ))}
                </ul>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filter & Open Roles Grid */}
      <section className="careers-page__jobs" id="open-roles">
        <div className="container">
          <div className="careers-page__section-head">
            <div>
              <span className="section-label">OPEN POSITIONS</span>
              <h2>Explore All 17 Vacancies</h2>
            </div>

            <div
              className="careers-filter"
              role="tablist"
              aria-label="Filter roles by category"
            >
              {ROLE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`careers-filter__btn ${
                    activeCategory === cat.id ? "is-active" : ""
                  }`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                  <span className="careers-filter__pill">{cat.vacancies}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="careers-page__grid">
            {filteredJobs.map((job) => (
              <article key={job.id} className="careers-page__job-card">
                <div className="careers-page__job-top">
                  <div className="careers-page__job-icon">
                    {ROLE_ICONS[job.icon]}
                  </div>
                  <div className="careers-page__job-badges">
                    <span className="badge badge--type">
                      {job.categoryLabel}
                    </span>
                    <span className="badge badge--mode">{job.department}</span>
                  </div>
                </div>

                <h3 className="careers-page__job-title">{job.title}</h3>

                <div className="careers-page__job-meta">
                  <span>
                    <FaMapMarkerAlt /> {job.location}
                  </span>
                  <span>
                    <FaUsers /> Final Year &amp; Graduates
                  </span>
                </div>

                <p className="careers-page__job-desc">{job.summary}</p>

                <ul className="careers-page__job-points">
                  {job.highlights.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>

                <div className="careers-page__job-actions">
                  <button
                    type="button"
                    className="btn-outline-sm"
                    onClick={() => setDetailJob(job)}
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    className="btn-apply"
                    onClick={() => scrollToApplicationForm(job.preferredRole)}
                  >
                    Apply Now
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Glassmorphism Job Application Section */}
      <section
        className="careers-apply-section"
        id="career-application-form"
        ref={applicationSectionRef}
      >
        <div className="container">
          <div className="careers-apply-layout">
            {/* Left Info Panel */}
            <aside className="careers-apply-aside">
              <span className="section-label">JOB APPLICATION</span>
              <h2>Build the Future with TechSphereX</h2>
              <p className="careers-apply-aside__desc">
                Submit your application in minutes. Whether you&apos;re a final
                year student, recent graduate, or experienced builder, we&apos;d
                love to learn about what you&apos;ve built.
              </p>

              <div className="careers-apply-aside__perks">
                <div className="careers-perk">
                  <FaLaptopCode />
                  <div>
                    <strong>Real Product Impact</strong>
                    <span>Work directly on live SaaS, AI, and IoT systems</span>
                  </div>
                </div>
                <div className="careers-perk">
                  <FaGraduationCap />
                  <div>
                    <strong>Mentorship &amp; Growth</strong>
                    <span>Hands-on guidance from experienced engineers</span>
                  </div>
                </div>
                <div className="careers-perk">
                  <FaShieldAlt />
                  <div>
                    <strong>Fast Review Process</strong>
                    <span>Direct response from our Banepa hiring team</span>
                  </div>
                </div>
              </div>

              <div className="careers-apply-aside__contacts">
                <a href="mailto:info@techspherex.online">
                  <FaEnvelope /> info@techspherex.online
                </a>
                <a
                  href="https://www.techspherex.online"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGlobe /> www.techspherex.online
                </a>
                <a href="tel:+9779840332940">
                  <FaPhoneAlt /> +977 984-0332940
                </a>
                <span>
                  <FaMapMarkerAlt /> Banepa, Nepal
                </span>
              </div>
            </aside>

            {/* Right Glassmorphism Application Card */}
            <div className="careers-glass-card">
              <div className="careers-glass-card__head">
                <div>
                  <span className="careers-glass-card__badge">
                    17 Vacancies Available
                  </span>
                  <h3>Apply Now</h3>
                  <p>
                    Fill out your details below and share your Resume / Portfolio
                    link.
                  </p>
                </div>
              </div>

              <form
                className="careers-form"
                onSubmit={handleApplicationSubmit}
                noValidate
              >

                <div className="careers-form__row">
                  <div className="careers-form__group">
                    <label htmlFor="career-full-name">Full Name *</label>
                    <input
                      id="career-full-name"
                      name="full_name"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.full_name}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      disabled={isSending}
                      className={errors.full_name ? "has-error" : ""}
                    />
                    {errors.full_name && (
                      <span className="careers-form__error">
                        {errors.full_name}
                      </span>
                    )}
                  </div>

                  <div className="careers-form__group">
                    <label htmlFor="career-email">Email Address *</label>
                    <input
                      id="career-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      disabled={isSending}
                      className={errors.email ? "has-error" : ""}
                    />
                    {errors.email && (
                      <span className="careers-form__error">{errors.email}</span>
                    )}
                  </div>
                </div>

                <div className="careers-form__row">
                  <div className="careers-form__group">
                    <label htmlFor="career-mobile">Mobile Number *</label>
                    <input
                      id="career-mobile"
                      name="mobile_number"
                      type="tel"
                      inputMode="numeric"
                      placeholder="9840332940"
                      value={formData.mobile_number}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      disabled={isSending}
                      className={errors.mobile_number ? "has-error" : ""}
                    />
                    {errors.mobile_number && (
                      <span className="careers-form__error">
                        {errors.mobile_number}
                      </span>
                    )}
                  </div>

                  <div className="careers-form__group">
                    <label htmlFor="career-status">Current Status *</label>
                    <select
                      id="career-status"
                      name="current_status"
                      value={formData.current_status}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      disabled={isSending}
                    >
                      {CURRENT_STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="careers-form__row">
                  <div className="careers-form__group">
                    <label htmlFor="career-role">Preferred Role *</label>
                    <select
                      id="career-role"
                      name="preferred_role"
                      value={formData.preferred_role}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      disabled={isSending}
                    >
                      {PREFERRED_ROLE_OPTIONS.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="careers-form__group">
                    <label htmlFor="career-resume-url">
                      Resume / Portfolio / GitHub Link
                    </label>
                    <input
                      id="career-resume-url"
                      name="resume_url"
                      type="url"
                      placeholder="https://drive.google.com/... or GitHub URL"
                      value={formData.resume_url}
                      onChange={handleFieldChange}
                      disabled={isSending}
                    />
                  </div>
                </div>

                <div className="careers-form__group">
                  <label htmlFor="career-education">Education *</label>
                  <input
                    id="career-education"
                    name="education"
                    type="text"
                    placeholder="e.g. BSc.CSIT / BIT / BE Computer / BBA"
                    value={formData.education}
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    disabled={isSending}
                    className={errors.education ? "has-error" : ""}
                  />
                  {errors.education && (
                    <span className="careers-form__error">
                      {errors.education}
                    </span>
                  )}
                </div>

                <div className="careers-form__group">
                  <label htmlFor="career-skills">
                    Skills &amp; Why You&apos;re Interested *
                  </label>
                  <textarea
                    id="career-skills"
                    name="skills_and_interest"
                    rows={4}
                    placeholder="Share your core skills, projects, and why you want to join TechSphereX..."
                    value={formData.skills_and_interest}
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    disabled={isSending}
                    className={errors.skills_and_interest ? "has-error" : ""}
                  />
                  {errors.skills_and_interest && (
                    <span className="careers-form__error">
                      {errors.skills_and_interest}
                    </span>
                  )}
                </div>

                {submitStatus && (
                  <div
                    role="alert"
                    className={`careers-form__alert careers-form__alert--${submitStatus.type}`}
                  >
                    <span>{submitStatus.text}</span>
                  </div>
                )}

                <div className="careers-form__footer">
                  <p className="careers-form__note">
                    Prefer email? Send your CV to{" "}
                    <a href="mailto:info@techspherex.online">
                      info@techspherex.online
                    </a>
                  </p>
                  <button
                    type="submit"
                    className="btn-apply btn-apply--lg"
                    disabled={isSending}
                  >
                    {isSending ? "Submitting..." : "Submit Application"}
                    {!isSending && <FaArrowRight />}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Role Details Modal */}
      {detailJob && (
        <div
          className="careers-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="role-detail-title"
          onClick={() => setDetailJob(null)}
        >
          <div
            className="careers-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="careers-modal__close"
              aria-label="Close role details"
              onClick={() => setDetailJob(null)}
            >
              <FaTimes />
            </button>

            <div className="careers-modal__header">
              <div className="careers-page__job-icon">
                {ROLE_ICONS[detailJob.icon]}
              </div>
              <div>
                <span className="badge badge--type">
                  {detailJob.categoryLabel}
                </span>
                <h3 id="role-detail-title">{detailJob.title}</h3>
              </div>
            </div>

            <div className="careers-modal__meta">
              <span>
                <FaMapMarkerAlt /> {detailJob.location}
              </span>
              <span>
                <FaGraduationCap /> {detailJob.eligibility}
              </span>
            </div>

            <p className="careers-modal__summary">{detailJob.summary}</p>

            <div className="careers-modal__section">
              <h4>What We&apos;re Looking For</h4>
              <ul>
                {detailJob.highlights.map((item, idx) => (
                  <li key={idx}>
                    <FaCheckCircle />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="careers-modal__footer">
              <a
                className="btn-outline-sm"
                href={`mailto:info@techspherex.online?subject=${encodeURIComponent(
                  `Application for ${detailJob.title}`
                )}`}
              >
                <FaEnvelope /> Email Resume
              </a>
              <button
                type="button"
                className="btn-apply"
                onClick={() => scrollToApplicationForm(detailJob.preferredRole)}
              >
                Apply for this Role <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
