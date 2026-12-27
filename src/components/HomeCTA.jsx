import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import communityImage from "../images/IMG_7576.JPG";

const HomeCTA = () => {
  return (
    <section className='relative overflow-hidden px-6 py-12 md:py-16'>
      <motion.div
        className='home-community-cta relative max-w-[1380px] mx-auto min-h-[440px] overflow-hidden rounded-[1.25rem_5.5rem_1.25rem_5.5rem] bg-[#101A32] text-white'
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}>
        <img
          src={communityImage}
          alt='Channelle Chayil'
          className='absolute inset-0 h-full w-full object-cover object-[center_35%]'
        />
        <div className='absolute inset-0 bg-gradient-to-r from-[#101A32]/95 via-[#101A32]/68 to-[#702C42]/20' />
        <div className='relative z-10 max-w-2xl px-7 py-16 md:px-16 md:py-20'>
          <span className='text-xs font-black uppercase tracking-[0.18em] text-[#C5A15B]'>
            YOUR NEXT STEP
          </span>
          <motion.h2
            className='mt-5 text-4xl md:text-6xl font-serif font-semibold leading-[.96]'
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}>
            Step into what God is doing.
          </motion.h2>

          <motion.p
            className='mt-6 max-w-xl text-lg md:text-xl leading-8 text-white/85'
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}>
            Whether you want to be inspired through worship and music, explore
            mentorship, or invite Channelle to speak, take the next step to
            engage with her ministry today.
          </motion.p>

          <motion.div
            className='flex flex-col sm:flex-row justify-center gap-6 mt-8'
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}>
            <Link
              to='/chayil-daughters'
              className='premium-primary border-white bg-black text-[#101A32]'>
              Join the Community
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HomeCTA;
