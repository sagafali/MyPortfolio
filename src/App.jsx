
import { useState } from 'react'
import {
  ArrowUpLeft,
  ArrowUpRight,
  BookOpen,
  Code2,
  Globe,
  Layers3,
  Mail,
} from 'lucide-react'

import heroImg from './assets/hero.png'
import './App.css'

const content = {
  ar: {
    direction: 'rtl',
    nav: ['الرئيسية', 'نبذة عني', 'رحلة التعلم', 'المشاريع'],
    greeting: 'مرحباً، أنا علي',
    subtitle: 'متعلم مستقل ومهتم بعلوم الحاسوب وهندسة البرمجيات.',
    description:
      'أتعلم من خلال الدراسة والتجربة وبناء المشاريع، وأسعى إلى فهم التقنيات من أساسياتها، وتحويل المعرفة النظرية إلى تطبيقات عملية.',
    contact: 'تواصل معي',
    journey: 'رحلة التعلم',
    aboutTitle: 'نبذة عني',
    aboutText:
      'أؤمن بأن بناء المعرفة يحتاج إلى الصبر والتجربة. أركز على فهم المفاهيم البرمجية، وتحليل المشكلات، وبناء أدوات ومشاريع تساعدني على تطوير مهاراتي.',
    journeyText:
      'رحلتي تجمع بين التعلم المنهجي والتطبيق العملي. أدرس أساسيات البرمجة، وأجرب التقنيات، وأوثق ما أتعلمه من خلال مشاريع شخصية.',
    skillsTitle: 'ما أتعلمه حالياً',
    skillsText: 'تقنيات أستكشفها وأطور معرفتي بها تدريجياً.',
    projectsTitle: 'مشاريع وتجارب',
    projectsText: 'مساحة لتوثيق الأفكار والتطبيقات التي أعمل عليها.',
    status: 'قيد التطوير',
    cppTitle: 'MyCppLibrary',
    cppText:
      'مشروع لبناء مكتبة برمجية بلغة C++ وتنظيم الدوال والأدوات والأمثلة التعليمية.',
    academyTitle: 'Al-Irth Academy',
    academyText:
      'تصور لمنصة تعليمية لإدارة المؤسسات والحلقات التعليمية، قيد التطوير والتجربة.',
    contactTitle: 'لنبقَ على تواصل',
    contactText:
      'يمكنك التواصل معي عبر وسائل الاتصال التي سأضيفها إلى هذه الصفحة لاحقاً.',
    footer: 'رحلة تعلم مستمرة، وخطوات صغيرة نحو أهداف أكبر.',
    language: 'English',
  },

  en: {
    direction: 'ltr',
    nav: ['Home', 'About', 'Learning Journey', 'Projects'],
    greeting: "Hello, I'm Ali",
    subtitle: 'Independent learner interested in computer science and software engineering.',
    description:
      'I learn through study, experimentation, and building projects. My goal is to understand technologies from their foundations and turn knowledge into practical applications.',
    contact: 'Get in touch',
    journey: 'My journey',
    aboutTitle: 'About me',
    aboutText:
      'I believe building knowledge requires patience and experimentation. I focus on programming concepts, problem analysis, and creating tools and projects that help me improve.',
    journeyText:
      'My learning journey combines structured study with practical work. I study programming fundamentals, explore technologies, and document what I learn through personal projects.',
    skillsTitle: 'Currently learning',
    skillsText: 'Technologies I am exploring and gradually developing my knowledge of.',
    projectsTitle: 'Projects & Experiments',
    projectsText: 'A place to document ideas and applications I am working on.',
    status: 'In progress',
    cppTitle: 'MyCppLibrary',
    cppText:
      'A project to build a C++ library and organize functions, utilities, and educational examples.',
    academyTitle: 'Al-Irth Academy',
    academyText:
      'An educational platform concept for managing institutions and learning groups, currently under development.',
    contactTitle: "Let's stay connected",
    contactText:
      'You can contact me through the communication links I will add here later.',
    footer: 'A continuous learning journey, with small steps toward bigger goals.',
    language: 'العربية',
  },
}
const currentYear = new Date().getFullYear()
const learningTopics = [
  'C++',
  'JavaScript',
  'React',
  'HTML & CSS',
  'PostgreSQL',
  'Software Design',
]

function App() {
  const [language, setLanguage] = useState('ar')
  const t = content[language]
  const isArabic = language === 'ar'
  

  return (
    <div className="portfolio" dir={t.direction}>
      <header className="site-header">
        <a className="brand" href="#home">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>Ali<span className="brand-dot">.</span></span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a href="#home">{t.nav[0]}</a>
          <a href="#about">{t.nav[1]}</a>
          <a href="#journey">{t.nav[2]}</a>
          <a href="#projects">{t.nav[3]}</a>
        </nav>

        <button
          className="language-button"
          onClick={() => setLanguage(isArabic ? 'en' : 'ar')}
          type="button"
        >
          <Globe size={17} />
          {t.language}
        </button>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              {isArabic ? 'رحلة في عالم التقنية' : 'A journey into technology'}
            </span>

            <h1>{t.greeting}</h1>

            <h2>{t.subtitle}</h2>

            <p>{t.description}</p>

            <div className="hero-actions">
              <a className="primary-button" href="#contact">
                {t.contact}
                {isArabic ? <ArrowUpLeft size={18} /> : <ArrowUpRight size={18} />}
              </a>

              <a className="text-button" href="#journey">
                {t.journey}
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src={heroImg}
              alt={isArabic ? 'مساحة عمل وكتب وتقنية' : 'A workspace with books and technology'}
              className="hero-image"
            />
            <div className="image-caption">
              <Code2 size={17} />
              <span>Learn · Build · Improve</span>
            </div>
          </div>
        </section>

        <section className="content-section" id="about">
          <div className="section-heading">
            <span className="section-number">01</span>
            <h2>{t.aboutTitle}</h2>
          </div>

          <div className="about-card">
            <BookOpen className="section-icon" size={28} />
            <p>{t.aboutText}</p>
          </div>
        </section>

        <section className="content-section" id="journey">
          <div className="section-heading">
            <span className="section-number">02</span>
            <h2>{t.journey}</h2>
          </div>

          <div className="journey-card">
            <div className="journey-icon">
              <Layers3 size={25} />
            </div>
            <div>
              <p>{t.journeyText}</p>

              <div className="learning-tags">
                {learningTopics.map((topic) => (
                  <span key={topic}>{topic}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <Mail size={28} />
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>

          <div className="social-links">
            <a
              href="https://www.linkedin.com/in/ali-ahmed-alsaggaf"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
  href="https://wa.me/967783044787"
  target="_blank"
  rel="noopener noreferrer"
>
  WhatsApp
</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>© {currentYear} Ali</span>
        <span>{t.footer}</span>
      </footer>
    </div>
  )
}

export default App


