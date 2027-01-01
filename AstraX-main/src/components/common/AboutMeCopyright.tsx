import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Github,
  Linkedin,
  Mail,
  X,
  ExternalLink,
  GraduationCap,
  MapPin,
  BriefcaseBusiness,
  Trophy,
  Medal,
  Award,
  Cloud,
  Code,
  BadgeCheck,
  FileCheck2,
  Languages,
  Shuffle,
  RefreshCw,
  BookOpen,
  Clock3,
  ArrowLeft,
} from 'lucide-react';
import './AboutMeCopyright.css';

const interests = [
  'Java',
  'Python',
  'C',
  'Git',
  'GitHub',
  'Full Stack Development',
  'Artificial Intelligence',
  'Cloud Computing',
  'Software Engineering',
];

const achievements = [
  {
    icon: Trophy,
    recognition: 'Top 10 Finalist',
    event: 'RMKInnovate-2026',
    year: '2026',
    description: 'Recognized as one of the Top 10 finalists in the college-level innovation and hackathon competition.',
  },
  {
    icon: Medal,
    recognition: 'Semi-Finalist',
    event: 'Grand Challenge Contest',
    year: '2024',
    description: 'Successfully reached the semi-finalist stage in the Grand Challenge Contest 2024.',
  },
  {
    icon: Award,
    recognition: 'Prize Winner',
    event: 'SSN Invente',
    description: 'Received prizes for participation and performance in the SSN Invente innovation and technical competition.',
  },
];

const experiences = [
  { domain: 'Cloud Computing', organization: 'CodeTech IT Solutions', icon: Cloud },
  { domain: 'Java Programming', organization: 'CodeTech IT Solutions', icon: Code },
];

const certifications = [
  {
    name: 'Climate Risk, Adaptation and Sustainable Development',
    score: '88+',
    recognitions: ['Elite'],
    icon: Award,
  },
  {
    name: 'Introduction to Internet of Things',
    score: '85%',
    recognitions: ['Silver + Elite', 'Top 5%'],
    icon: BadgeCheck,
  },
  {
    name: 'Software Testing',
    recognitions: ['Elite'],
    icon: FileCheck2,
  },
];

const languages = ['English', 'Tamil'];

const strengths = [
  { name: 'Flexibility', icon: Shuffle },
  { name: 'Adaptability', icon: RefreshCw },
  { name: 'Quick Learner', icon: BookOpen },
  { name: 'Time Management', icon: Clock3 },
];

interface AboutMeCopyrightProps {
  mode?: 'copyright' | 'page';
}

export const AboutMeCopyright: React.FC<AboutMeCopyrightProps> = ({ mode = 'copyright' }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(mode === 'page');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mode === 'page') return;
    if (!isOpen) return;

    closeRef.current?.focus();
    return () => triggerRef.current?.focus();
  }, [isOpen, mode]);

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      setIsOpen(false);
      return;
    }

    if (event.key !== 'Tab' || !dialogRef.current) return;
    const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement?.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement?.focus();
    }
  };

  return (
    <>
      {mode === 'copyright' && (
        <button
          ref={triggerRef}
          type="button"
          className="about-me-copyright"
          onClick={() => navigate('/about-me')}
        >
          &copy; 2027 SELVA KUMAR S
        </button>
      )}

      {(isOpen || mode === 'page') && (
        <div
          className={mode === 'page' ? 'about-me-backdrop about-me-page' : 'about-me-backdrop'}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <div
            ref={dialogRef}
            className={mode === 'page' ? 'about-me-dialog about-me-page-dialog' : 'about-me-dialog'}
            role={mode === 'page' ? 'main' : 'dialog'}
            aria-modal={mode === 'page' ? undefined : true}
            aria-labelledby="about-me-name"
            aria-describedby="about-me-intro"
            onKeyDown={handleDialogKeyDown}
          >
            <header className="about-me-header">
              {mode === 'page' && (
                <button
                  type="button"
                  className="about-me-page-back"
                  onClick={() => navigate(-1)}
                  aria-label="Go back"
                >
                  <ArrowLeft size={18} />
                  <span>Back</span>
                </button>
              )}
              <div className="about-me-identity">
                <div>
                  <p className="about-me-eyebrow">ABOUT ME</p>
                  <h2 id="about-me-name">SELVA KUMAR S</h2>
                  <p className="about-me-title">Aspiring Software Engineer</p>
                </div>
              </div>
              {mode !== 'page' && (
                <button
                  ref={closeRef}
                  type="button"
                  className="about-me-close"
                  aria-label="Close About Me"
                  onClick={() => setIsOpen(false)}
                >
                  <X size={20} />
                </button>
              )}
            </header>

            <div className="about-me-content">
              <p id="about-me-intro" className="about-me-intro">
                I am an aspiring software engineer passionate about building innovative applications,
                solving real-world problems, and exploring emerging technologies.
              </p>

              <section className="about-me-section" aria-labelledby="about-me-education">
                <h3 id="about-me-education"><GraduationCap size={17} /> Education</h3>
                <div className="about-me-education">
                  <div>
                    <strong>B.Tech – Information Technology</strong>
                    <span>RMK Engineering College</span>
                  </div>
                  <span className="about-me-location"><MapPin size={14} /> Tamil Nadu, India</span>
                </div>
              </section>

              <section className="about-me-section" aria-labelledby="about-me-interests">
                <h3 id="about-me-interests"><BriefcaseBusiness size={17} /> Technical Interests</h3>
                <ul className="about-me-interests">
                  {interests.map((interest) => <li key={interest}>{interest}</li>)}
                </ul>
              </section>

              <section className="about-me-section" aria-labelledby="about-me-projects">
                <h3 id="about-me-projects">Featured Projects</h3>
                <div className="about-me-projects">
                  <article className="about-me-project">
                    <div className="about-me-project-heading">
                      <h4>AstraX</h4>
                      <a href="https://astrax.ai.studio/login" target="_blank" rel="noreferrer" aria-label="Open AstraX application">
                        Open application <ExternalLink size={13} />
                      </a>
                    </div>
                    <span className="about-me-project-category">Secure Digital Document Management System</span>
                    <p>Developed a secure platform for document storage and management, with a focus on access control and integrity.</p>
                  </article>
                  <article className="about-me-project">
                    <div className="about-me-project-heading"><h4>Smart Helmet</h4></div>
                    <span className="about-me-project-category">IoT / Embedded Systems</span>
                    <p>An intelligent safety helmet designed to improve rider safety using smart technologies.</p>
                    <p className="about-me-project-focus">Focus: rider safety, accident detection, and emergency alerts.</p>
                  </article>
                  <article className="about-me-project">
                    <div className="about-me-project-heading"><h4>Exam Prep Assist</h4></div>
                    <span className="about-me-project-category">AI-Powered Application</span>
                    <p>An intelligent exam preparation platform designed to help students prepare effectively through AI-powered assistance and learning support.</p>
                    <p className="about-me-project-focus">Focus: personalized learning, exam preparation, and improving study efficiency.</p>
                  </article>
                </div>
              </section>

              <section className="about-me-section" aria-labelledby="about-me-achievements">
                <h3 id="about-me-achievements">Achievements &amp; Recognition</h3>
                <div className="about-me-achievements">
                  {achievements.map(({ icon: Icon, recognition, event, year, description }) => (
                    <article className="about-me-achievement-card" key={`${event}-${recognition}`}>
                      <div className="about-me-achievement-icon"><Icon size={20} /></div>
                      <div className="about-me-achievement-copy">
                        <h4>{recognition}</h4>
                        <p className="about-me-achievement-event">
                          {event}{year && <span> · {year}</span>}
                        </p>
                        <p className="about-me-achievement-description">{description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="about-me-section" aria-labelledby="about-me-experience">
                <h3 id="about-me-experience"><BriefcaseBusiness size={17} /> Experience</h3>
                <div className="about-me-experiences">
                  {experiences.map(({ domain, organization, icon: Icon }) => (
                    <article className="about-me-experience-card" key={domain}>
                      <div className="about-me-experience-icon"><Icon size={19} /></div>
                      <div>
                        <h4>{domain}</h4>
                        <p>{organization}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="about-me-section" aria-labelledby="about-me-certifications">
                <div className="about-me-section-heading">
                  <h3 id="about-me-certifications"><Award size={17} /> Certifications</h3>
                  <span>NPTEL (SWAYAM)</span>
                </div>
                <div className="about-me-certifications">
                  {certifications.map(({ name, score, recognitions, icon: Icon }) => (
                    <article className="about-me-certification-card" key={name}>
                      <div className="about-me-certification-icon"><Icon size={18} /></div>
                      <h4>{name}</h4>
                      <div className="about-me-certification-badges">
                        {score && <span className="about-me-certification-badge about-me-certification-score">Score: {score}</span>}
                        {recognitions.map((recognition) => (
                          <span className="about-me-certification-badge" key={recognition}>{recognition}</span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="about-me-section" aria-labelledby="about-me-languages">
                <h3 id="about-me-languages"><Languages size={17} /> Languages</h3>
                <ul className="about-me-languages">
                  {languages.map((language) => (
                    <li key={language}>
                      <Languages size={18} aria-hidden="true" />
                      <span>{language}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="about-me-section" aria-labelledby="about-me-strengths">
                <h3 id="about-me-strengths">Strengths</h3>
                <ul className="about-me-strengths">
                  {strengths.map(({ name, icon: Icon }) => (
                    <li key={name}>
                      <Icon size={17} aria-hidden="true" />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="about-me-section about-me-contact" aria-labelledby="about-me-connect">
                <h3 id="about-me-connect">Connect with me</h3>
                <div className="about-me-socials">
                  <a href="https://github.com/SELVAKUMAR-05" target="_blank" rel="noreferrer">
                    <Github size={17} /> GitHub <ExternalLink size={12} />
                  </a>
                  <a href="https://www.linkedin.com/in/selva-kumar-s06/" target="_blank" rel="noreferrer">
                    <Linkedin size={17} /> LinkedIn <ExternalLink size={12} />
                  </a>
                  <a href="mailto:selvakumar.2013.2023@gmail.com">
                    <Mail size={17} /> Email
                  </a>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
