import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Mail, ExternalLink, Code2, Palette, Zap } from "lucide-react";
import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import SvgDivider from "@/components/SvgDivider";

/**
 * Design System: Modern Minimalist with Sophisticated Typography
 * - Typography-driven hierarchy with Playfair Display (headings) + Inter (body)
 * - Generous whitespace and asymmetric layouts
 * - Teal accent color (#0D7377) for interactive elements
 * - Smooth transitions and scroll-triggered animations
 */

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("all");

  const skills = [
    { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Responsive Design","Bootstrap5", "jQuery", "Ajax", "JSON", "XML", "Redux"] },
    { category: "Frameworks/Libraries", items: ["React.js", "Next.js", "Angular", "Node.JS", "GraphQL", "Mockito", "Hibernate", "JSF"]},
    { category: "Design", items: ["UX/UI Design", "SVG Animations", "Figma", "Prototyping", "Accessibility", "Design Systems"] },
    { category: "Tools", items: ["Git", "Testing & Debugging", "Adobe Creative Suite", "Microsoft Office", "CMS", "Email Development"] },
  ];

  const projects = [
   
    {
      id: 1,
      title: "Portfolio Website",
      description: "Modern portfolio showcasing technical skills with smooth scroll animations and asymmetric layout design.",
      tags: ["React", "Tailwind CSS", "Animations", "Design"],
      link: "#",
    },
        {
      id: 2,
      title: "Interactive Dashboard",
      description: "Data visualization dashboard with real-time updates and smooth animations. Features SVG animations and responsive grid layouts.",
      tags: ["React", "SVG Animations", "Data Viz", "UX/UI"],
      link: "#",
    },
    
  ];

  const qualifications = [
    "Master of Science in Computer Science",
    "University of Texas at Arlington, USA --  December 2024",
    "Bachelor of Technology in Computer Science",
    "Jawaharlal Nehru Technological University, Hyderabad, India -- September 2020",
    
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="text-2xl font-bold text-primary">Portfolio</div>
          <div className="hidden md:flex gap-8">
            <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</a>
            <a href="#skills" className="text-sm font-medium hover:text-primary transition-colors">Skills</a>
            <a href="#projects" className="text-sm font-medium hover:text-primary transition-colors">Projects</a>
            <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 md:pt-32 md:pb-48">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://private-us-east-1.manuscdn.com/sessionFile/DDWJQwobNEZX2SmrwUOPK5/sandbox/FVKVGBY6Q1APQefZfmbaSB-img-1_1770063673000_na1fn_aGVyby1hYnN0cmFjdC1nZW9tZXRyaWM.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRERXSlF3b2JORVpYMlNtcndVT1BLNS9zYW5kYm94L0ZWS1ZHQlk2UTFBUFFlZlpmbWJhU0ItaW1nLTFfMTc3MDA2MzY3MzAwMF9uYTFmbl9hR1Z5YnkxaFluTjBjbUZqZEMxblpXOXRaWFJ5YVdNLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=WzQ~tLr2cwALh7CG9xgA0KXJEltydDRn2IwA-ey~8ZDhPn--l9nINAz2vEsU8iDSwcbJapVqPAebnqc8lye3BJIOnx1lO9V3A3BQYS3-ZtlZZWhWJ3DGQk5E7Hq3cFL1bOaRk6dXHRvZNuTy9Cpeo7J12O44DHg9QcZNm-HnHyQFtjZG2m5CqG8AmtDvuTNgMsZD1OAluOOzk8gdEJWvxpLvqGPLS611evxm3SRgAHQmiijaceJNa0c7uFSQw96gWwTXXiaao5JrZC3Yc3jcsJ-f2pBsEqYOzFrKNacluW1t6CSiw3teNJ1V9nOBmVcyYdJPEVNOV30HIwgPlPtgrQ__"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background"></div>
        </div>

        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="mb-6 inline-block">
              <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full">
                Welcome to My Portfolio
              </span>
            </div>
            <h1 className="mb-6 text-foreground">
              Crafting Digital Experiences with Code & Design
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
              I’m Kiran Mai Akaram, a web developer and designer specializing in responsive, accessible interfaces built with modern web technologies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                View My Work <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-secondary">
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <SvgDivider position="bottom" color="#0D7377" />

      {/* About Section */}
      <section id="about" className="py-20 md:py-32 bg-card">
        <div className="container">
          <AnimatedSection>
            <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6 text-foreground">About Me</h2>
              <p className="text-muted-foreground mb-4">
                I’m Kiran Mai Akaram, a web developer and designer with a strong passion for building responsive, accessible, and visually engaging digital experiences. I specialize in crafting clean, user-focused interfaces using HTML5, CSS3, JavaScript, and modern web technologies, with a focus on performance, usability, and cross-browser compatibility.With a strong foundation in web technologies and a passion for user-centered design, I create digital solutions that are both beautiful and functional. My journey in web development has taught me the importance of clean code, accessibility, and responsive design.
              </p>
              <p className="text-muted-foreground mb-6">
                I'm constantly learning and staying updated with the latest trends in web development, from cutting-edge JavaScript frameworks to emerging design methodologies. Whether building from scratch or optimizing existing projects, I bring attention to detail and a commitment to excellence. I enjoy translating design concepts and user requirements into intuitive, scalable solutions that work seamlessly across devices. With experience collaborating closely with designers, product teams, and stakeholders, I bring ideas to life while maintaining accessibility standards and best practices. I’m driven by clean code, thoughtful design, and creating digital experiences that are both functional and delightful to use.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-primary hover:text-primary/80 transition-colors">
                  <Github className="w-6 h-6" />
                </a>
                <a href="#" className="text-primary hover:text-primary/80 transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="#" className="text-primary hover:text-primary/80 transition-colors">
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-8 border border-border">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Code2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Clean Code</h3>
                    <p className="text-sm text-muted-foreground">Writing maintainable, scalable code following best practices</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Palette className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Design Focused</h3>
                    <p className="text-sm text-muted-foreground">Creating beautiful interfaces with attention to detail</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Zap className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Performance</h3>
                    <p className="text-sm text-muted-foreground">Optimizing for speed and responsive user experiences</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Divider */}
      <SvgDivider position="bottom" color="#0D7377" />

      {/* Skills Section */}
      <section id="skills" className="py-20 md:py-32 bg-background">
        <div className="container">
          <AnimatedSection>
            <div className="mb-12">
              <h2 className="mb-4 text-foreground">Technical Skills</h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                A comprehensive toolkit of technologies and methodologies to bring your vision to life
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skillGroup, idx) => (
              <AnimatedSection key={skillGroup.category} delay={idx * 100}>
                <div className="bg-card rounded-lg p-8 border border-border hover-lift">
                <h3 className="text-primary font-semibold mb-6">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item) => (
                    <span
                      key={item}
                      className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-16">
            <div className="bg-primary/5 rounded-lg p-8 border border-primary/20">
            <h3 className="text-foreground font-semibold mb-6">Education</h3>
            <ul className="grid md:grid-cols-2 gap-4">
              {qualifications.map((qual, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-muted-foreground">{qual}</span>
                </li>
              ))}
            </ul>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Divider */}
      <SvgDivider position="bottom" color="#0D7377" />

      {/* Background Image Divider */}
      <section className="py-20 md:py-32 bg-cover bg-center relative">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://private-us-east-1.manuscdn.com/sessionFile/DDWJQwobNEZX2SmrwUOPK5/sandbox/FVKVGBY6Q1APQefZfmbaSB-img-2_1770063679000_na1fn_c2tpbGxzLXBhdHRlcm4tdGVjaA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRERXSlF3b2JORVpYMlNtcndVT1BLNS9zYW5kYm94L0ZWS1ZHQlk2UTFBUFFlZlpmbWJhU0ItaW1nLTJfMTc3MDA2MzY3OTAwMF9uYTFmbl9jMnRwYkd4ekxYQmhkSFJsY200dGRHVmphQS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=NsnabfW95PfbdBhlGXozl1pw~b990MO7yt8O1orrDzvU6nVAf-3LVEFzfBxvVfuG50Ddi-p1BCscAwbEjxLJx5-RgNHCKjJQdWUHVEP2ezJRWKM6UNVvmLVdMqmDRuGWiiLyISWlA41vDNU9mxmSaaTloi~PlaNCybIef4muyn~dP26MMOZY9sSUnXwhsOSBMCB8F1EP~8-lYdmoRrU12igxkAYnuq6r72KSjKdLGn99EEwlEx9vAlA8QpkFX9bo15GtgQ8RYhywzngpG6YqGB8Rw7GzSJVbGcyIpCWLKGl-3qfKp~-74Cs7~5W0OIx2NKHPwM~jsl2Jw-eaT8~eWg__"
            alt="Tech pattern"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/60"></div>
        </div>
        <div className="container relative z-10">
          <div className="max-w-2xl">
            <h2 className="text-foreground mb-4">Featured Expertise</h2>
            <p className="text-lg text-muted-foreground mb-8">
              With expertise spanning frontend development, UX/UI design, and modern web technologies, I deliver comprehensive solutions that combine technical excellence with beautiful design.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
              Learn More <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Divider */}
      <SvgDivider position="bottom" color="#0D7377" />

      {/* Projects Section */}
      <section id="projects" className="py-20 md:py-32 bg-background">
        <div className="container">
          <AnimatedSection>
            <div className="mb-12">
              <h2 className="mb-4 text-foreground">Featured Projects</h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                A selection of recent work showcasing responsive design, modern technologies, and attention to user experience
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <AnimatedSection key={project.id} delay={idx * 100}>
                <div
                key={project.id}
                className="bg-card rounded-lg overflow-hidden border border-border hover-lift group"
              >
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="text-center">
                    <Code2 className="w-12 h-12 text-primary/40 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Project Preview</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-foreground font-semibold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium text-sm transition-colors"
                  >
                    View Project <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <SvgDivider position="bottom" color="#0D7377" />

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-cover bg-center relative">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://private-us-east-1.manuscdn.com/sessionFile/DDWJQwobNEZX2SmrwUOPK5/sandbox/FVKVGBY6Q1APQefZfmbaSB-img-4_1770063677000_na1fn_Y29udGFjdC1zZWN0aW9uLWJn.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRERXSlF3b2JORVpYMlNtcndVT1BLNS9zYW5kYm94L0ZWS1ZHQlk2UTFBUFFlZlpmbWJhU0ItaW1nLTRfMTc3MDA2MzY3NzAwMF9uYTFmbl9ZMjl1ZEdGamRDMXpaV04wYVc5dUxXSm4ucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=sxmRydM5BCqUwbRO0PoaZD3qeNJzGL7NK0RWf-8~UUfm6-fUb3-YD2wxgOKzdxYYNEXxvHlpbsGsA-hlpyqqBmyfLfwzx5NQBJxF5J9ztzChmwqlvVgfeYRuq8N8HmbPiqqV~lVPmg5Mhxx0cRFI7oq8-93lH14yNMh04n5oq-1iQ-dEt2XaqZGGeoABNy1JF3DldYoLnaxri~pHNZNCEOsMiI0MfTALLkN2uL3-GEa0k8vnSfU1VWPZ-7jJzQU2-McADiKHczMGVjkbwg3toApyHukGF~CVcxShktDED5URzhX9bBMZTjGXXj4fQxenbTkCk~AaqFkKFktX01cJMw__"
            alt="Contact background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/80 to-background"></div>
        </div>

        <div className="container relative z-10">
          <AnimatedSection>
            <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-foreground mb-6">Let's Work Together</h2>
            <p className="text-lg text-muted-foreground mb-8">
              I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hello, feel free to get in touch.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                Send Email <Mail className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-secondary gap-2">
                <Linkedin className="w-4 h-4" /> Connect on LinkedIn
              </Button>
            </div>
          </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Divider */}
      <SvgDivider position="bottom" color="#0D7377" />

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-foreground mb-4">Portfolio</h3>
              <p className="text-sm text-muted-foreground">
                Crafting beautiful digital experiences with modern web technologies.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About</a></li>
                <li><a href="#skills" className="text-sm text-muted-foreground hover:text-primary transition-colors">Skills</a></li>
                <li><a href="#projects" className="text-sm text-muted-foreground hover:text-primary transition-colors">Projects</a></li>
                <li><a href="#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Connect</h3>
              <div className="flex gap-4">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Professional Portfolio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
