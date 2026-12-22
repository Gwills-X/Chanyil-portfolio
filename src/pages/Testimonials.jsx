import { motion } from "framer-motion";

import TestimonialCard from "./TestimonialCard";
import { testimonials } from "../data/testimonials";
import Talks from "../components/Talks";
import ChayilMagazineFeature from "../components/ChayilMagazineFeature";

const Testimonials = () => {
  return (
    <section className='testimonials-page relative overflow-hidden px-6 pb-16 pt-28 md:pt-32'>
      <div className='absolute inset-0 bg-[radial-gradient(circle_at_86%_8%,rgba(197,161,91,.10),transparent_18rem)]' />

      <div className='relative mx-auto max-w-6xl'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className='mx-auto mb-14 max-w-7xl'>
          <div className='grid items-end gap-6 md:grid-cols-[.72fr_1.28fr]'>
            <div>
              <span className='hero-eyebrow'>REAL PEOPLE · REAL IMPACT</span>

              <h2 className='mt-4 font-serif text-5xl leading-[.94] text-[#101A32] md:text-7xl'>
                Lives
                <em className='block text-[#702C42]'>transformed.</em>
              </h2>
            </div>

            <p className='max-w-xl text-lg leading-8 text-[#667085] md:justify-self-end'>
              Stories of what God has done through obedience, community and
              faith—shared through mentorship, leadership and devotion.
            </p>
          </div>
        </motion.div>

        {/* MOBILE: Carousel */}
        <div className='scrollbar-hide flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:hidden'>
          {testimonials.map((t, i) => (
            <div key={i} className='min-w-[85%] snap-center'>
              <TestimonialCard t={t} />
            </div>
          ))}
        </div>

        {/* DESKTOP: Grid */}
        <div className='hidden grid-cols-12 gap-6 md:grid'>
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={
                i === 0
                  ? "md:col-span-7"
                  : i === 1
                    ? "md:col-span-5"
                    : i === 2
                      ? "md:col-span-4"
                      : i === 3
                        ? "md:col-span-4"
                        : i === 4
                          ? "md:col-span-4"
                          : i === 5
                            ? "md:col-span-5"
                            : i === 6
                              ? "md:col-span-7"
                              : i === 7
                                ? "md:col-span-6"
                                : "md:col-span-6"
              }>
              <TestimonialCard t={t} featured={i === 0 || i === 6} />
            </div>
          ))}
        </div>
      </div>

      {/* CHAYIL GLOBAL: VALUEJET MAGAZINE FEATURE */}
      <ChayilMagazineFeature />

      {/* TALKS SECTION */}
      <Talks />
    </section>
  );
};

export default Testimonials;
