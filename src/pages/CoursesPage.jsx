import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import profile from "../images/WhatsApp Image 2026-03-10 at 11.52.35 AM.jpeg";
import CoursesFAQ from "../components/Courses/CoursesFaq";

import schoolOfLeadership from "../videos/Chayil School of leadership.mp4";
import mothers from "../videos/mothers.mp4";
import Restoration from "../videos/Restoration.mp4";
import Esther from "../videos/eschet video.mov";
import chayilMinistryPresence from "../videos/chayilministrypresence.mp4";
import shepherdcareblueprint from "../videos/shepherdcareblueprint.mp4";
import chayilMentorship from "../videos/Chayil Daughter Mentorship (1).mp4";
import glowUp from "../videos/glowup.mp4";

const courses = [
  {
    category: "Leadership & Ministry Development",
    items: [
      {
        title: "The Eshet Chayil Formation School",
        duration: "8 weeks",
        format: "Weekly Live Zoom Sessions + Bi-Weekly One-to-One’s",
        price: "£150",
        desc: "A transformational journey equipping women to become Proverbs 31 women—formed as the Bride of Christ, refined in character, and prepared to walk in purpose, leadership, and Kingdom alignment.",
        link: "https://docs.google.com/forms/d/e/1FAIpQLSeLgRc8h-5BoUPyNIKvcTAcSZAAsMvRrG1tkmH6VUGNnIxBZA/viewform",
        cta: "Join the Eshet Chayil Formation School",
        video: Esther,
      },
      {
        title: "School of Leadership",
        duration: "8 Weeks",
        format:
          "Bi-Weekly Classes + Weekly One-to-One Zoom Sessions (30 Minutes)",
        price: "£150",
        desc: "A transformational programme for women called to lead from intimacy with Christ, rooted in love and established in wisdom, faith and obedience.",
        link: "https://docs.google.com/forms/d/e/1FAIpQLSfGWWbHqYWpoHRIHUhJkUIkbR2e98UY59LOwDmSD5m2E_Prag/viewform",
        cta: "Join the School of Leadership",
        video: schoolOfLeadership,
      },
      {
        title: "Shepherd’s Care Systems Blueprint",
        duration: "45 Minute Live Zoom Class",
        format: "Live Session + Shepherd’s Care Systems Manual",
        price: "£175",
        desc: "A practical framework for pastors and ministry leaders who want to establish strong pastoral care systems and leadership structures.",
        link: "https://docs.google.com/forms/d/e/1FAIpQLSeMRBD6BMHSFN1gew10xLrb5ILYZMvW0Cy0RSHLnlqsCPEzWg/viewform",
        cta: "Access the Blueprint",
        video: shepherdcareblueprint,
      },
      {
        title: "Chayil Ministry Presence Course",
        duration: "6 Weeks",
        format: "Weekly One-to-One Zoom Sessions (45 Minutes)",
        price: "£250",
        desc: "Designed for ministry leaders who want to build a clear, authentic and impactful ministry presence.",
        link: "https://docs.google.com/forms/d/e/1FAIpQLSfcX2FZ1nV7Cpwkpl_O6SC8Sz56MqEgwYxDZBGD1RrbrskW-g/viewform",
        cta: "Start the Course",
        video: chayilMinistryPresence,
      },
    ],
  },

  {
    category: "Mentorship & Personal Growth",
    items: [
      {
        title: "Chayil Daughter Discipleship & Mentorship",
        duration: "12 Weeks",
        format: "Weekly One-to-One Zoom Sessions (30 Minutes)",
        price: "£200",
        desc: "A discipleship and mentorship journey for women seeking deeper spiritual growth, identity and purpose.",
        link: "https://docs.google.com/forms/d/e/1FAIpQLSdVxqX55SC_TWPEXducfwA2BHWfHyTV3YFPRUawaHjRw6Ao1g/viewform",
        cta: "Apply for Mentorship",
        video: chayilMentorship,
      },
      {
        title: "Strong Mothers Mentorship",
        duration: "8 Weeks",
        format: "Weekly One-to-One Zoom Sessions (45 Minutes)",
        price: "£150",
        desc: "A mentorship programme for single mothers seeking healing, spiritual guidance and strength.",
        link: "https://docs.google.com/forms/d/e/1FAIpQLSduvpX9s_iXRKBxndjsQOdbs20ByhFTmUd0cRFWaU1jZ_1gg/viewform",
        cta: "Begin Your Journey",
        video: mothers,
      },
      {
        title: "Restoration & Purpose Coaching",
        duration: "8 Weeks",
        format: "Weekly One-to-One Zoom Sessions (45 Minutes)",
        price: "£150",
        desc: "Supportive coaching for women navigating separation or divorce while rediscovering identity and purpose.",
        link: "https://docs.google.com/forms/d/e/1FAIpQLSfAboUlDHsMp33zKIDcHsBHUzJLIpwARF-RTVh6Xpwj-r9J9A/viewform",
        cta: "Book a Session",
        video: Restoration,
      },
    ],
  },

  {
    category: "Personal Development",
    items: [
      {
        title: "Chayil Glow Up Bootcamp",
        duration: "5-Day Intensive Bootcamp",
        format:
          "Daily One-to-One Sessions + Teaching Videos + Workbook Exercises",
        price: "Summer Programme",
        desc: "A powerful transformation programme helping women rebuild confidence, identity and life direction.",
        link: "https://docs.google.com/forms/d/e/1FAIpQLSc5cmhknE50wNWxQVW_76Bz95zE32UxgtpT-DzCC_kH2ZFvDw/viewform",
        cta: "Register For The Bootcamp",
        video: glowUp,
      },
    ],
  },

  {
    category: "Brand & Business Development",
    items: [
      {
        title: "Strategic Consulting",
        duration: "4 Weeks",
        format: "Weekly One-to-One Zoom Sessions (45 Minutes)",
        price: "£250",
        desc: "Strategic sessions for individuals building businesses, ministries or personal brands.",
        link: "https://calendly.com/channellechayil/free-consultation-call",
        cta: "Book a Consulting Session",
        video: "/videos/consulting.mp4",
      },
      {
        title: "Brand & Create – Beginner MasterClass",
        duration: "2 Hour Live Zoom Session",
        format: "Live Masterclass",
        price: "£75",
        desc: "A beginner masterclass teaching branding and content creation.",
        link: "https://docs.google.com/forms/d/e/1FAIpQLSci0LZ4u1JXtkW6rPn7PzBg9YqSxgQzxrKHv1QeTglEfXH-BQ/viewform",
        cta: "Enrol in the MasterClass",
        video: "/videos/branding.mp4",
      },
    ],
  },
];

const CoursesPage = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  // Lock background scrolling while the modal is open.
  useEffect(() => {
    if (!activeVideo) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;

      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeVideo]);

  return (
    <main className='courses-page bg-white'>
      {/* HERO */}
      <section className='courses-hero overflow-hidden px-6 pb-16 pt-28 md:pt-32'>
        <div className='mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-16'>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className='space-y-6'>
            <span className='hero-eyebrow'>
              FORMATION · LEADERSHIP · PURPOSE
            </span>

            <h1 className='text-5xl leading-[.94] md:text-7xl font-serif font-semibold text-[#101A32]'>
              Grow into who
              <em className='block text-[#702C42]'>you are becoming.</em>
            </h1>

            <p className='max-w-xl text-lg leading-8 text-[#667085] md:text-xl'>
              Transformational courses, mentorship and strategic guidance for
              women ready to lead with faith, wisdom and courage.
            </p>

            <p className='border-l-2 border-[#C5A15B] pl-5 font-serif italic text-[#702C42]'>
              “As iron sharpens iron, so one person sharpens another.” —
              Proverbs 27:17
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}>
            <div className='relative min-h-[480px] lg:min-h-[590px]'>
              <div className='absolute inset-y-0 right-0 w-[92%] overflow-hidden rounded-[1rem_5.5rem_1rem_5.5rem] bg-[#F5F0E8] shadow-[0_32px_80px_rgba(16,26,50,.16)]'>
                <img
                  src={profile}
                  alt='Chayil Courses'
                  className='h-full w-full object-cover object-center'
                />

                <div className='absolute inset-0 bg-gradient-to-t from-[#101A32]/25 via-transparent to-transparent' />
              </div>

              <div className='absolute bottom-8 left-0 max-w-[210px] border-l-2 border-[#C5A15B] bg-white px-5 py-4 shadow-[0_18px_45px_rgba(16,26,50,.12)]'>
                <p className='text-xs font-black uppercase tracking-[0.16em] text-[#702C42]'>
                  Faith · Focus · Formation
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* COURSES */}
      <section className='px-6 py-24 md:py-28'>
        <div className='mx-auto max-w-7xl'>
          {courses.map((section, index) => (
            <div key={index} className='mb-24 md:mb-32'>
              <div className='mb-10 grid items-end gap-5 border-b border-[#101A32]/10 pb-8 md:grid-cols-[.72fr_1.28fr]'>
                <div>
                  <span className='text-xs font-black uppercase tracking-[0.18em] text-[#702C42]'>
                    0{index + 1} / Collection
                  </span>

                  <h2 className='mt-4 text-4xl leading-[.96] text-[#101A32] md:text-6xl font-serif'>
                    {section.category}
                  </h2>
                </div>

                <p className='max-w-xl text-base leading-7 text-[#667085] md:justify-self-end'>
                  Designed for intentional growth, practical formation and
                  Kingdom-minded results.
                </p>
              </div>

              <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
                {section.items.map((course, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -6 }}
                    className={`group flex min-h-[440px] flex-col border border-[#101A32]/10 bg-white px-7 py-8 shadow-[0_16px_42px_rgba(16,26,50,.07)] transition hover:shadow-[0_26px_64px_rgba(16,26,50,.12)] ${
                      i === 0
                        ? "lg:-translate-y-4"
                        : i === 1
                          ? "lg:translate-y-4"
                          : ""
                    }`}>
                    <div className='mb-8 flex items-center justify-between'>
                      <span className='text-xs font-black tracking-[0.16em] text-[#C5A15B]'>
                        0{i + 1}
                      </span>

                      <span className='border-l-2 border-[#702C42] pl-3 text-xs font-black uppercase tracking-[0.12em] text-[#702C42]'>
                        {course.price}
                      </span>
                    </div>

                    <h3 className='text-2xl leading-tight font-serif text-[#101A32]'>
                      {course.title}
                    </h3>

                    <p className='mt-4 text-sm leading-7 text-[#667085]'>
                      {course.desc}
                    </p>

                    <div className='mt-6 grid gap-3 border-y border-[#101A32]/10 py-5 text-sm'>
                      <p className='text-[#667085]'>
                        <strong className='mr-2 text-[#101A32]'>
                          Duration
                        </strong>
                        {course.duration}
                      </p>

                      <p className='text-[#667085]'>
                        <strong className='mr-2 text-[#101A32]'>Format</strong>
                        {course.format}
                      </p>
                    </div>

                    <div className='mt-auto pt-6'>
                      {/* WATCH VIDEO */}
                      {course.video && (
                        <button
                          onClick={() => setActiveVideo(course.video)}
                          className='mb-3 w-full border border-[#101A32]/12 bg-[#F8EDEF] px-5 py-3 text-sm font-black text-[#702C42] transition hover:bg-[#101A32] hover:text-white'>
                          ▶ Watch Preview
                        </button>
                      )}

                      <a
                        href={course.link}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='premium-primary w-full'>
                        {course.cta}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <CoursesFAQ />

      {/* FULLSCREEN VIDEO MODAL */}
      {activeVideo &&
        createPortal(
          <div
            className='fixed inset-0 z-[999999] flex h-[100dvh] w-screen items-center justify-center overflow-hidden bg-[#101A32]/95 px-4 py-6 backdrop-blur-md'
            onClick={() => setActiveVideo(null)}>
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setActiveVideo(null)}
              aria-label='Close course preview'
              className='fixed right-5 top-5 z-[1000000] flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white text-2xl text-[#101A32] shadow-xl transition-all duration-300 hover:rotate-90 hover:bg-[#C5A15B] hover:text-white'>
              ✕
            </button>

            {/* VIDEO */}
            <div
              className='flex h-full w-full items-center justify-center'
              onClick={(e) => e.stopPropagation()}>
              <video
                key={activeVideo}
                src={activeVideo}
                controls
                autoPlay
                playsInline
                className='block h-auto w-auto max-h-[calc(100dvh-48px)] max-w-[calc(100vw-32px)] rounded-2xl object-contain shadow-2xl'
              />
            </div>
          </div>,
          document.body,
        )}
    </main>
  );
};

export default CoursesPage;
