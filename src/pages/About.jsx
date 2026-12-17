import { motion } from "framer-motion";
import { useState } from "react";
import profilePic3 from "../images/IMG_7576.JPG";
import familyPic from "../images/familyPic.png";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const About = () => {
  const [storyExpanded, setStoryExpanded] = useState(false);

  return (
    <main className='bg-white text-black overflow-hidden'>
      {/* ================= HERO HEADER ================= */}

      <section className='about-hero bg-white overflow-hidden'>
        <div className='relative max-w-[1380px] mx-auto min-h-[680px] grid lg:grid-cols-[.92fr_1.08fr] items-center gap-10 lg:gap-14 px-6 md:px-10 lg:px-16 py-28'>
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className='relative z-10 max-w-xl'>
            <span className='hero-eyebrow'>THE STORY &amp; THE CALLING</span>
            <h1 className='mt-5 text-[3.4rem] sm:text-[4.25rem] lg:text-[5.4rem] leading-[0.92] font-serif font-semibold text-[#101A32]'>
              Faith in motion.
              <em className='block text-[#702C42]'>Purpose in action.</em>
            </h1>
            <p className='mt-7 max-w-lg text-lg leading-8 text-[#667085]'>
              Prophetic worshipper, apostolic leader and mentor devoted to
              helping people encounter God, heal with wholeness, and walk boldly
              in their God-given purpose.
            </p>
            <a
              href='https://linktr.ee/channellechayil?utm_source=linktree_profile_share&ltsid=ac7aa049-1a4f-42ab-9886-6840bfff87d3'
              target='_blank'
              rel='noopener noreferrer'
              className='premium-primary mt-8'>
              Follow &amp; connect
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className='relative min-h-[520px] lg:min-h-[590px]'>
            <div className='absolute inset-y-0 right-0 w-[92%] overflow-hidden rounded-[0.75rem_5.5rem_0.75rem_5.5rem] bg-[#F5F0E8] shadow-[0_32px_80px_rgba(16,26,50,.16)]'>
              <img
                src={familyPic}
                alt='Channelle Chayil with her family'
                className='w-full h-full object-cover object-top'
              />
              <div className='absolute inset-0 bg-gradient-to-t from-[#101A32]/25 via-transparent to-transparent' />
            </div>
            <div className='absolute left-0 bottom-8 max-w-[220px] border-l-2 border-[#C5A15B] bg-white px-5 py-4 shadow-[0_18px_45px_rgba(16,26,50,.12)]'>
              <p className='text-[0.68rem] font-black uppercase tracking-[0.16em] text-[#702C42]'>
                Worship · Wisdom · Legacy
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= MAIN BIO SECTION ================= */}
      <section className='px-6 py-24 md:py-28'>
        <div className='mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[.82fr_1.18fr] lg:gap-20'>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className='relative'>
            <div className='absolute -left-4 top-8 h-[78%] w-1 bg-[#C5A15B]' />
            <div className='overflow-hidden rounded-[1rem_5rem_1rem_1rem] bg-[#F5F0E8] shadow-[0_28px_70px_rgba(16,26,50,.14)]'>
              <img
                src={profilePic3}
                alt='Channelle Chayil'
                className='h-[540px] w-full object-cover object-bottom sm:h-[620px]'
              />
            </div>
            <div className='absolute -bottom-6 right-5 rounded-sm border border-[#C5A15B]/30 bg-white px-5 py-4 shadow-[0_18px_45px_rgba(16,26,50,.12)]'>
              <p className='text-xs font-black uppercase tracking-[0.16em] text-[#702C42]'>
                South London · Kingdom Calling
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className='space-y-8'>
            <span className='hero-eyebrow'>ROOTED IN FAITH</span>
            <h2 className='max-w-xl text-4xl leading-[.98] text-[#101A32] sm:text-5xl lg:text-6xl font-serif'>
              A life shaped by
              <em className='block text-[#702C42]'>surrender &amp; grace.</em>
            </h2>
            <div className='grid gap-6 border-t border-[#101A32]/10 pt-7'>
              <p className='text-xl leading-9 text-[#252525]'>
                Born to Ghanaian parents and raised in South London, Channelle’s
                journey has been shaped by both cultural heritage and a deep
                personal walk with God. Over the years, her life has been marked
                by seasons of surrender, healing and obedience that ultimately
                led her into ministry and leadership.
              </p>
              <p className='border-l-2 border-[#C5A15B] pl-6 text-lg leading-8 text-[#667085]'>
                Through seasons of surrender, healing and obedience, she
                discovered that true freedom, clarity and purpose are found
                through intimacy with God.
              </p>
              <p className='text-lg leading-8 text-[#667085]'>
                Her heart is to see women healed, strengthened and raised as
                women of faith who lead with wisdom, courage and obedience.
              </p>
              <div
                className={`${storyExpanded ? "grid" : "hidden"} gap-6 md:grid`}
              >
                <p className='text-lg leading-8 text-[#667085]'>
                  Through her own testimony of restoration and transformation,
                  Channelle is passionate about helping others discover that
                  healing, clarity and purpose are found through intimacy with
                  God.
                </p>
                <p className='border-l-2 border-[#702C42]/25 pl-6 text-lg leading-8 text-[#667085]'>
                  Through prophetic ministry, worship, mentorship and teaching,
                  she equips and raises women to walk in faith, alignment and
                  purpose—bringing hope, healing and the light of Christ to
                  overlooked and vulnerable communities.
                </p>
              </div>
              <button
                type='button'
                onClick={() => setStoryExpanded((current) => !current)}
                className='premium-secondary w-fit md:!hidden'
                aria-expanded={storyExpanded}
              >
                {storyExpanded ? "Read less" : "Read more of her story"}
              </button>
            </div>
          </motion.div>
        </div>
      </section>
      {/* ================= FAMILY SECTION ================= */}
      <section className='px-6 py-16 md:py-20'>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className='mx-auto grid max-w-7xl overflow-hidden rounded-[1rem_4.5rem_1rem_4.5rem] bg-[#F8EDEF] lg:grid-cols-[.72fr_1.28fr]'>
          <div className='relative min-h-[300px] overflow-hidden'>
            <img
              src={familyPic}
              alt='Channelle with her family'
              className='absolute inset-0 h-full w-full object-cover object-top'
            />
            <div className='absolute inset-0 bg-[#101A32]/10' />
          </div>
          <div className='flex flex-col justify-center px-7 py-12 md:px-12 lg:px-16'>
            <span className='text-xs font-black uppercase tracking-[0.18em] text-[#702C42]'>
              Home · Faith · Legacy
            </span>
            <h3 className='mt-4 text-4xl leading-[.98] text-[#101A32] md:text-5xl font-serif'>
              Family at the heart
              <em className='block text-[#702C42]'>of everything.</em>
            </h3>
            <p className='mt-6 max-w-2xl text-lg leading-8 text-[#667085]'>
              Channelle lives in London with her husband and son. Family remains
              central to her life and ministry—and she believes that faith, love
              and strong values begin in the home.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ================= MINISTRY SECTION ================= */}
      <section className='px-6 py-24 md:py-28'>
        <div className='mx-auto max-w-7xl rounded-[1rem_5rem_1rem_1rem] bg-[#101A32] px-7 py-14 text-white md:px-14 lg:px-20 lg:py-20'>
          <div className='grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:items-end'>
            <div>
              <h2
                className='text-4xl leading-[.96] text-white md:text-6xl font-serif'>
                The Ministry.
                <em className='block text-[#C5A15B]'>The Movement.</em>
              </h2>
            </div>

            <motion.p
              initial='initial'
              whileInView='animate'
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className='max-w-2xl text-lg leading-8 text-white/75 lg:justify-self-end'>
              Channelle is the founder and visionary of God’s Chayil Daughters,
              a global community of prayer-filled, purpose-driven women who
              gather for prayer, discipleship, and charitable impact.
            </motion.p>
          </div>

          <div className='mt-12 grid overflow-hidden border-t border-white/15 md:grid-cols-[1.18fr_.82fr_1fr]'>
            {[
              [
                "01",
                "Prayer",
                "THE SECRET PLACE",
                "Creating space for intercession, discernment and spiritual alignment.",
              ],
              [
                "02",
                "Formation",
                "THE FORMATION ROOM",
                "Equipping women through discipleship, mentorship and kingdom leadership.",
              ],
              [
                "03",
                "Service",
                "THE MARKETPLACE",
                "Serving widows, single mothers and vulnerable communities across Africa.",
              ],
            ].map(([number, title, eyebrow, text], index) => (
              <div
                key={number}
                className={`border-b border-white/15 px-1 py-8 md:min-h-[280px] md:border-b-0 md:border-r md:border-white/15 last:border-r-0 ${
                  index === 0
                    ? "md:px-10 md:pt-14"
                    : index === 1
                      ? "md:bg-white/[0.025] md:px-8 md:pt-8"
                      : "md:px-8 md:pt-12"
                }`}
              >
                <div className='flex items-start justify-between gap-4'>
                  <span className='text-xs font-black tracking-[0.16em] text-[#C5A15B]'>
                    {number}
                  </span>
                  <span className='text-[10px] font-bold uppercase tracking-[0.16em] text-white/40'>
                    {eyebrow}
                  </span>
                </div>
                <h3 className='mt-2 text-3xl font-serif'>{title}</h3>
                <p className='mt-4 text-sm leading-7 text-white/65'>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WORSHIP + MENTORSHIP ================= */}
      <section className='px-6 pb-28 pt-8'>
        <div className='mx-auto max-w-7xl'>
          <div className='mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between'>
            <div>
              <span className='hero-eyebrow'>HOW SHE SERVES</span>
              <h2 className='mt-4 text-4xl leading-[.96] text-[#101A32] md:text-6xl font-serif'>
                Presence. Formation.
                <em className='block text-[#702C42]'>Lasting impact.</em>
              </h2>
            </div>
          </div>
          <div className='grid gap-8 md:grid-cols-[1.12fr_.88fr] md:items-stretch'>
            {/* Prophetic Worship */}
            <motion.div
              initial='initial'
              whileInView='animate'
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className='relative overflow-hidden rounded-[1rem_4.5rem_1rem_1rem] bg-[#F8EDEF] px-7 py-10 md:px-10 md:py-12'>
              <span className='text-xs font-black uppercase tracking-[0.18em] text-[#702C42]'>
                01 / Worship
              </span>
              <h3 className='mt-5 text-3xl md:text-4xl font-serif text-[#101A32]'>
                Worshipping Evangelist
              </h3>
              <p className='mt-6 max-w-xl text-lg leading-8 text-[#667085]'>
                Channelle carries a ministry that draws people into deeper
                intimacy with God. Her worship is rooted in surrender,
                repentance and encounter—making room for prophetic
                encouragement, breakthrough and clear spiritual direction.
              </p>
            </motion.div>

            {/* Mentorship */}
            <motion.div
              initial='initial'
              whileInView='animate'
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className='relative overflow-hidden rounded-[4.5rem_1rem_4.5rem_1rem] border border-[#101A32]/10 bg-white px-7 py-10 md:px-10 md:py-12 shadow-[0_24px_60px_rgba(16,26,50,.08)]'>
              <span className='text-xs font-black uppercase tracking-[0.18em] text-[#702C42]'>
                02 / Mentorship
              </span>
              <h3 className='mt-5 text-3xl md:text-4xl font-serif text-[#101A32]'>
                Mentorship &amp; Leadership
              </h3>
              <p className='mt-6 max-w-xl text-lg leading-8 text-[#667085]'>
                Alongside ministry, Channelle mentors women pursuing spiritual
                growth, healing and clarity of purpose. Through discipleship,
                prayer and practical guidance, she builds confidence, wisdom and
                strong foundations for Kingdom leadership.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
