
import React, { useState, useEffect, useRef } from 'react';
import { 
  Database, 
  BarChart3, 
  Code2, 
  Cpu, 
  Terminal, 
  Mail, 
  Phone, 
  Linkedin, 
  ChevronRight, 
  ExternalLink, 
  FileText,
  Binary,
  Globe,
  Award,
  BookOpen,
  ArrowUp,
  Activity,
  Network,
  Layers,
  PieChart
} from 'lucide-react';
import { PROJECTS, EXPERIENCE, EDUCATION, SKILLS } from './constants';
import { SectionTitle } from './components/SectionTitle';
import { GlassCard } from './components/GlassCard';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  
  const LINKEDIN_URL = "https://www.linkedin.com/in/kabira-bansode-b3bb0124b/";
  const GMAIL_ADDRESS = "profwork.kabi@gmail.com";

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollY / docHeight) * 100;
      
      setScrollProgress(progress);
      setScrolled(scrollY > 50);
      setShowScrollTop(scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Intersection Observer for Scroll Reveals
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => revealObserver.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      revealObserver.disconnect();
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[2px] z-[60] pointer-events-none">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Dynamic Background */}
      <div className="fixed inset-0 z-[-1]">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[35%] h-[35%] bg-purple-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-[40%] left-[30%] w-[20%] h-[20%] bg-pink-600/5 rounded-full blur-[100px]"></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#09090b]/80 backdrop-blur-md py-4 border-b border-white/5' : 'py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter text-white cursor-pointer" onClick={() => scrollToTop()}>
            KB<span className="text-blue-500">.</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
            {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollTo(item.toLowerCase())}
                className="hover:text-white transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-blue-500 transition-all group-hover:w-full"></span>
              </button>
            ))}
          </div>
          <button 
            onClick={() => scrollTo('contact')}
            className="glass px-5 py-2 rounded-full text-sm font-semibold hover:bg-white hover:text-black transition-all"
          >
            Get in Touch
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 min-h-screen flex flex-col justify-center">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              MIS Executive at Godrej Group
            </div>
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight">
              Kabira <br />
              <span className="text-gradient">Bansode</span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 font-light max-w-xl leading-relaxed">
              Data Analyst / Data Scientist <br />
              <span className="font-semibold text-zinc-200 underline decoration-blue-500/50 underline-offset-8">Turning raw data into clear, actionable insights.</span>
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => scrollTo('projects')}
                className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all glow"
              >
                View Projects <ChevronRight size={18} />
              </button>
              <button 
                onClick={() => scrollTo('contact')}
                className="glass hover:bg-white/10 px-8 py-4 rounded-xl font-bold transition-all"
              >
                Contact Me
              </button>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-3xl blur-3xl opacity-30"></div>
            <div className="grid grid-cols-2 gap-4 relative">
              <GlassCard className="mt-12 aspect-square flex flex-col justify-center items-center gap-4 text-blue-400 reveal">
                <BarChart3 size={48} strokeWidth={1.5} className="pulse-icon" />
                <span className="text-sm font-mono opacity-60">Visualizations</span>
              </GlassCard>
              <GlassCard className="aspect-square flex flex-col justify-center items-center gap-4 text-purple-400 reveal reveal-delay-100">
                <Cpu size={48} strokeWidth={1.5} className="pulse-icon" style={{ animationDelay: '1s' }} />
                <span className="text-sm font-mono opacity-60">ML Models</span>
              </GlassCard>
              <GlassCard className="aspect-square flex flex-col justify-center items-center gap-4 text-pink-400 reveal reveal-delay-200">
                <Database size={48} strokeWidth={1.5} className="pulse-icon" style={{ animationDelay: '2s' }} />
                <span className="text-sm font-mono opacity-60">SQL Mastery</span>
              </GlassCard>
              <GlassCard className="mt-[-48px] aspect-square flex flex-col justify-center items-center gap-4 text-cyan-400 reveal reveal-delay-300">
                <Binary size={48} strokeWidth={1.5} className="pulse-icon" style={{ animationDelay: '3s' }} />
                <span className="text-sm font-mono opacity-60">Clean Code</span>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Discover the methodology behind the insights.">
            The Data Mindset
          </SectionTitle>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 reveal">
              <p className="text-2xl text-zinc-300 leading-relaxed mb-8">
                I am a passionate Data Analyst with a strong foundation in Python, SQL, Pandas, and NumPy. 
                My specialty lies in the intersection of <span className="text-white font-semibold">raw intelligence</span> and 
                <span className="text-white font-semibold"> aesthetic clarity</span>.
              </p>
              <p className="text-zinc-400 leading-relaxed text-lg mb-8">
                I specialize in cleaning and analyzing massive datasets using specialized Regex patterns, 
                and crafting impactful visualizations with Seaborn and Matplotlib. Whether it's 
                SQL-based analysis to solve real-world problems or building predictive models, my focus 
                is always on clarity and impact.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                 {[
                   { icon: <Globe size={20} />, label: "Global Reach", desc: "Analyzing cross-country metrics." },
                   { icon: <Cpu size={20} />, label: "Automation", desc: "Lambda-driven data workflows." }
                 ].map((feat, i) => (
                   <div key={i} className="flex gap-4 p-4 rounded-xl border border-white/5 bg-white/5 transition-transform hover:scale-105 duration-300">
                      <div className="text-blue-400">{feat.icon}</div>
                      <div>
                        <h4 className="font-bold text-white">{feat.label}</h4>
                        <p className="text-xs text-zinc-500">{feat.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
            </div>
            <GlassCard className="h-full flex flex-col justify-center items-center text-center p-12 border-blue-500/10 reveal reveal-delay-200">
               <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mb-6 flex items-center justify-center text-3xl font-bold">
                 KB
               </div>
               <h3 className="text-2xl font-bold mb-2">Kabira Bansode</h3>
               <p className="text-zinc-500 text-sm mb-6">MIS Executive at Godrej Group</p>
               <div className="flex gap-4">
                 <a href={`mailto:${GMAIL_ADDRESS}`} className="p-2 glass rounded-lg hover:bg-white/10 transition-colors" title="Email me"><Mail size={18} /></a>
                 <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="p-2 glass rounded-lg hover:bg-white/10 transition-colors" title="Connect on LinkedIn"><Linkedin size={18} /></a>
               </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="My professional journey and industrial experience.">
            Work Experience
          </SectionTitle>
          <div className="space-y-8">
            {EXPERIENCE.map((exp, idx) => (
              <GlassCard key={idx} className={`p-8 reveal ${idx === 0 ? 'border-blue-500/30' : ''} ${idx === 1 ? 'reveal-delay-100' : ''}`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {exp.role}
                      {idx === 0 && <span className="ml-3 text-[10px] bg-blue-500 text-white px-2 py-0.5 rounded uppercase tracking-tighter align-middle">Current</span>}
                    </h3>
                    <p className="text-blue-400 font-medium">{exp.company}</p>
                  </div>
                  <div className="px-4 py-1.5 rounded-full glass border-white/10 text-xs font-mono text-zinc-400">
                    {exp.period}
                  </div>
                </div>
                
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  <div className={`${idx === 0 ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-8`}>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <h4 className="text-sm uppercase tracking-widest font-bold text-zinc-500 flex items-center gap-2">
                          <ChevronRight size={14} /> Core Responsibilities
                        </h4>
                        <ul className="space-y-3">
                          {exp.highlights.map((h, i) => (
                            <li key={i} className="flex gap-3 text-zinc-400 text-sm leading-relaxed">
                              <span className="text-blue-500 mt-1">•</span> {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {exp.models && (
                        <div className="space-y-4">
                          <h4 className="text-sm uppercase tracking-widest font-bold text-zinc-500 flex items-center gap-2">
                            <Terminal size={14} /> ML Models Developed
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {exp.models.map((m, i) => (
                              <span key={i} className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/5 text-xs text-zinc-300 transition-colors hover:border-blue-500/50">
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Special Visual for Godrej Group */}
                  {idx === 0 && (
                    <div className="lg:col-span-4 relative hidden lg:block h-full min-h-[300px]">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative w-full h-full flex items-center justify-center">
                           {/* Decorative background nodes */}
                           <div className="absolute w-48 h-48 border border-blue-500/10 rounded-full animate-pulse"></div>
                           <div className="absolute w-64 h-64 border border-purple-500/5 rounded-full animate-[spin_10s_linear_infinite]"></div>
                           
                           {/* Tech Hub Graphic */}
                           <div className="glass p-8 rounded-3xl relative z-10 border-blue-500/20 shadow-[0_0_50px_rgba(59,130,246,0.1)]">
                              <div className="grid grid-cols-2 gap-6">
                                <div className="flex flex-col items-center gap-2">
                                  <Network className="text-blue-400 pulse-icon" size={32} />
                                  <span className="text-[10px] uppercase font-bold text-zinc-500">Sales Network</span>
                                </div>
                                <div className="flex flex-col items-center gap-2">
                                  <Activity className="text-purple-400 pulse-icon" style={{animationDelay: '1s'}} size={32} />
                                  <span className="text-[10px] uppercase font-bold text-zinc-500">Live Funnel</span>
                                </div>
                                <div className="flex flex-col items-center gap-2">
                                  <Layers className="text-pink-400 pulse-icon" style={{animationDelay: '2s'}} size={32} />
                                  <span className="text-[10px] uppercase font-bold text-zinc-500">MIS Pipeline</span>
                                </div>
                                <div className="flex flex-col items-center gap-2">
                                  <PieChart className="text-cyan-400 pulse-icon" style={{animationDelay: '3s'}} size={32} />
                                  <span className="text-[10px] uppercase font-bold text-zinc-500">Market Share</span>
                                </div>
                              </div>
                              <div className="mt-8 pt-6 border-t border-white/5 text-center">
                                <div className="text-xs font-mono text-zinc-400">Data Integrity Protocol</div>
                                <div className="mt-2 flex justify-center gap-1">
                                  {[1,2,3,4,5].map(i => <div key={i} className="w-1 h-1 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: `${i*0.2}s`}}></div>)}
                                </div>
                              </div>
                           </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="A showcase of data engineering and analytical excellence.">
            Featured Projects
          </SectionTitle>
          <div className="grid md:grid-cols-3 gap-8">
            {PROJECTS.map((project, idx) => (
              <GlassCard key={idx} className={`flex flex-col group reveal reveal-delay-${(idx + 1) * 100}`}>
                <div className="mb-6 overflow-hidden rounded-xl bg-zinc-900/50 border border-white/5 p-8 flex items-center justify-center min-h-[160px]">
                   {idx === 0 && <Database size={64} strokeWidth={1} className="text-blue-500 group-hover:scale-110 transition-transform duration-500" />}
                   {idx === 1 && <BarChart3 size={64} strokeWidth={1} className="text-purple-500 group-hover:scale-110 transition-transform duration-500" />}
                   {idx === 2 && <Code2 size={64} strokeWidth={1} className="text-pink-500 group-hover:scale-110 transition-transform duration-500" />}
                </div>
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-zinc-500 text-sm mb-6 flex-grow">{project.description}</p>
                
                <div className="space-y-3 mb-6">
                  {project.features.map((feat, i) => (
                    <div key={i} className="flex gap-3 text-xs text-zinc-400">
                      <ChevronRight size={12} className="text-blue-500 flex-shrink-0 mt-0.5" />
                      {feat}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-wider font-bold text-blue-400/80">
                      {tag}
                    </span>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="The technical engine powering the insights.">
            Technical Arsenal
          </SectionTitle>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {Object.entries(SKILLS).map(([category, items], idx) => (
              <GlassCard key={category} className={`p-6 h-full flex flex-col items-center text-center reveal reveal-delay-${(idx % 4) * 100}`}>
                <h4 className="text-xs uppercase tracking-widest text-zinc-500 font-black mb-4">{category}</h4>
                <div className="space-y-2">
                  {items.map(item => (
                    <div key={item} className="text-sm font-medium text-zinc-300">{item}</div>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certs */}
      <section className="py-24 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div className="reveal">
            <SectionTitle>Education</SectionTitle>
            <div className="space-y-8">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="relative pl-8 border-l border-white/10 group">
                  <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-blue-500 group-hover:scale-150 transition-transform"></div>
                  <h3 className="text-lg font-bold text-white mb-1">{edu.degree}</h3>
                  <p className="text-blue-400 text-sm mb-2">{edu.institution}</p>
                  <div className="flex justify-between text-xs font-mono text-zinc-500">
                    <span>{edu.period}</span>
                    <span className="text-zinc-300 font-bold">{edu.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal reveal-delay-200">
            <SectionTitle>Certifications</SectionTitle>
            <div className="grid gap-4">
              <GlassCard className="flex items-center gap-6 p-6">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-blue-400">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white">DevTown Internship Certificate</h4>
                  <p className="text-xs text-zinc-500 mt-1">Industrial Data Analysis Training</p>
                </div>
              </GlassCard>
              <GlassCard className="flex items-center gap-6 p-6">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-purple-400">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white">YBI Foundation Internship</h4>
                  <p className="text-xs text-zinc-500 mt-1">Machine Learning Specialization</p>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <GlassCard className="p-12 md:p-20 relative overflow-hidden bg-gradient-to-br from-blue-600/10 to-transparent reveal">
            <div className="grid md:grid-cols-2 gap-12 relative z-10">
              <div>
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                  Let's unlock the <br />
                  <span className="text-gradient">potential of your data.</span>
                </h2>
                <p className="text-zinc-400 mb-10 text-lg">
                  Ready to collaborate on a data project or looking for a full-time addition to your engineering team? Let's connect.
                </p>
                <div className="space-y-6">
                  <a href="tel:+919359674431" className="flex items-center gap-4 group">
                    <div className="w-10 h-10 glass rounded-lg flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                      <Phone size={18} />
                    </div>
                    <span className="text-zinc-300 font-medium">+91 9359674431</span>
                  </a>
                  <a href={`mailto:${GMAIL_ADDRESS}`} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 glass rounded-lg flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all">
                      <Mail size={18} />
                    </div>
                    <span className="text-zinc-300 font-medium">{GMAIL_ADDRESS}</span>
                  </a>
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                    <div className="w-10 h-10 glass rounded-lg flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-all">
                      <Linkedin size={18} />
                    </div>
                    <span className="text-zinc-300 font-medium">LinkedIn: Kabira Bansode</span>
                  </a>
                </div>
              </div>
              
              {/* Formspree Contact Form */}
              <form 
                action="https://formspree.io/f/xgozonkk" 
                method="POST"
                className="glass p-8 rounded-2xl flex flex-col gap-5 border-blue-500/20"
              >
                <div className="space-y-2">
                  <label htmlFor="name" className="text-[10px] font-black text-zinc-500 uppercase tracking-[2px]">Your Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    id="name" 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-[10px] font-black text-zinc-500 uppercase tracking-[2px]">Email Address</label>
                  <input 
                    type="email" 
                    name="email" 
                    id="email" 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-[10px] font-black text-zinc-500 uppercase tracking-[2px]">Message</label>
                  <textarea 
                    name="message" 
                    id="message" 
                    required
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    placeholder="How can I help you?"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all glow mt-2"
                >
                  Send Message <ChevronRight size={18} />
                </button>
              </form>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-black text-white">
            KB<span className="text-blue-500">.</span>
          </div>
          <p className="text-zinc-500 text-sm italic">
            “Data, clarity, and impact — one insight at a time.”
          </p>
          <div className="text-zinc-600 text-[10px] uppercase tracking-[4px] font-bold">
            © 2024 Kabira Bansode Portfolio
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button with Circular Progress */}
      <div className={`fixed bottom-8 right-8 z-50 transition-all duration-500 ${
          showScrollTop ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-90 pointer-events-none'
        }`}>
        <button
          onClick={scrollToTop}
          className="relative w-14 h-14 flex items-center justify-center group focus:outline-none"
          aria-label="Scroll to top"
        >
          {/* Progress Ring */}
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="28"
              cy="28"
              r="26"
              fill="transparent"
              stroke="currentColor"
              strokeWidth="2"
              className="text-white/5"
            />
            <circle
              cx="28"
              cy="28"
              r="26"
              fill="transparent"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="163.36"
              strokeDashoffset={163.36 - (163.36 * scrollProgress) / 100}
              className="text-blue-500 transition-all duration-150"
            />
          </svg>
          
          {/* Central Button */}
          <div className="w-12 h-12 glass rounded-full flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all shadow-xl hover:shadow-blue-500/40">
            <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
          </div>
          
          {/* Label on Hover */}
          <span className="absolute right-full mr-4 px-3 py-1.5 rounded-lg glass text-[10px] uppercase tracking-widest font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
            Back to top
          </span>
        </button>
      </div>
    </div>
  );
};

export default App;
