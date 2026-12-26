import { motion } from "framer-motion";

import overview from "../assets/media/chayil-global/valuejet-overview.jpeg";
import page69 from "../assets/media/chayil-global/valuejet-page-69.jpeg";
import page70 from "../assets/media/chayil-global/valuejet-page-70.jpeg";

// Complete ValueJet Q4 2026 Magazine
const magazinePdf =
  "https://drive.google.com/file/d/1NxvN6UAzRYHjpsxvrZd34KBuQS-hpe_i/view";

const magazineImages = [
  {
    src: page69,
    alt: "Chayil Global feature in ValueJet Magazine, page 69",
    label: "Page 69",
  },
  {
    src: page70,
    alt: "Chayil Global feature in ValueJet Magazine, page 70",
    label: "Page 70",
  },
];

const ChayilMagazineFeature = () => {
  return (
    <section className='relative overflow-hidden py-24 md:py-32'>
      {/* Background */}
      <div className='absolute inset-0 bg-[#F8F6F2]' />

      <div className='absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#702C42]/5 blur-3xl' />

      <div className='relative mx-auto max-w-6xl px-6'>
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className='mb-14'>
          <span className='hero-eyebrow'>OUR JOURNEY · IN THE MEDIA</span>

          <div className='mt-5 grid gap-6 md:grid-cols-2 md:items-end'>
            <div>
              <h2 className='font-serif text-5xl leading-tight text-[#101A32] md:text-7xl'>
                A story worth
                <em className='block text-[#702C42]'>sharing.</em>
              </h2>
            </div>

            <p className='max-w-lg text-base leading-8 text-[#667085] md:justify-self-end'>
              Celebrating the people, purpose and impact behind Chayil
              Ministries. We are grateful to see our journey featured in the
              pages of ValueJet Magazine.
            </p>
          </div>
        </motion.div>

        {/* Publication overview */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className='grid overflow-hidden rounded-2xl bg-white shadow-sm md:grid-cols-2'>
          <div className='flex flex-col justify-center p-7 md:p-12'>
            <span className='mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-[#702C42]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#702C42]'>
              <span className='h-1.5 w-1.5 rounded-full bg-[#702C42]' />
              Featured Publication
            </span>

            <h3 className='font-serif text-4xl leading-tight text-[#101A32] md:text-5xl'>
              Chayil Global
            </h3>

            <p className='mt-4 text-lg font-semibold leading-8 text-[#702C42]'>
              Connecting People, Creating Opportunities, Building Global Impact.
            </p>

            <div className='my-7 h-px w-full bg-[#E8E3DD]' />

            <div className='grid grid-cols-2 gap-5'>
              <div>
                <span className='text-xs uppercase tracking-widest text-[#8B8B8B]'>
                  Publication
                </span>
                <p className='mt-2 font-serif text-xl text-[#101A32]'>
                  ValueJet
                </p>
              </div>

              <div>
                <span className='text-xs uppercase tracking-widest text-[#8B8B8B]'>
                  Edition
                </span>
                <p className='mt-2 font-serif text-xl text-[#101A32]'>
                  4th Quarter
                </p>
              </div>

              <div>
                <span className='text-xs uppercase tracking-widest text-[#8B8B8B]'>
                  Featured pages
                </span>
                <p className='mt-2 font-serif text-xl text-[#101A32]'>69–70</p>
              </div>

              <div>
                <span className='text-xs uppercase tracking-widest text-[#8B8B8B]'>
                  Category
                </span>
                <p className='mt-2 font-serif text-xl text-[#101A32]'>
                  Spotlight Brand
                </p>
              </div>
            </div>

            <p className='mt-8 text-sm leading-7 text-[#667085]'>
              This feature highlights the vision, community outreach,
              mentorship, empowerment initiatives and sustainable opportunities
              being built through Chayil Global.
            </p>

            {/* Read Full Magazine Button */}
            <motion.a
              href={magazinePdf}
              target='_blank'
              rel='noopener noreferrer'
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className='mt-9 inline-flex w-fit items-center justify-center gap-3 rounded-full bg-[#702C42] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#702C42]/15 transition-colors duration-300 hover:bg-[#542031]'>
              <span>Read the Full Magazine</span>
              <span aria-hidden='true'>↗</span>
            </motion.a>

            <p className='mt-3 text-xs text-[#8B8B8B]'>
              Opens the complete ValueJet Q4 2026 publication.
            </p>
          </div>

          <a
            href={overview}
            target='_blank'
            rel='noreferrer'
            className='group block overflow-hidden bg-[#E8E3DD]'
            aria-label='View the ValueJet Magazine feature overview'>
            <img
              src={overview}
              alt='ValueJet Magazine cover and Chayil Global feature overview'
              className='h-full min-h-[420px] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]'
              loading='lazy'
            />
          </a>
        </motion.div>

        {/* Magazine pages */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className='mt-20'>
          <div className='mb-8 flex items-end justify-between gap-4'>
            <div>
              <span className='text-xs font-semibold uppercase tracking-[0.2em] text-[#702C42]'>
                Inside the publication
              </span>

              <h3 className='mt-3 font-serif text-3xl text-[#101A32] md:text-4xl'>
                The feature in focus.
              </h3>
            </div>

            <span className='hidden text-sm text-[#8B8B8B] sm:block'>
              Pages 69 – 70
            </span>
          </div>

          <div className='grid gap-7 md:grid-cols-2'>
            {magazineImages.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.src}
                target='_blank'
                rel='noreferrer'
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className='group overflow-hidden rounded-xl border border-[#E9E3DC] bg-white p-3 shadow-sm'>
                <div className='overflow-hidden bg-[#F4F1EC]'>
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading='lazy'
                    className='h-auto w-full transition-transform duration-700 group-hover:scale-[1.015]'
                  />
                </div>

                <div className='flex items-center justify-between px-3 py-4'>
                  <span className='font-serif text-lg text-[#101A32]'>
                    {item.label}
                  </span>

                  <span className='text-sm text-[#702C42] transition-transform duration-300 group-hover:translate-x-1'>
                    View page ↗
                  </span>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Read Full Magazine - Secondary CTA */}
          <div className='mt-10 text-center'>
            <a
              href={magazinePdf}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-3 rounded-full border border-[#702C42] px-7 py-3.5 text-sm font-semibold text-[#702C42] transition-all duration-300 hover:bg-[#702C42] hover:text-white'>
              Explore the Complete Publication
              <span aria-hidden='true'>↗</span>
            </a>
          </div>
        </motion.div>

        {/* Announcement */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className='mx-auto mt-20 max-w-4xl text-center'>
          <span className='text-3xl'>❤️</span>

          <h3 className='mt-5 font-serif text-3xl leading-tight text-[#101A32] md:text-5xl'>
            Another milestone for
            <span className='block text-[#702C42]'>Chayil Ministries.</span>
          </h3>

          <div className='mx-auto mt-7 h-px w-20 bg-[#C5A15B]' />

          <div className='mt-8 space-y-5 text-base leading-8 text-[#667085]'>
            <p>
              We are delighted to share that Chayil Ministries has been featured
              in the 4th Quarter Edition of ValueJet Magazine, on pages 69–70!
            </p>

            <p>
              What a beautiful milestone and another opportunity to give glory
              to God for the work He is doing through this ministry.
            </p>

            <p>
              From our prayer gatherings and discipleship initiatives to lives
              being transformed, families being strengthened and destinies being
              nurtured, we are grateful for every seed sown and every life
              impacted.
            </p>

            <p>
              This feature is more than just a publication; it is a moment to
              reflect on the journey, celebrate the progress and recognise the
              work that continues to unfold.
            </p>

            <p>
              To everyone who has prayed, served, supported and contributed to
              the vision of Chayil Ministries, you are part of this journey!
            </p>
          </div>

          <p className='mt-9 font-serif text-xl italic text-[#702C42] md:text-2xl'>
            We are building, we are flourishing, and the vision continues!
          </p>

          <p className='mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#101A32]'>
            All glory belongs to God. ❤️
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ChayilMagazineFeature;
