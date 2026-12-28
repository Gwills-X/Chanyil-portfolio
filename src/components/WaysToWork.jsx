import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
};

const services = [
  // {
  //   title: "Sacred Prayer",
  //   description:
  //     "Short prayer sessions for encouragement, support, and spiritual strengthening during important moments or challenging seasons.",
  //   // button: "Reserve a Prayer Call",
  //   // link: "https://calendly.com/channellechayil/prayer-call",
  // },
  {
    title: "Rise & Lead",
    description:
      "A deeper journey of mentorship and leadership development for women ready to grow spiritually and step into their calling.",
    button: "Enter the Programme",
    link: "/courses",
  },
  {
    title: "Fuel for the Journey",
    description:
      "Faith-based teachings, prayer guides, and resources designed to support your spiritual journey and personal growth.",
    button: "Explore Resources",
    link: "/shop",
  },
];

const WaysToWork = () => {
  return (
    <section className='py-24 px-6 bg-gray-50'>
      <div className='max-w-6xl mx-auto'>
        {/* SECTION TITLE */}
        <div className='mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-5'>
          <div>
            <span className='hero-eyebrow'>START WHERE YOU ARE</span>
            <h2 className='mt-4 text-4xl md:text-6xl font-serif text-[#101A32]'>
              Let’s <em className='text-[#702C42]'>build</em> what’s next.
            </h2>
          </div>
          <p className='max-w-md text-lg text-[#667085] leading-8'>
            Faith-filled support for your next brave step—whether you need
            prayer, mentorship or practical resources.
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className='grid md:grid-cols-3 gap-8'>
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial='initial'
              whileInView='whileInView'
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`bg-white p-8 md:p-10 shadow-sm hover:shadow-lg transition ${
                index === 1 ? "md:-translate-y-6" : ""
              }`}>
              <h3 className='text-2xl font-serif mb-4'>{service.title}</h3>

              <p className='text-gray-700 mb-6 leading-relaxed'>
                {service.description}
              </p>

              {service.link && (
                <a
                  href={service.link}
                  target={service.link.startsWith("http") ? "_blank" : "_self"}
                  rel='noopener noreferrer'
                  className='premium-primary mt-2'>
                  {service.button}
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WaysToWork;
