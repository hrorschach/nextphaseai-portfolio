"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import projects from "../data/projects";

const gridProjects = projects.filter((p) => !p.featured);

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const Inner = (
    <div
      ref={ref}
      className="group relative bg-[#0f0f0f] overflow-hidden rounded-sm border border-[rgba(255,255,255,0.04)] hover:border-[rgba(124,58,237,0.2)] transition-colors duration-300"
    >
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent opacity-60" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display font-semibold text-white text-lg mb-2 leading-snug">
          {project.title}
        </h3>
        <p className="font-body font-light text-[#666660] text-sm leading-[1.8] mb-4">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tag) => (
            <span
              key={tag}
              className="font-body text-[10px] tracking-[0.12em] uppercase text-[#7C3AED] bg-[rgba(124,58,237,0.08)] border border-[rgba(124,58,237,0.15)] px-2.5 py-1 rounded-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Link indicator */}
        {project.link && (
          <div className="mt-4 flex items-center gap-2 font-body text-[11px] tracking-[0.15em] uppercase text-[#7C3AED] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span>View project</span>
            <span>→</span>
          </div>
        )}
      </div>
    </div>
  );

  const Wrapper = motion.div;

  return (
    <Wrapper
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      {project.link ? (
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="block">
          {Inner}
        </a>
      ) : (
        Inner
      )}
    </Wrapper>
  );
}

export default function Projects() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="bg-[#080808] py-24 md:py-36 overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-8 md:px-12">
        {/* Header */}
        <div ref={headerRef} className="mb-14 md:mb-20">
          <motion.p
            className="font-body text-[10px] tracking-[0.38em] uppercase text-[#7C3AED] mb-4"
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            Projects
          </motion.p>
          <motion.h2
            className="font-display text-5xl md:text-6xl font-semibold text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            What I've built
          </motion.h2>
        </div>

        {/* Responsive grid: 1 col → 2 col → 3 col */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {gridProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
