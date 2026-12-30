import { motion } from "framer-motion";

const Intro = () => {
  return (
    <section className='py-24 px-6 bg-white'>
      <motion.div
        className='max-w-6xl mx-auto grid md:grid-cols-[.72fr_1.28fr] gap-10 md:gap-16 items-start'
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}>
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}>
          <span className='hero-eyebrow'>MEET THE WOMAN</span>
          <motion.h2
            className='mt-5 text-4xl md:text-6xl leading-[.96] font-serif font-semibold text-[#101A32]'
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}>
            Meet Channelle
            <em className='block text-[#702C42]'>Chayil.</em>
          </motion.h2>
        </motion.div>

        <div className='space-y-6'>
          <motion.p
            className='text-xl md:text-2xl leading-9 text-[#252525]'
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}>
            Channelle Chayil is a worshipping evangelist, apostolic kingdom
            builder, prophet, and award-winning leader, and the visionary behind
            God’s Chayil Daughters — a global movement of women devoted to
            prayer, spiritual growth, leadership, and kingdom impact
          </motion.p>

          <motion.p
            className='text-lg leading-8 text-gray-700 border-l border-[#C5A15B] pl-6'
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}>
            Through prophetic ministry, worship, mentorship, and teaching, she
            equips and raises women to walk in faith, alignment, and purpose.
            With a heart for transformation, she is also committed to reaching
            and restoring the overlooked and vulnerable —bringing hope, healing,
            and the light of Christ to those in need.
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
};

export default Intro;
