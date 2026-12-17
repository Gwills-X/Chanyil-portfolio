import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const ministryAreas = [
  {
    title: "Prophetic Worship",
    text: "Leading people into deep intimacy with God where healing, freedom, and prophetic direction are released.",
  },
  {
    title: "Mentorship & Leadership",
    text: "Equipping women with the wisdom, character, and spiritual depth needed to walk confidently in their calling.",
  },
  {
    title: "Prayer & Community",
    text: "Building a global community of women committed to prayer, spiritual growth, and kingdom impact.",
  },
];

const MinistryFocus = () => {
  return (
    <section className='py-28 px-6 bg-white'>
      <div className='max-w-6xl mx-auto grid md:grid-cols-[.65fr_1.35fr] gap-10 items-end mb-14'>
        <motion.h2
          initial='initial'
          whileInView='animate'
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className='text-4xl md:text-6xl font-serif'>
          <span className='hero-eyebrow block mb-4'>THE ASSIGNMENT</span>
          Called.<br /><em className='text-[#702C42]'>Equipped. Sent.</em>
        </motion.h2>

        <motion.p
          initial='initial'
          whileInView='animate'
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.1 }}
          className='text-lg text-gray-600 max-w-2xl md:justify-self-end'>
          This is more than ministry—it is a movement of surrendered hearts,
          sharpened leaders and women carrying Kingdom purpose into every room.
        </motion.p>
      </div>

      <div className='max-w-6xl mx-auto border-y border-[#101A32]/10 grid md:grid-cols-3'>
        {ministryAreas.map((area, index) => (
          <motion.div
            key={index}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className='px-7 py-10 md:border-r md:last:border-r-0 border-[#101A32]/10 hover:bg-[#F8EDEF]/50 transition'>
            <span className='text-xs font-black tracking-[0.18em] text-[#C5A15B]'>
              0{index + 1}
            </span>
            <h3 className='text-2xl font-serif mb-4'>{area.title}</h3>

            <p className='text-gray-700 leading-relaxed'>{area.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default MinistryFocus;
