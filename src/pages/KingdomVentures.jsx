import { motion } from "framer-motion";
import chayilLogo from "../images/image.png";

import ChayilVentures from "../components/ChayilVentures";

const ChayilKingdomGlobal = () => {
  return (
    <main className='kingdom-page bg-white overflow-x-hidden selection:bg-[#C5A15B] selection:text-white'>
      {/* ================= SECTION 1: CHAYIL KINGDOM =================
      <section className='px-6 pb-16 pt-28 md:pb-24 md:pt-32'>
        <div className='mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16'>
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className='max-w-xl'>
            <div className='mb-8 w-50'>
              <img
                src={chayilLogo}
                alt='Chayil Kingdom Impact'
                className='h-auto w-full object-contain'
              />
            </div>
            <span className='hero-eyebrow'>STRATEGIC KINGDOM PARTNERSHIP</span>
            <h1 className='mt-5 text-5xl leading-[.94] md:text-7xl font-serif font-semibold text-[#101A32]'>
              Impact beyond
              <em className='block text-[#702C42]'>a moment.</em>
            </h1>
            <p className='mt-7 max-w-lg text-lg leading-8 text-[#667085]'>
              Chayil Kingdom Impact advances the Gospel through intentional,
              high-impact missions and Kingdom projects across nations.
            </p>
            <p className='mt-5 max-w-lg border-l-2 border-[#C5A15B] pl-5 text-base leading-8 text-[#667085]'>
              Through strategic partnerships, we support transformative work—
              reaching underserved communities, empowering lives and
              establishing lasting spiritual and economic impact.
            </p>
            <a
              href='https://linktr.ee/channellechayil'
              target='_blank'
              rel='noopener noreferrer'
              className='premium-primary mt-8'>
              Become a Kingdom Partner
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className='relative min-h-[560px] overflow-hidden rounded-[1.25rem_5.5rem_1.25rem_5.5rem] bg-[#101A32] px-7 py-10 text-white md:px-12 md:py-14'>
            <div className='absolute -right-10 -top-10 h-28 w-28 rounded-full border border-[#C5A15B]/20 md:h-36 md:w-36' />
            <div className='absolute -bottom-10 -left-10 h-24 w-24 rounded-full border border-[#702C42]/55 md:h-32 md:w-32' />
            <div className='relative z-10'>
              <span className='text-xs font-black uppercase tracking-[0.18em] text-[#C5A15B]'>
                Kingdom stewardship
              </span>
              <blockquote className='mt-8 max-w-md font-serif text-4xl leading-[1.05] md:text-5xl'>
                “This is more than giving. This is Kingdom stewardship in
                action.”
              </blockquote>
              <div className='mt-12 grid gap-px border-y border-white/10 sm:grid-cols-3'>
                {[
                  ["01", "Nations", "Mission reach"],
                  ["02", "People", "Lives empowered"],
                  ["03", "Legacy", "Impact sustained"],
                ].map(([number, title, text]) => (
                  <div
                    key={number}
                    className='border-b border-white/10 py-6 sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0'>
                    <span className='text-xs font-black tracking-[0.16em] text-[#C5A15B]'>
                      {number}
                    </span>
                    <h3 className='mt-3 font-serif text-2xl'>{title}</h3>
                    <p className='mt-2 text-xs leading-6 text-white/58'>
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section> */}

      {/* ================= SECTION 2: CHAYIL GLOBAL ================= */}
      <section className='px-6 pb-16 pt-28 md:pb-24 md:pt-28'>
        <motion.div
          className='mx-auto overflow-hidden rounded-[1.25rem_5.5rem_1.25rem_5.5rem] border border-[#101A32]/10 bg-[#F8EDEF]'
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}>
          <div className='grid lg:grid-cols-[1.12fr_.88fr]'>
            <div className='px-7 py-12 md:px-14 md:py-16'>
              <span className='hero-eyebrow'>THE ENTERPRISE VISION</span>
              <h2 className='mt-5 text-5xl leading-[.94] md:text-7xl font-serif text-[#101A32]'>
                Chayil
                <em className='block text-[#702C42]'>Global.</em>
              </h2>
              <p className='mt-7 max-w-2xl text-lg leading-8 text-[#667085]'>
                A Kingdom-focused enterprise group committed to building and
                scaling high-impact ventures across leadership, enterprise and
                global development.
              </p>
              <p className='mt-5 max-w-2xl border-l-2 border-[#C5A15B] pl-5 text-base leading-8 text-[#667085]'>
                Strategic investments and innovative ventures—including land
                development, media, education and infrastructure—create
                sustainable wealth, influence and long-term impact across
                nations.
              </p>
            </div>

            <div className='border-t border-[#101A32]/10 bg-white px-7 py-10 md:px-10 lg:border-l lg:border-t-0'>
              <span className='text-xs font-black uppercase tracking-[0.18em] text-[#702C42]'>
                Our model
              </span>
              <div className='mt-6 grid gap-px border-y border-[#101A32]/10'>
                {[
                  ["01", "Build", "with excellence"],
                  ["02", "Multiply", "with purpose"],
                  ["03", "Advance", "the Kingdom"],
                ].map(([number, title, text]) => (
                  <div
                    key={number}
                    className='grid grid-cols-[52px_1fr] items-center border-b border-[#101A32]/10 py-6 last:border-b-0'>
                    <span className='text-xs font-black tracking-[0.16em] text-[#C5A15B]'>
                      {number}
                    </span>
                    <p className='font-serif text-2xl text-[#101A32]'>
                      {title} <em className='text-[#702C42]'>{text}</em>
                    </p>
                  </div>
                ))}
              </div>
              <p className='mt-7 text-sm italic leading-7 text-[#667085]'>
                A portion of all ventures directly supports Chayil Kingdom
                Impact initiatives—ensuring enterprise and mission move
                together.
              </p>
              <div className='mt-8 inline-flex border-b-2 border-[#C5A15B] pb-2 text-sm font-black uppercase tracking-[0.16em] text-[#101A32]'>
                Coming soon
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================= SECTION 3: CHAYIL VENTURES ================= */}
      <ChayilVentures />
    </main>
  );
};

export default ChayilKingdomGlobal;
