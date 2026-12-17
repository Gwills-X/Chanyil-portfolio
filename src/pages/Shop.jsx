import { motion } from "framer-motion";

// Assuming you'll assign the correct image to the correct book
import book1 from "../images/WhatsApp Image 2026-03-10 at 8.26.02 AM (1).jpeg";
import book2 from "../images/prayerWatches.png";
import book3 from "../images/hebrewCalendar.jpeg";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const resources = [
  {
    title: "Grace for the Journey",
    subtitle: "A Prayer Guide for Mothers Raising SEN Children",
    description: (
      <div className='space-y-4'>
        <p>
          Raising a child with autism or special educational needs can feel
          overwhelming. As a mother of an autistic child myself, prayer has been
          my greatest source of strength.
        </p>
        <p className='font-medium text-gray-900 italic'>This guide contains:</p>
        <ul className='list-disc pl-5 space-y-2'>
          <li>Heartfelt prayers for peace and wisdom</li>
          <li>Strength for the weary moments</li>
          <li>Faith-based encouragement for your unique journey</li>
        </ul>
        <p>You are not alone — God is with you every step of the way.</p>
      </div>
    ),
    link: "https://payhip.com/b/72H06",
    image: book1,
  },
  {
    title: "Understanding the Eight Prayer Watches",
    subtitle: "Strategic Spiritual Alignment",
    description: (
      <div className='space-y-4'>
        <p>
          This free guide introduces the <strong>Eight Prayer Watches</strong>
          —key times throughout the day and night where prayer becomes
          especially powerful and intentional.
        </p>
        <div className='bg-gray-50 p-4 border-l-4 border-black italic'>
          ✨ Simple. Insightful. Transformational.
        </div>
        <p>
          Learn how to align your prayer life with God’s timing, pray with
          greater clarity, and grow in spiritual awareness. Perfect for anyone
          looking to deepen their prayer life and consistency.
        </p>
      </div>
    ),
    link: "https://payhip.com/b/ykmEh",
    image: book2,
  },
  {
    title: "The Hebrew Calendar",
    subtitle: "A Prophetic Resource for Alignment",
    description: (
      <div className='space-y-4'>
        <p>
          This is more than a calendar; this is a{" "}
          <strong>spiritual roadmap</strong>. Understand the Hebrew Calendar
          through a Kingdom lens—learning the seasons, patterns, and prophetic
          movements of God.
        </p>
        <p className='font-semibold text-black uppercase text-sm tracking-widest'>
          Each month reveals:
        </p>
        <ul className='grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm'>
          <li>✨ Spiritual themes & assignments</li>
          <li>✨ Biblical tribes of the season</li>
          <li>✨ Scriptures for meditation</li>
          <li>✨ Prophetic insights</li>
        </ul>
        <p className='text-gray-900 font-serif italic'>
          "You are not called to live randomly. You are called to move in rhythm
          with Heaven."
        </p>
      </div>
    ),
    link: "https://payhip.com/b/AKujq",
    image: book3,
  },
];

const Shop = () => {
  return (
    <main className='shop-page bg-white text-black overflow-hidden'>
      {/* HERO SECTION */}
      <section className='shop-hero px-6 pb-16 pt-28 md:pb-20 md:pt-32'>
        <motion.div
          initial='initial'
          animate='animate'
          variants={fadeUp}
          transition={{ duration: 0.8 }}
          className='mx-auto max-w-7xl'>
          <span className='hero-eyebrow'>TOOLS FOR THE JOURNEY</span>
          <h1 className='mt-5 max-w-4xl text-5xl leading-[.94] md:text-7xl font-serif text-[#101A32]'>
            Faith for real life.
            <em className='block text-[#702C42]'>Wisdom you can carry.</em>
          </h1>
          <p className='mt-7 max-w-2xl text-lg leading-8 text-[#667085] md:text-xl'>
            Practical resources for prayer, motherhood, prophetic alignment and
            deeper intimacy with God.
          </p>
        </motion.div>
      </section>

      {/* RESOURCES SECTION */}
      <section className='px-6 py-20 md:py-24'>
        <div className='mx-auto max-w-7xl space-y-24 md:space-y-32'>
          {resources.map((resource, index) => (
            <div
              key={index}
              className={`grid items-center gap-10 lg:grid-cols-[.82fr_1.18fr] lg:gap-16 ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* SINGLE BOOK IMAGE */}
              <motion.div
                initial='initial'
                whileInView='animate'
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.7 }}
                className='relative flex justify-center'>
                <div className='absolute -left-4 top-8 h-[78%] w-1 bg-[#C5A15B]' />
                <img
                  src={resource.image}
                  alt={resource.title}
                  className='relative z-10 max-h-[520px] w-full max-w-md object-contain shadow-[0_28px_70px_rgba(16,26,50,.14)] transition-transform duration-500 hover:-translate-y-2'
                />
              </motion.div>

              {/* BOOK DETAILS */}
              <motion.div
                initial='initial'
                whileInView='animate'
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.7 }}
                className='space-y-6 border-t border-[#101A32]/10 pt-8'>
                <div>
                  <h2 className='text-3xl font-serif font-bold text-gray-900'>
                    {resource.title}
                  </h2>
                  <p className='text-gray-500 font-medium mt-1'>
                    {resource.subtitle}
                  </p>
                </div>

                <div className='text-gray-700 text-lg leading-relaxed'>
                  {resource.description}
                </div>

                <a
                  href={resource.link}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='premium-primary mt-5'>
                  Get the Resource
                </a>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* PERSONAL NOTE */}
      <section className='px-6 py-20 md:py-24'>
        <motion.div
          initial='initial'
          whileInView='animate'
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className='mx-auto grid max-w-7xl overflow-hidden rounded-[1.25rem_5rem_1.25rem_5rem] bg-[#F8EDEF] lg:grid-cols-[.72fr_1.28fr]'>
          <div className='flex flex-col justify-center bg-[#101A32] px-7 py-12 text-white md:px-12'>
            <span className='text-xs font-black uppercase tracking-[0.18em] text-[#C5A15B]'>
              From Channelle
            </span>
            <h2 className='mt-4 text-4xl leading-[.98] md:text-5xl font-serif'>
              A personal
              <em className='block text-[#C5A15B]'>note.</em>
            </h2>
          </div>
          <div className='grid gap-6 px-7 py-12 md:px-12 md:py-16'>
            <div className='space-y-6 text-lg text-[#667085] leading-8 font-serif italic'>
            <p>
              "Many of these resources were first written in private moments
              with God — through prayer, surrender, and obedience."
            </p>
            <p>
              "They are not simply teachings, but tools that have helped shape
              my own journey of healing, leadership, motherhood, and faith."
            </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* COMMUNITY CTA */}
      <section className='px-6 pb-24 pt-8 md:pb-28'>
        <motion.div
          initial='initial'
          whileInView='animate'
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className='mx-auto overflow-hidden rounded-[1.25rem_5.5rem_1.25rem_5.5rem] bg-[#101A32] px-7 py-14 text-center text-white md:px-14 md:py-16'>
          <span className='text-xs font-black uppercase tracking-[0.18em] text-[#C5A15B]'>
            Keep growing
          </span>
          <h2 className='mt-5 text-4xl md:text-6xl font-serif'>
            Join the <em className='text-[#C5A15B]'>community.</em>
          </h2>
          <p className='mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/70'>
            Walk in faith, purpose and obedience alongside women across the
            world.
          </p>
          <a
            href='https://chat.whatsapp.com/EOnBG5GXi7tIIIASheh5rd?mode=hq2tcli'
            target='_blank'
            rel='noopener noreferrer'
            className='premium-primary mt-8 border-[#C5A15B] bg-[#C5A15B] text-[#101A32]'>
            Join the Daughters
          </a>
        </motion.div>
      </section>
    </main>
  );
};

export default Shop;
