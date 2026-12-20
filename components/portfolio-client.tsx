'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import {
  ArrowUpRight,
  Download,
  Eye,
  X,
  FileText,
  Play,
  Globe,
  Megaphone,
  Layers,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  CERTIFICATES,
  CERTIFICATE_CATEGORIES,
  PROFILE,
  type ProjectCategory,
  type ProjectItem,
  type CertificateCategory,
  type CertificateItem,
} from '@/lib/portfolio-data';
import { filterProjects, filterCertificates } from '@/lib/validation';
import { cn } from '@/lib/utils';

function getChannelIcon(category: ProjectItem['category']) {
  switch (category) {
    case 'AI Video Creation':
      return Play;
    case 'Digital Marketing':
      return Megaphone;
    case 'Creative Content':
      return Layers;
    default:
      return Globe;
  }
}

export function PortfolioClient() {
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('All');
  const [certificateCategory, setCertificateCategory] =
    useState<CertificateCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateItem | null>(null);

  const visibleProjects = filterProjects(PROJECTS, projectCategory);
  const visibleCertificates = filterCertificates(
    CERTIFICATES,
    certificateCategory
  );

  const closeModals = useCallback(() => {
    setSelectedProject(null);
    setSelectedCertificate(null);
  }, []);

  useEffect(() => {
    if (!selectedProject && !selectedCertificate) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModals();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, selectedCertificate, closeModals]);

  return (
    <div className="space-y-24">
      {/* Projects Section */}
      <section aria-labelledby="projects-heading">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <h2
              id="projects-heading"
              className="font-serif text-3xl sm:text-4xl font-medium text-[#F5F3EE]"
            >
              Projects &amp; Channels
            </h2>
            <p className="text-sm text-[#A19E97]">
              Showing{' '}
              <span className="tabular-nums text-[#E6CCA0]">
                {visibleProjects.length}
              </span>{' '}
              of{' '}
              <span className="tabular-nums text-[#F5F3EE]">
                {PROJECTS.length}
              </span>{' '}
              authentic works and studio channels.
            </p>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2 border-b border-white/[0.08] pb-5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = category === projectCategory;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setProjectCategory(category)}
                className={cn(
                  'min-h-[40px] px-4 py-2 text-xs font-medium tracking-[0.03em] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A]',
                  isActive
                    ? 'bg-[#E6CCA0] text-[#060607]'
                    : 'border border-white/[0.12] text-[#A19E97] hover:border-[#D4B27A]/50 hover:text-[#F5F3EE]'
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const ChannelIcon = getChannelIcon(project.category);
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col border border-white/[0.09] bg-[#0B0B0E] transition-colors duration-200 hover:border-[#D4B27A]/38"
                >
                  {project.image ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#121216]">
                      <Image
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                        fill
                        priority={index < 2}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        referrerPolicy="no-referrer"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[16/10] w-full flex-col justify-between border-b border-white/[0.08] bg-[radial-gradient(circle_at_top_right,rgba(212,178,122,0.12),rgba(13,13,16,1)_65%)] p-6 sm:p-8">
                      <div className="flex items-center justify-between text-xs text-[#D4B27A]">
                        <span>{project.editorialLabel}</span>
                        <ChannelIcon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="space-y-1.5">
                        {project.channelHandle && (
                          <p className="font-mono text-xs text-[#A19E97]">
                            {project.channelHandle}
                          </p>
                        )}
                        <p className="font-serif text-3xl sm:text-4xl text-[#F5F3EE]">
                          {project.title}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <p className="text-xs text-[#A19E97]">
                      {project.category} · {project.year}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#F5F3EE]">
                      {project.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A19E97]">
                      {project.shortDescription}
                    </p>

                    <p className="mt-4 text-xs text-[#706D67]">
                      {project.tools.join(' · ')}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.07]">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-[42px] items-center gap-2 border border-[#D4B27A]/40 px-4 py-2 text-xs font-medium text-[#E6CCA0] hover:bg-[#D4B27A] hover:text-[#060607] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A]"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        View Project
                      </button>
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F5F3EE] hover:text-[#E6CCA0] transition-colors whitespace-nowrap shrink-0"
                        >
                          {project.urlLabel ?? 'Open Link'}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Certificates Gallery */}
      <section
        id="certificates"
        aria-labelledby="certificates-heading"
        className="pt-16 border-t border-[#D4B27A]/16"
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.14em] text-[#D4B27A]">
              Verified Documents &amp; Credentials
            </p>
            <h2
              id="certificates-heading"
              className="font-serif text-3xl sm:text-5xl font-medium text-[#F5F3EE]"
            >
              Certificates gallery.
            </h2>
            <p className="max-w-[60ch] text-sm leading-relaxed text-[#A19E97]">
              Official certificates uploaded for preview and PDF download. Items
              mentioned only on Atharva&apos;s resume are clearly marked pending
              rather than fabricated.
            </p>
          </div>
          <a
            href={PROFILE.resumePdf}
            download="Atharva-Nare-Resume.pdf"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#D4B27A]/35 px-5 py-2.5 text-xs font-medium text-[#E6CCA0] hover:bg-[#D4B27A] hover:text-[#060607] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download Resume PDF
          </a>
        </div>

        {/* Certificate Filter Buttons */}
        <div
          role="group"
          aria-label="Filter certificates by category"
          className="mt-8 flex flex-wrap gap-2 border-b border-white/[0.08] pb-5"
        >
          {CERTIFICATE_CATEGORIES.map((category) => {
            const isActive = category === certificateCategory;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setCertificateCategory(category)}
                className={cn(
                  'min-h-[40px] px-4 py-2 text-xs font-medium tracking-[0.03em] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A]',
                  isActive
                    ? 'bg-[#E6CCA0] text-[#060607]'
                    : 'border border-white/[0.12] text-[#A19E97] hover:border-[#D4B27A]/50 hover:text-[#F5F3EE]'
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Certificates Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleCertificates.map((certificate) => (
            <article
              key={certificate.id}
              className="flex flex-col border border-white/[0.09] bg-[#0B0B0E]"
            >
              {certificate.previewImage ? (
                <button
                  type="button"
                  onClick={() => setSelectedCertificate(certificate)}
                  aria-label={`Preview certificate: ${certificate.title}`}
                  className="group relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08] bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A]"
                >
                  <Image
                    src={certificate.previewImage}
                    alt={certificate.previewAlt ?? certificate.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-contain bg-white transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
              ) : (
                <div className="flex min-h-[160px] flex-col justify-between border-b border-white/[0.08] bg-[#101014] p-6">
                  <div className="flex items-center gap-2 text-xs text-[#A19E97]">
                    <FileText className="h-4 w-4 text-[#D4B27A]" aria-hidden="true" />
                    <span>Resume Declaration</span>
                  </div>
                  <p className="text-xs text-[#706D67]">
                    No separate certificate PDF uploaded yet.
                  </p>
                </div>
              )}

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs text-[#A19E97]">
                  {certificate.category} · {certificate.issuedDate}
                </p>
                <h3 className="mt-2 font-serif text-2xl leading-snug text-[#F5F3EE]">
                  {certificate.title}
                </h3>
                {certificate.subtitle && (
                  <p className="mt-1.5 text-xs text-[#E6CCA0]/85">
                    {certificate.subtitle}
                  </p>
                )}
                <p className="mt-3 text-xs leading-relaxed text-[#706D67]">
                  {certificate.issuer}
                </p>
                {certificate.verificationCode && (
                  <p className="mt-2 font-mono text-xs tabular-nums text-[#D4B27A]">
                    Verification ID: {certificate.verificationCode}
                  </p>
                )}
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A19E97]">
                  {certificate.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.07]">
                  {certificate.availableAsFile && certificate.pdfPath ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setSelectedCertificate(certificate)}
                        className="inline-flex min-h-[42px] items-center gap-2 bg-[#E6CCA0] px-4 py-2 text-xs font-medium text-[#060607] hover:bg-[#F1DFB6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A]"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        View Certificate
                      </button>
                      <a
                        href={certificate.pdfPath}
                        download={`${certificate.id}.pdf`}
                        className="inline-flex min-h-[42px] items-center gap-2 border border-white/[0.16] px-4 py-2 text-xs font-medium text-[#F5F3EE] hover:border-[#D4B27A]/60 hover:text-[#E6CCA0] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        Download PDF
                      </a>
                    </>
                  ) : (
                    <a
                      href={PROFILE.resumePdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 border border-white/[0.14] px-4 py-2 text-xs font-medium text-[#A19E97] hover:border-[#D4B27A]/50 hover:text-[#E6CCA0] transition-colors whitespace-nowrap shrink-0"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      Open Resume PDF
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={closeModals}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-[#D4B27A]/30 bg-[#0B0B0E] text-[#F5F3EE]"
            >
              <button
                type="button"
                onClick={closeModals}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#060607]/85 border border-white/15 text-[#F5F3EE] hover:border-[#D4B27A] hover:text-[#E6CCA0] transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              {selectedProject.image && (
                <div className="relative aspect-[16/10] w-full border-b border-white/[0.08] bg-[#121216]">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt ?? selectedProject.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top"
                  />
                </div>
              )}

              <div className="p-6 sm:p-8 space-y-5">
                <p className="text-xs text-[#D4B27A]">
                  {selectedProject.category} · {selectedProject.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-serif text-3xl sm:text-4xl text-[#F5F3EE]"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-[1.75] text-[#A19E97]">
                  {selectedProject.longDescription}
                </p>
                <div className="pt-2">
                  <p className="text-xs text-[#706D67] mb-2">Tools &amp; Stack</p>
                  <p className="text-sm text-[#F5F3EE]">
                    {selectedProject.tools.join(' · ')}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.08]">
                  {selectedProject.url && (
                    <a
                      href={selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 bg-[#E6CCA0] px-6 py-2.5 text-sm font-medium text-[#060607] hover:bg-[#F1DFB6] transition-colors"
                    >
                      {selectedProject.urlLabel ?? 'Visit External Link'}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={closeModals}
                    className="inline-flex min-h-[44px] items-center border border-white/[0.16] px-5 py-2.5 text-sm text-[#A19E97] hover:text-[#F5F3EE] transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-sm"
            onClick={closeModals}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto border border-[#D4B27A]/35 bg-[#0B0B0E] p-4 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/[0.08]">
                <div className="space-y-1">
                  <p className="text-xs text-[#D4B27A]">
                    Issued {selectedCertificate.issuedDate}
                    {selectedCertificate.verificationCode && (
                      <> · ID {selectedCertificate.verificationCode}</>
                    )}
                  </p>
                  <h3
                    id="certificate-modal-title"
                    className="font-serif text-xl sm:text-2xl text-[#F5F3EE]"
                  >
                    {selectedCertificate.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeModals}
                  aria-label="Close certificate preview"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-[#F5F3EE] hover:border-[#D4B27A] hover:text-[#E6CCA0] transition-colors"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {selectedCertificate.previewImage && (
                <div className="relative mt-4 aspect-[4/3] w-full bg-white">
                  <Image
                    src={selectedCertificate.previewImage}
                    alt={
                      selectedCertificate.previewAlt ?? selectedCertificate.title
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    referrerPolicy="no-referrer"
                    className="object-contain"
                  />
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
                <p className="text-xs text-[#A19E97]">
                  {selectedCertificate.issuer}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {selectedCertificate.pdfPath && (
                    <a
                      href={selectedCertificate.pdfPath}
                      download={`${selectedCertificate.id}.pdf`}
                      className="inline-flex min-h-[42px] items-center gap-2 bg-[#E6CCA0] px-5 py-2 text-xs font-medium text-[#060607] hover:bg-[#F1DFB6] transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      Download PDF
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={closeModals}
                    className="inline-flex min-h-[42px] items-center border border-white/[0.16] px-4 py-2 text-xs text-[#A19E97] hover:text-[#F5F3EE] transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
