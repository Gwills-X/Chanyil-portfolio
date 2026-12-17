import { useState } from "react";
import { motion } from "framer-motion";

const faqData = [
  {
    question: "Why do some of Channelle’s programmes have a fee?",
    answer: `The scripture “Freely you have received; freely give” (Matthew 10:8) is something I take seriously.

For that reason, prayer, worship, and the teaching of God’s Word are never behind a paywall. These are gifts from God and they are shared freely.

Courses and programmes however involve structured mentorship, teaching preparation, resources, and significant time investment. In those cases, a fee is applied to support the practical work required to run these programmes well.

I have also seen that when people invest in something, they tend to engage with greater commitment and discipline.

At the same time, there are always free opportunities for prayer, teaching, and discipleship within the community, and community members receive discounted access to programmes.

The heart behind everything is simple: to freely give what God has given, while stewarding the time and resources required to serve people well.`,
  },
];

const CoursesFAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className='px-6 py-24 md:py-28'>
      <div className='mx-auto max-w-5xl overflow-hidden rounded-[1.25rem_5rem_1.25rem_5rem] border border-[#101A32]/10 bg-[#F8EDEF] px-7 py-12 md:px-12'>
        <div className='mb-10 max-w-2xl'>
          <span className='hero-eyebrow'>GOOD TO KNOW</span>
          <h2 className='mt-4 text-4xl leading-[.96] text-[#101A32] md:text-6xl font-serif'>
            Frequently asked
            <em className='block text-[#702C42]'>questions.</em>
          </h2>
        </div>

        {faqData.map((faq, index) => (
          <div key={index} className='border-b border-gray-200 py-6'>
            <button
              onClick={() => toggleFAQ(index)}
              className='w-full text-left flex justify-between items-center text-xl font-serif'>
              {faq.question}
              <span className='text-2xl'>
                {openIndex === index ? "−" : "+"}
              </span>
            </button>

            {openIndex === index && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className='mt-6 text-gray-700 space-y-4 leading-relaxed'>
                {faq.answer.split("\n\n").map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </motion.div>
            )}
          </div>
        ))}

        {/* CONTACT NOTE */}
        <div className='mt-12 text-center text-gray-700 leading-relaxed'>
          <p>
            If finances are a genuine barrier, please feel free to reach out. We
            never want cost to prevent someone from growing spiritually.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CoursesFAQ;
