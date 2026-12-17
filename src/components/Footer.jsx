import { motion } from "framer-motion";
import { FaInstagram, FaYoutube, FaLink } from "react-icons/fa";
import myLogo from "../images/GW-Teck_Solution-logo-transparent-removebg-preview.png"; // your logo file

const Footer = () => {
  return (
    <footer className='site-footer bg-black text-white' id='contact'>
      <div className='max-w-7xl mx-auto px-6 pt-16 pb-8'>
        {/* Top Section */}
        <div className='grid grid-cols-1 md:grid-cols-[1.25fr_.75fr_.75fr] gap-10 md:gap-14'>
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}>
            <span className='footer-kicker'>WORSHIP · WORD · WOMEN · KINGDOM</span>
            <h3 className='text-3xl md:text-4xl font-serif mb-5'>Channelle's Ministry</h3>
            <p className='max-w-md text-gray-300 leading-7'>
              Raising surrendered, spirit-led people to live in faith,
              lead with wisdom and carry purpose wherever God sends them.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}>
            <h4 className='text-lg font-semibold mb-4'>Explore</h4>
            <ul className='space-y-3 text-gray-400'>
              <li>
                <a href='/' className='hover:text-white'>
                  Home
                </a>
              </li>
              <li>
                <a href='/about' className='hover:text-white'>
                  About
                </a>
              </li>
              <li>
                <a href='/chayil-daughters' className='hover:text-white'>
                  Chayil Daughters
                </a>
              </li>
              <li>
                <a href='/courses' className='hover:text-white'>
                  Courses &amp; Mentorship
                </a>
              </li>
              <li>
                <a href='/missionstrip' className='hover:text-white'>
                  Mission
                </a>
              </li>
              <li>
                <a href='/testimonials' className='hover:text-white'>
                  Testimonials
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}>
            <h4 className='text-lg font-semibold mb-4'>Connect</h4>
            <div className='flex items-center gap-5'>
              <a
                href='https://www.instagram.com/channellechayil/'
                aria-label='Instagram'
                target='_blank'
                rel='noopener noreferrer'
                className='text-gray-400 hover:text-white text-xl'>
                <FaInstagram />
              </a>

              <a
                href='https://youtube.com/c/ChannelleDebrah?sub_confirmation=1'
                aria-label='YouTube'
                target='_blank'
                rel='noopener noreferrer'
                className='text-gray-400 hover:text-white text-xl'>
                <FaYoutube />
              </a>

              <a
                href='https://linktr.ee/channellechayil'
                aria-label='Linktree'
                target='_blank'
                rel='noopener noreferrer'
                className='text-gray-400 hover:text-white text-xl'>
                <FaLink />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className='border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm'>
          <p>
            © {new Date().getFullYear()} Chayil Ministries. All rights reserved.
          </p>

          {/* Powered by section */}
          <div className=' flex flex-col md:flex-row items-center justify-center '>
            <img
              src={myLogo}
              alt='GW-Teck Solutions Logo'
              className='w-40 h-auto' // adjust size as needed
            />
            <p className='text-gray-400 text-[10px]'>
              Powered by <strong>GW-Teck Solutions</strong> | Contact:
              {"+2348066168225"} |{" "}
              <a href='mailto:godswilleguavoen@gmail.com' className='underline'>
                Email
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
