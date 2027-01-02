import { motion } from "framer-motion";
import {
  FaArrowUpRightFromSquare,
  FaHeadset,
  FaSeedling,
  FaLaptop,
  FaDownload,
  FaArrowRight,
} from "react-icons/fa6";

import chayilAngelsLogo from "../images/chayil-angels.jpeg";
import chayilLandsLogo from "../images/chayil-lands.jpeg";
import chayil_digital from "../images/chayil_digital.jpg";

const consultationLink =
  "https://calendly.com/channellechayil/free-consultation-call";

const ventures = [
  {
    number: "01",
    name: "CHAYIL ANGELS",
    tagline: "Reliable Support. Effective Leadership. Room to Grow.",
    logo: chayilAngelsLogo,
    icon: FaHeadset,
    description: "You have a vision to build. We help you manage the details.",
    paragraphs: [
      "Chayil Angels provides trained administrative support to ministries, businesses, community organisations and leaders who need reliable assistance to manage responsibilities, streamline operations and focus on growth.",
      "Whether you're leading a ministry, building a business or growing an organisation, we're here to help you work smarter.",
    ],
    closing: "Build with purpose. Delegate with confidence.",
    button: "Enquire About Administrative Support",
  },
  {
    number: "02",
    name: "CHAYIL LANDS, FARMS & PROPERTIES",
    tagline:
      "Investing in Land. Developing Opportunities. Building Generational Assets.",
    logo: chayilLandsLogo,
    icon: FaSeedling,
    paragraphs: [
      "With an initial focus on Nigeria and a wider vision for Africa, Chayil Lands, Farms & Properties explores opportunities across land acquisition, agriculture, farming and property development.",
      "We are welcoming conversations with investors, strategic partners and industry collaborators who share our vision for sustainable development and long-term value creation.",
    ],
    closing: "Explore the vision. Discover the opportunities.",
    button: "Discuss a Partnership Opportunity",
    brochure: true,
  },
  {
    number: "03",
    name: "CHAYIL DIGITAL",
    tagline: "Creative Solutions. Digital Impact.",
    logo: chayil_digital,
    icon: FaLaptop,
    paragraphs: [
      "Chayil Digital provides creative and digital solutions that help businesses, ministries, entrepreneurs and organisations communicate their vision, strengthen their online presence and connect with their audiences.",
      "Our services include graphic design, promotional materials, AI-powered video creation, video editing and website design.",
      "Whether you're building a brand, promoting a service or establishing your digital presence, we help bring your ideas to life through creative, practical and professional digital solutions.",
    ],
    closing: "Have a project in mind? We'd love to hear from you.",
    button: "Contact Chayil Digital",
  },
];

const ChayilVentures = () => {
  return (
    <section
      id='our-ventures'
      className='relative overflow-hidden bg-[#F8EDEF] px-6 py-20 md:py-24'>
      <div className='pointer-events-none absolute -right-40 top-20 h-60 w-60 rounded-full bg-[#C5A15B]/10 blur-[110px]' />
      <div className='pointer-events-none absolute -left-40 bottom-0 h-60 w-60 rounded-full bg-[#702C42]/5 blur-[110px]' />

      <div className='relative mx-auto max-w-7xl'>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className='mb-12 text-center'>
          <span className='hero-eyebrow'>BEYOND THE VISION</span>

          <h2 className='mt-5 font-serif text-4xl font-semibold leading-tight text-[#101A32] md:text-6xl'>
            Our Kingdom
            <em className='block text-[#702C42]'>Ventures.</em>
          </h2>

          <p className='mx-auto mt-5 max-w-2xl text-base leading-8 text-[#667085] md:text-lg'>
            Discover the initiatives bringing our vision to life through
            enterprise, creativity and meaningful opportunities.
          </p>

          <div className='mx-auto mt-7 h-1 w-16 rounded-full bg-[#C5A15B]' />
        </motion.div>

        {/* Venture cards */}
        <div className='space-y-7'>
          {ventures.map((venture, index) => {
            const Icon = venture.icon;

            return (
              <motion.article
                key={venture.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.08,
                }}
                className='group grid overflow-hidden rounded-[1.5rem] border border-[#101A32]/10 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.75fr_1.25fr]'>
                {/* Logo area */}
                <div className='relative flex min-h-[260px] items-center justify-center overflow-hidden bg-[#101A32] p-8 md:min-h-[390px] md:p-10'>
                  <div className='absolute -right-16 -top-16 h-35 w-35 rounded-full border border-[#C5A15B]/20 transition-transform duration-700 group-hover:scale-125' />

                  <div className='absolute -bottom-20 -left-16 h-35 w-35 rounded-full border border-[#702C42]/40' />

                  <div className='relative z-10 flex w-full items-center justify-center'>
                    {venture.logo ? (
                      <img
                        src={venture.logo}
                        alt={`${venture.name} logo`}
                        className={`max-h-64 w-full max-w-[290px] object-contain transition-transform duration-700 group-hover:scale-105 ${venture.number === "03" ? "max-h-100" : "max-h-64"}`}
                      />
                    ) : (
                      <div className='flex flex-col items-center text-center'>
                        <div className='mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-[#C5A15B]/40 bg-[#C5A15B]/10 text-[#C5A15B] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110'>
                          <Icon size={42} />
                        </div>

                        <span className='font-serif text-3xl font-semibold tracking-[0.12em] text-white'>
                          CHAYIL
                        </span>

                        <span className='mt-2 text-xs font-semibold uppercase tracking-[0.4em] text-[#C5A15B]'>
                          Digital
                        </span>
                      </div>
                    )}
                  </div>

                  <span className='absolute top-6 left-8 text-xs font-bold tracking-[0.25em] text-white/40'>
                    VENTURE {venture.number}
                  </span>
                </div>

                {/* Content area */}
                <div className='flex flex-col justify-center p-7 md:p-10 lg:p-12'>
                  <div className='mb-5 flex items-center gap-3'>
                    <span className='flex h-10 w-10 items-center justify-center rounded-full bg-[#F8EDEF] text-[#702C42]'>
                      <Icon size={17} />
                    </span>

                    <span className='text-xs font-bold uppercase tracking-[0.2em] text-[#C5A15B]'>
                      Venture {venture.number}
                    </span>
                  </div>

                  <h3 className='font-serif text-2xl font-semibold leading-tight text-[#101A32] md:text-3xl'>
                    {venture.name}
                  </h3>

                  <p className='mt-3 text-sm font-semibold leading-7 text-[#702C42] md:text-base'>
                    {venture.tagline}
                  </p>

                  {venture.description && (
                    <p className='mt-6 border-l-2 border-[#C5A15B] pl-4 text-base font-semibold leading-7 text-[#101A32]'>
                      {venture.description}
                    </p>
                  )}

                  <div className='mt-5 space-y-4 text-sm leading-8 text-[#667085] md:text-base'>
                    {venture.paragraphs.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>{paragraph}</p>
                    ))}
                  </div>

                  <p className='mt-6 font-semibold leading-7 text-[#101A32]'>
                    {venture.closing}
                  </p>

                  {/* Buttons */}
                  <div className='mt-7 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap'>
                    {venture.brochure && (
                      <a
                        href='/brochures/INVESTOR-BROCHURE.pdf'
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center bg-amber-700 gap-3 rounded-md border border-[#C5A15B] px-5 py-3.5 text-sm font-semibold text-[#101A32] transition-all duration-300   hover:bg-[#101A32]'>
                        <FaDownload size={15} />
                        Download Our Brochure
                        <FaArrowUpRightFromSquare size={13} />
                      </a>
                    )}

                    <a
                      href={consultationLink}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='group/button inline-flex items-center justify-center gap-3 rounded-md bg-[#702C42] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#101A32]'>
                      {venture.button}

                      <FaArrowRight
                        size={14}
                        className='transition-transform duration-300 group-hover/button:translate-x-1'
                      />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Closing statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className='mt-12 rounded-2xl bg-[#101A32] px-7 py-10 text-center md:px-12 md:py-12'>
          <span className='text-xs font-bold uppercase tracking-[0.25em] text-[#C5A15B]'>
            One vision. Multiple expressions.
          </span>

          <h3 className='mx-auto mt-4 max-w-3xl font-serif text-2xl leading-snug text-white md:text-4xl'>
            Building with purpose. Creating opportunities. Advancing lasting
            impact.
          </h3>
        </motion.div>
      </div>
    </section>
  );
};

export default ChayilVentures;
