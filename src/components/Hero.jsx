import { motion } from "framer-motion";
import profilePic from "../images/WhatsApp Image 2026-03-01 at 8.34.09 AM.jpeg";

const Hero = () => {
  return (
    <section className='home-hero relative overflow-hidden pt-24 md:pt-28'>
      <div className='relative max-w-[1380px] mx-auto grid md:grid-cols-[1.02fr_.98fr] items-center gap-10 lg:gap-20 py-14 md:py-20 px-6 lg:px-12'>
        {/* Left Side: Text */}
        <motion.div
          className='flex-1'
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}>
          <span className='hero-eyebrow'>
            WORSHIP · LEADERSHIP · PURPOSE
          </span>
          <h1 className='text-5xl md:text-5xl font-serif font-bold mb-6'>
            Channelle Chayil Aderinto
          </h1>

          <p className='text-xl md:text-2xl mb-4'>
            Worshipping Evangelist | Apostolic Kingdom Builder | Award Winning
            Leader
          </p>

          <p className='text-lg md:text-xl mb-6'>
            Channelle Chayil Aderinto is a worshipping evangelist, an apostolic
            kingdom builder, and an award-winning leader, passionately guiding
            people into deeper intimacy with God. She empowers others to walk in
            faith, obedience, and purpose, offering prophetic insight and
            practical wisdom to transform lives, build legacy, and advance
            kingdom impact globally.
          </p>

          {/* Buttons */}
          <div className='flex flex-col sm:flex-row gap-4'>
            <a
              href='https://docs.google.com/forms/d/e/1FAIpQLSfkJPwKHWD8LKWUi46auwcdL-3c5_3CLrHcvxiKdRDkxw2AZw/viewform'
              target='_blank'
              rel='noopener noreferrer'
              className='premium-primary text-center'>
              Submit Your Prayer Request
            </a>

            <a
              href='/courses'
              className='premium-secondary text-center'>
              View Courses
            </a>

            <a
              href='/chayil-daughters'
              className='premium-burgundy text-center'>
              Join the Community
            </a>
          </div>
        </motion.div>

        {/* Right Side: Image */}
        <motion.div
          className='flex-1'
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}>
          <img
            src={profilePic}
            alt='Channelle Chayil'
            className='rounded-xl shadow-lg w-full object-cover'
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
