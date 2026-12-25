import * as React from 'react';
import type { HeadFC, PageProps } from 'gatsby';
import { Link } from '../components/Link';
import { ScrollTopButton } from '../components/ScrollTopButton';
import { SectionSubTitle, SectionTitle } from '../components/Section';
import { Project, ProjectBody, ProjectTitle } from '../components/Project';
import { TehcnologyList } from '../components/TechnologyList';
import { Experience } from '../components/Experience';
import { LandscapeGround } from '../components/LandscapeGround';

const name = 'Bruno Brandão';

export const Head: HeadFC = () => (
  <>
    <html lang="en" className="scroll-smooth" />
    <body className="antialiased bg-[#0a3f3a] text-[#eafff5] selection:bg-[#3be08f]/25 selection:text-[#eafff5]" />
    <meta name="theme-color" content="#0b3b3a" />
    <meta
      name="description"
      content="Bruno Brandão — Lead Software Engineer @ N26 in Berlin."
    />
    <link
      rel="preload"
      href="/fonts/montserrat-700.woff2"
      as="font"
      type="font/woff2"
      crossOrigin="anonymous"
    />
    <title>{name}</title>
  </>
);

const IndexPage: React.FC<PageProps> = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a3f3a] text-[#eafff5]">
      <div className="hero-band">
        <header className="max-w-[70rem] mx-auto px-5 sm:px-8 py-5 sm:py-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <a
            href="#about"
            className="font-brand font-bold tracking-[0.12em] text-sm sm:text-[0.9375rem] uppercase text-[#eafff5] hover:text-[#3be08f] transition-colors whitespace-nowrap"
          >
            BRUNO BRANDÃO
          </a>
          <nav
            aria-label="Primary"
            className="flex items-center gap-4 sm:gap-6 text-[0.8125rem] sm:text-sm text-[#cdeee0]"
          >
            <a href="#experience" className="hover:text-[#3be08f] transition-colors whitespace-nowrap">
              Experience
            </a>
            <a href="#education" className="hover:text-[#3be08f] transition-colors whitespace-nowrap">
              Education
            </a>
            <a href="#projects" className="hover:text-[#3be08f] transition-colors whitespace-nowrap">
              Projects
            </a>
          </nav>
        </header>

        <section
          id="about"
          className="max-w-[70rem] mx-auto px-5 sm:px-8 pt-6 pb-14 sm:pt-12 sm:pb-20 scroll-mt-16"
        >
          <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-10 md:gap-14">
            <div className="flex flex-col items-start max-w-2xl">
              <p className="pines-eyebrow mb-3">Lead Software Engineer · Berlin</p>
              <h1 className="font-brand font-bold text-[#eafff5] text-[clamp(2.25rem,6vw,3.9rem)] leading-[1.06] tracking-[-0.015em]">
                Hello, I&apos;m Bruno.
              </h1>
              <p className="font-brand font-bold text-[#3be08f] text-[clamp(1.25rem,3vw,1.75rem)] leading-snug mt-3">
                Lead Software Engineer @ N26
              </p>

              <div className="mt-6 space-y-3 text-base sm:text-[1.0625rem] text-[#cdeee0] leading-relaxed">
                <p>
                  I&apos;m knowledge addicted, graduated in Computer Engineering that loves math,
                  physics and astronomy, that also happens to be a passionate and experienced
                  Software Engineer.
                </p>
                <p>
                  Currently living in Berlin 🇩🇪, working for{' '}
                  <Link title="N26" href="https://n26.com/en-de">
                    N26
                  </Link>
                  , helping them build the first bank you&apos;ll love.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-7">
                <a
                  title="Email"
                  href="mailto:brunomb.web@gmail.com"
                  className="pines-chip inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#eafff5] hover:text-[#3be08f]"
                >
                  <i className="devicon-google-plain text-base text-[#3be08f]" aria-hidden="true" />
                  <span>Email</span>
                </a>
                <a
                  title="LinkedIn"
                  href="https://www.linkedin.com/in/brunomachadob/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pines-chip inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#eafff5] hover:text-[#3be08f]"
                >
                  <i className="devicon-linkedin-plain text-base text-[#3be08f]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  title="Github"
                  href="https://github.com/brunomachadob"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pines-chip inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#eafff5] hover:text-[#3be08f]"
                >
                  <i className="devicon-github-original text-base text-[#3be08f]" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <div className="shrink-0">
              <div className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-2xl overflow-hidden bg-[#0e5a50] border border-[#8fd9b8]/35 shadow-[0_0_60px_rgba(59,224,143,0.16)] flex items-center justify-center">
                <span
                  className="font-brand font-bold text-3xl sm:text-4xl text-[#8fd9b8]/70 select-none"
                  aria-hidden="true"
                >
                  BB
                </span>
                <img
                  className="absolute inset-0 w-full h-full object-cover"
                  src="https://avatars2.githubusercontent.com/u/4688763"
                  alt="Bruno Brandão"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <main className="flex-1 w-full max-w-[70rem] mx-auto px-5 sm:px-8 space-y-16 sm:space-y-20 pb-10">
        <section id="experience" className="scroll-mt-10">
          <SectionTitle>Experience</SectionTitle>
          <div className="mt-6 space-y-5">
            <Experience
              position="Lead Backend Engineer"
              company="N26"
              location="Berlin, Germany"
              startDate={new Date(2019, 9, 1)}
              technologies={[
                'github',
                'kotlin',
                'go',
                'terraform',
                'docker',
                'kubernetes',
                'postgresql',
                'spring',
              ]}
            >
              <p>N26 is building the first bank you&apos;ll ❤️.</p>
              <p>
                Currently working for the Platform Engineering domain, which enables our Product
                Engineers to build awesome products.
              </p>
            </Experience>
            <Experience
              position="Senior Fullstack Engineer"
              company="BorderGuru"
              location="Hamburg, Germany"
              startDate={new Date(2018, 10, 1)}
              endDate={new Date(2019, 8, 1)}
              technologies={[
                'github',
                'nodejs',
                'docker',
                'nomad',
                'typescript',
                'react',
                'mongodb',
              ]}
            >
              <p>
                BorderGuru is a company from Hermes and Otto that simplify shipping to customers all
                over the world.
              </p>
              <p>
                Here I&apos;m currently working in a NodeJS+Typescript microservice with a React
                frontend that handles millions of parcels a year.
              </p>
            </Experience>
            <Experience
              position="Staff Engineer"
              company="Softbox"
              location="Uberlândia, Brazil"
              startDate={new Date(2018, 0, 1)}
              endDate={new Date(2018, 8, 1)}
              technologies={['gitlab', 'java', 'javascript', 'docker']}
            >
              <p>
                Softbox is a well known company in Brazil, with products ranging from electronic
                document management, trade marketing and BI, providing solutions to large companies,
                such as Redbull, Unilever, BASF, among others.
              </p>
              <p>
                I was the technical leader of Dashbox, our BI product and part of the company
                architecture team and one of the core members of{' '}
                <Link className="text-sm" title="ThrustJS" href="https://github.com/Thrustjs">
                  ThrustJS
                </Link>
                .
              </p>
            </Experience>
            <Experience
              position="Software Developer"
              company="Sankhya"
              location="Uberlândia, Brazil"
              startDate={new Date(2011, 8, 1)}
              endDate={new Date(2017, 11, 1)}
              technologies={['subversion', 'java', 'javascript', 'angularjs', 'sass']}
            >
              <p>
                Sankhya is one of the top 3 ERP companies in Brazil, with focus on medium to large
                companies.
              </p>
              <p>
                This is where my carreer properly started as a developer, it was a really long and
                nice journey through various projects and learning experiences, being my last
                project the upgrade of the company framework from Adobe Flex to AngularJS, as a
                technically leading a team of four people.
              </p>
            </Experience>
            <Experience
              position="IT Analyst"
              company="Universidade de Uberaba"
              location="Uberlândia, Brazil"
              startDate={new Date(2010, 1, 1)}
              endDate={new Date(2011, 8, 1)}
            >
              <p>It was a scholarship on my university, essentially my first job.</p>
              <p>
                I used to work as support of the university IT lab, doing computer maintenances on
                software and hardware as well as assisting students within the lab.
              </p>
            </Experience>
          </div>
        </section>

        <section id="education" className="scroll-mt-10">
          <SectionTitle>Education</SectionTitle>
          <div className="mt-6 space-y-5">
            <Experience
              position="Computer Engineering"
              company="UNIUBE"
              location="Uberlândia, Brazil"
              startDate={new Date(2010, 0, 1)}
              endDate={new Date(2014, 11, 1)}
            />
          </div>
        </section>

        <section id="projects" className="scroll-mt-10">
          <SectionTitle>Projects and toy applications</SectionTitle>
          <SectionSubTitle>
            Bellow you will find some projects and toy applications I have created
          </SectionSubTitle>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Project pinned>
              <ProjectTitle
                href="https://pinesandbits.github.io/"
                technologies={['android', 'html5', 'css3', 'github']}
              >
                Pines &amp; Bits
              </ProjectTitle>
              <ProjectBody>
                <p>
                  My indie studio for small, evergreen, privacy-first apps made with care.
                </p>
                <p>
                  Home of{' '}
                  <Link title="Chip Looper" href="https://pinesandbits.github.io/chiplooper/">
                    Chip Looper
                  </Link>
                  , a pocket 8-bit synth and song looper for Android.
                </p>
              </ProjectBody>
            </Project>
            <Project>
              <ProjectTitle
                href="https://brunomb.com/xgh"
                technologies={['html5', 'sass', 'github']}
              >
                eXtreme Go Horse (XGH) Process
              </ProjectTitle>
              <ProjectBody>
                <p>
                  Simply to not let the joke die. The{' '}
                  <span className="font-bold text-[#eafff5]">best methodology</span> for software
                  development is back!
                </p>
                <p>
                  Now we have a proper website with an English version, and you can share anchor
                  links for specific axioms.
                </p>
              </ProjectBody>
            </Project>
            <Project>
              <ProjectTitle
                href="https://brunomb.com/ddgw"
                technologies={['html5', 'sass', 'github']}
              >
                Deep Dive into God&apos;s Word
              </ProjectTitle>
              <ProjectBody>
                <p>This is a study/research compilation of my Bible reading.</p>
                <p>
                  My idea is to have a living document that will be updated from time to time
                  according to new understandings, debates with friends and more researches. I also
                  have plans to use this in quick sessions with people that are interested on
                  learning and debating about it.
                </p>
              </ProjectBody>
            </Project>
            <Project>
              <ProjectTitle
                href="https://brunomb.com/smart-game-discounts"
                technologies={['react', 'materialui', 'github']}
              >
                Game Studio Fidelity Program
              </ProjectTitle>
              <ProjectBody>
                <p>
                  This is a small toy application showcasing a fidelity program that game studios
                  could apply on a marketplace (such as Steam) to offer smart discounts based on
                  games users already own in their library.
                </p>
                <p>
                  It supports configurable discount rules for owning other titles from the same
                  studio, the same franchise, or a previous game in a series.
                </p>
              </ProjectBody>
            </Project>
            <Project>
              <ProjectTitle
                href="https://github.com/brunomachadob/word-matcher"
                technologies={['kotlin']}
              >
                Word Matcher
              </ProjectTitle>
              <ProjectBody>
                <p>
                  This is a toy application I created to help me find a valid possible word based in
                  an input that be either:
                </p>
                <ul className="list-disc ml-6">
                  <li>scrambled (e.g. lolhe wdlro)</li>
                  <li>with characters placeholders (e.g. he_lo wo_ld)</li>
                </ul>
                <p>
                  I probably shouldn&apos;t have done this one, this is kinda cheating the games,
                  right? 😬
                </p>
              </ProjectBody>
            </Project>
            <Project>
              <ProjectTitle
                href="https://gist.github.com/Brunomachadob/34f39128df8fef369a647bdbb8f6d44b"
                technologies={['kotlin']}
              >
                Diffie Hellman
              </ProjectTitle>
              <ProjectBody>
                <p>
                  This is a scratch implementation of Diffie-Hellman I created to consolidate the
                  learnings about it.
                </p>
                <p className="italic text-[#bfe6d5]">
                  You can simply copy and paste it into a IntelliJ IDEA scratch and run.
                </p>
              </ProjectBody>
            </Project>
            <Project>
              <ProjectTitle
                href="https://gist.github.com/Brunomachadob/ff675e893328c5adc439aeec078bee37"
                technologies={['kotlin']}
              >
                Onion Routing (Tor)
              </ProjectTitle>
              <ProjectBody>
                <p>
                  This is a scratch implementation of an Onion Routing system I created to
                  consolidate the learnings about it.
                </p>
                <p className="italic text-[#bfe6d5]">
                  You can simply copy and paste it into a IntelliJ IDEA scratch and run.
                </p>
              </ProjectBody>
            </Project>
            <Project>
              <ProjectTitle href="https://github.com/Brunomachadob/fluk" technologies={['kotlin']}>
                Fluk
              </ProjectTitle>
              <ProjectBody>
                <p>
                  This is a toy library I created to learn and implement a basic Flux architecture.
                </p>
                <p>It contains all the basic features expected from the architecture, like:</p>
                <ul className="list-disc ml-6">
                  {[
                    'Dispatch mechanism',
                    'Middlewares',
                    'Subscribers',
                    'Value watchers',
                    'Selectors',
                    'Time travel mechanism',
                    'Thread safe store',
                  ].map((item) => (
                    <li key={item}>
                      <input type="checkbox" disabled={true} checked={true} readOnly />
                      {` ${item}`}
                    </li>
                  ))}
                </ul>
              </ProjectBody>
            </Project>
            <Project>
              <ProjectTitle href="https://github.com/Brunomachadob/timed" technologies={['kotlin']}>
                Timed
              </ProjectTitle>
              <ProjectBody>
                <p>This is a toy library I created that implements timers and stop-watchers.</p>
              </ProjectBody>
            </Project>
            <Project>
              <ProjectTitle
                href="https://github.com/Brunomachadob/jdbc-executor"
                technologies={['kotlin']}
              >
                jdbc-executor
              </ProjectTitle>
              <ProjectBody>
                <p>This is a toy library I created that wraps and simplifies usage of JDBC.</p>
              </ProjectBody>
            </Project>
          </div>
        </section>
      </main>

      <div className="relative mt-4">
        <LandscapeGround />
        <footer className="bg-[#0a3f3a] border-t border-[#8fd9b8]/15">
          <div className="max-w-[70rem] mx-auto px-5 sm:px-8 py-8 flex flex-wrap items-center gap-3">
            <p className="text-sm text-[#bfe6d5]">
              This page is hosted by{' '}
              <i title="Github Pages" className="devicon-github-original text-[#eafff5]" /> GitHub
              Pages and powered by
            </p>
            <TehcnologyList
              colored
              technologies={['typescript', 'react', 'gatsby', 'tailwindcss', 'devicon']}
            />
          </div>
        </footer>
      </div>

      <ScrollTopButton />
    </div>
  );
};

export default IndexPage;
