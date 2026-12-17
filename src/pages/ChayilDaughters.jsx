import { motion } from "framer-motion";
import {
  FaPrayingHands,
  FaBook,
  FaUserFriends,
  FaHandsHelping,
  FaChalkboardTeacher,
} from "react-icons/fa";
import { FaPeopleGroup, FaWhatsapp } from "react-icons/fa6";
import { Link } from "react-router-dom";

import daughtersHero from "../images/IMG-20260204-WA0025.jpg";
import daughtersPic from "../images/WhatsApp Image 2026-03-10 at 11.49.48 AM.jpeg";

// Charity images
import charity1 from "../images/47b226c1-abcb-450d-983b-f1bfa8d36526.jpg";
import charity2 from "../images/IMG-20260114-WA0038.jpg";
import charity3 from "../images/IMG-20260114-WA0029.jpg";
import charity4 from "../images/IMG-20260114-WA0033.jpg";
import charity5 from "../images/IMG-20260114-WA0034.jpg";
import charity6 from "../images/IMG-20260114-WA0035.jpg";

// ================= ACTIVITIES =================
const activities = [
  {
    title: "Prayer & Intercession",
    icon: <FaPrayingHands />,
    description:
      "Engaging in consistent prayer and intercession to support our community spiritually.",
  },
  {
    title: "Bible Studies & Teaching",
    icon: <FaBook />,
    description:
      "Hosting structured Bible studies and teaching sessions to deepen knowledge and faith.",
  },
  {
    title: "Mentorship & Check-Ins",
    icon: <FaUserFriends />,
    description:
      "Providing mentorship and regular check-ins to guide personal and spiritual growth.",
  },
  {
    title: "Charitable & Mission Outreach",
    icon: <FaHandsHelping />,
    description:
      "Organizing charitable initiatives and mission outreach to serve those in need.",
  },
  {
    title: "Leadership & Spiritual Formation",
    icon: <FaChalkboardTeacher />,
    description:
      "Equipping women with leadership skills and spiritual formation to impact communities.",
  },
  {
    title: "Events & Programmes",
    icon: <FaPeopleGroup />,
    description:
      "Faith-led gatherings that empower, build community, and strengthen women.",
  },
];

// ================= TESTIMONIALS =================
const testimonials = [
  {
    name: "Apostle Joseph Seidu",
    text: "Since coming to Ghana, Channelle Chayil has tirelessly poured herself into the lives of widows, orphans, and single mothers. Through her vision and commitment, sustainable systems were established—empowering many widows through farming initiatives, while others were supported to start small businesses. Her impact has gone far beyond relief; she has restored dignity, purpose, and hope.",
  },
  {
    name: "Nanlop",
    text: "Sis Channelle is a devoted minister whose life truly reflects the heart of God. Through God’s Chayil Daughters, many women and young people have been empowered to grow in faith, prayer, leadership, and purpose. Her life of service continues to inspire all who encounter her ministry.",
  },
];

const ChayilDaughters = () => {
  const whatsappGroupLink = "https://chat.whatsapp.com/YourGroupInviteLink";

  const charityImages = [
    charity1,
    charity2,
    charity3,
    charity4,
    charity5,
    charity6,
  ];
  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
  };
  return (
    <main className='bg-white'>
      {/* ================= HEADER ================= */}
      <section className='chayil-hero bg-white overflow-hidden'>
        <div className='relative max-w-[1380px] mx-auto min-h-[680px] grid lg:grid-cols-[0.92fr_1.08fr] items-center gap-10 lg:gap-16 px-6 md:px-10 lg:px-16 py-28'>
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className='relative z-10 max-w-xl'>
            <span className='chayil-eyebrow'>A GLOBAL SISTERHOOD</span>
            <h1 className='mt-5 text-[3.2rem] sm:text-[4.25rem] lg:text-[5.2rem] leading-[0.92] font-serif font-semibold text-[#101A32]'>
              Women of faith,
              <em className='block text-[#702C42]'>rising together.</em>
            </h1>
            <p className='mt-7 max-w-lg text-lg leading-8 text-[#667085]'>
              A community rooted in prayer, sisterhood and purpose—where women
              grow in faith, lead with wisdom, and serve with courage.
            </p>
            <div className='mt-9 flex flex-col sm:flex-row gap-3'>
              <a
                href='https://linktr.ee/godschayildaughters'
                target='_blank'
                rel='noopener noreferrer'
                className='premium-primary'>
                Explore the community
              </a>
              <Link to='/testimonials' className='premium-secondary'>
                Hear the stories
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className='relative min-h-[520px] lg:min-h-[590px]'>
            <div className='absolute inset-y-0 right-0 w-[92%] overflow-hidden rounded-[0.75rem_5.5rem_0.75rem_5.5rem] bg-[#F5F0E8] shadow-[0_32px_80px_rgba(16,26,50,.16)]'>
              <img
                src={daughtersHero}
                alt='God’s Chayil Daughters community gathering'
                className='w-full h-full object-cover object-center'
              />
              <div className='absolute inset-0 bg-gradient-to-t from-[#101A32]/28 via-transparent to-transparent' />
            </div>
            <div className='absolute left-0 bottom-8 max-w-[190px] border-l-2 border-[#C5A15B] bg-white px-5 py-4 shadow-[0_18px_45px_rgba(16,26,50,.12)]'>
              <p className='text-[0.68rem] font-black uppercase tracking-[0.16em] text-[#702C42]'>
                Prayer · Growth · Service
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className='px-6 py-20 md:py-24'>
        <div className='mx-auto grid max-w-7xl items-stretch overflow-hidden rounded-[1.25rem_5rem_1.25rem_5rem] border border-[#101A32]/10 bg-[#F5F0E8] lg:grid-cols-[1.08fr_.92fr]'>
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className='flex flex-col justify-center px-7 py-12 md:px-12 lg:px-16'>
            <span className='hero-eyebrow'>ONE FAMILY · MANY NATIONS</span>
            <h2 className='mt-5 text-4xl leading-[.96] text-[#101A32] md:text-6xl font-serif'>
              A global
              <em className='block text-[#702C42]'>sisterhood.</em>
            </h2>
            <p className='mt-7 max-w-xl text-lg leading-8 text-[#667085]'>
              God’s Chayil Daughters is a community of women across nations,
              gathering for prayer, Bible study, mentorship and charitable
              outreach.
            </p>
            <p className='mt-5 max-w-xl border-l-2 border-[#C5A15B] pl-5 text-base leading-7 text-[#667085]'>
              Together, we build spiritual strength, practical confidence,
              accountability and a culture of courageous service.
            </p>
            <div className='mt-8 flex flex-wrap gap-3'>
              {["Prayer", "Mentorship", "Outreach"].map((item) => (
                <span
                  key={item}
                  className='border border-[#101A32]/12 bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-[#702C42]'>
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.1 }}
            className='relative min-h-[440px] lg:min-h-[620px]'>
            <img
              src={daughtersPic}
              alt="God's Chayil Daughters Community"
              className='absolute inset-0 h-full w-full  object-center'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-[#101A32]/20 via-transparent to-transparent' />
          </motion.div>
        </div>
      </section>

      {/* ================= ACTIVITIES ================= */}
      <section className='px-6 py-24 md:py-28'>
        <div className='mx-auto max-w-7xl'>
          <div className='grid items-end gap-6 md:grid-cols-[.72fr_1.28fr] mb-12'>
            <div>
              <span className='hero-eyebrow'>THE RHYTHM OF OUR COMMUNITY</span>
              <h2 className='mt-4 text-4xl leading-[.96] text-[#101A32] md:text-6xl font-serif'>
                What we
                <em className='block text-[#702C42]'>build together.</em>
              </h2>
            </div>
            <p className='max-w-xl text-lg leading-8 text-[#667085] md:justify-self-end'>
              Every gathering is designed to help women grow in faith, lead with
              conviction and serve with excellence.
            </p>
          </div>

          <div className='grid gap-px overflow-hidden border-y border-[#101A32]/12 bg-[#101A32]/12 md:grid-cols-12'>
            {activities.map((item, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className={`group min-h-[230px] px-7 py-8 md:px-8 md:py-9 ${
                  index === 0
                    ? "bg-[#101A32] text-white md:col-span-5 md:min-h-[330px]"
                    : index === 1
                      ? "bg-[#F8EDEF] md:col-span-3"
                      : index === 2
                        ? "bg-white md:col-span-4"
                        : index === 3
                          ? "bg-[#702C42] text-white md:col-span-4"
                          : index === 4
                            ? "bg-[#F5F0E8] md:col-span-3"
                            : "bg-white md:col-span-5"
                }`}>
                <div className='flex items-start justify-between gap-5'>
                  <span className='text-xs font-black tracking-[0.18em] text-[#C5A15B]'>
                    0{index + 1}
                  </span>
                  <div className='flex h-12 w-12 items-center justify-center border border-[#C5A15B]/35 text-xl text-[#702C42] transition duration-300 group-hover:-translate-y-1 group-hover:bg-[#101A32] group-hover:text-white'>
                    {item.icon}
                  </div>
                </div>
                <h3
                  className={`mt-8 text-2xl font-serif ${
                    index === 0 || index === 3 ? "text-white" : "text-[#101A32]"
                  }`}>
                  {item.title}
                </h3>
                <p
                  className={`mt-3 max-w-sm text-sm leading-7 ${
                    index === 0 || index === 3
                      ? "text-white/68"
                      : "text-[#667085]"
                  }`}>
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= IMAGES GRID (no Swiper) ================= */}
      <section className='px-6 py-24 md:py-28'>
        <div className='mx-auto max-w-7xl'>
          <div className='grid items-end gap-6 md:grid-cols-[.72fr_1.28fr] mb-12'>
            <div>
              <span className='hero-eyebrow'>LOVE IN ACTION</span>
              <h3 className='mt-4 text-4xl leading-[.96] text-[#101A32] md:text-6xl font-serif'>
                Outreach that
                <em className='block text-[#702C42]'>looks like love.</em>
              </h3>
            </div>
            <p className='max-w-xl text-lg leading-8 text-[#667085] md:justify-self-end'>
              From practical support to shared prayer and community care, every
              encounter carries dignity, hope and the presence of Christ.
            </p>
          </div>

          <div className='outreach-mosaic grid grid-cols-1 gap-4 sm:grid-cols-12'>
            {charityImages.map((img, i) => (
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.07 }}
                className={`group relative overflow-hidden rounded-[1rem] bg-[#F5F0E8] ${
                  i === 0
                    ? "sm:col-span-7 sm:row-span-2 sm:h-[620px]"
                    : i === 1
                      ? "sm:col-span-5 sm:h-[300px]"
                      : i === 2
                        ? "sm:col-span-5 sm:h-[300px]"
                        : i === 3
                          ? "sm:col-span-4 sm:h-[260px]"
                          : i === 4
                            ? "sm:col-span-4 sm:h-[260px]"
                            : "sm:col-span-4 sm:h-[260px]"
                } h-[300px]`}>
                <img
                  src={img}
                  alt={`CHAYIL Ministries outreach ${i + 1}`}
                  className='h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-[#101A32]/45 via-transparent to-transparent opacity-70' />
                <figcaption className='absolute bottom-4 left-4 border-l-2 border-[#C5A15B] pl-3 text-xs font-black uppercase tracking-[0.14em] text-white'>
                  {i === 0
                    ? "Community Care"
                    : i === 1
                      ? "Joy Shared"
                      : i === 2
                        ? "Hands That Serve"
                        : i === 3
                          ? "Faith in Practice"
                          : i === 4
                            ? "Women Empowered"
                            : "Kingdom Impact"}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CHAYIL MINISTRIES ================= */}
      <section className='px-6 py-24 md:py-28'>
        <div className='mx-auto max-w-7xl overflow-hidden rounded-[1.25rem_5.5rem_1.25rem_5.5rem] bg-[#101A32] text-white'>
          <div className='grid lg:grid-cols-[.86fr_1.14fr]'>
            <div className='relative flex flex-col justify-between overflow-hidden px-7 py-12 md:px-12 lg:min-h-[620px] lg:px-16 lg:py-16'>
              <div className='absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#C5A15B]/25' />
              <div className='absolute -bottom-24 right-14 h-52 w-52 rounded-full border border-[#702C42]/70' />
              <div className='relative z-10'>
                <span className='text-xs font-black uppercase tracking-[0.18em] text-[#C5A15B]'>
                  Faith with feet
                </span>
                <h2 className='mt-5 max-w-md text-5xl leading-[.94] md:text-7xl font-serif'>
                  CHAYIL
                  <em className='block text-[#C5A15B]'>Ministries.</em>
                </h2>
              </div>
              <p className='relative z-10 mt-12 max-w-md text-lg leading-8 text-white/72'>
                Restoring dignity, hope and practical support to women and
                children across vulnerable communities—particularly in Africa.
              </p>
            </div>

            <div className='grid content-center gap-px border-t border-white/10 bg-white/10 lg:border-l lg:border-t-0'>
              {[
                [
                  "01",
                  "Women Empowered",
                  "Seed funding and practical support for widows and single mothers.",
                ],
                [
                  "02",
                  "Children Supported",
                  "Food, education, clothing and care through children’s home partnerships.",
                ],
                [
                  "03",
                  "Communities Reached",
                  "Mission and outreach initiatives bringing aid and spiritual encouragement.",
                ],
              ].map(([number, title, text]) => (
                <motion.div
                  key={number}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className='grid grid-cols-[56px_1fr] items-start bg-[#101A32] px-7 py-8 md:px-10 md:py-10'>
                  <span className='text-xs font-black tracking-[0.16em] text-[#C5A15B]'>
                    {number}
                  </span>
                  <div>
                    <h3 className='text-2xl font-serif'>{title}</h3>
                    <p className='mt-3 max-w-md text-sm leading-7 text-white/62'>
                      {text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className='grid border-t border-white/10 md:grid-cols-2'>
            <blockquote className='border-b border-white/10 px-7 py-8 md:border-b-0 md:border-r md:px-10'>
              <p className='font-serif text-xl text-[#F8EDEF]'>
                “For I was hungry and you gave Me food.”
              </p>
              <cite className='mt-3 block text-xs uppercase tracking-[0.14em] text-[#C5A15B]'>
                Matthew 25:35–36
              </cite>
            </blockquote>
            <blockquote className='px-7 py-8 md:px-10'>
              <p className='font-serif text-xl text-[#F8EDEF]'>
                “God gave us the ministry of reconciliation.”
              </p>
              <cite className='mt-3 block text-xs uppercase tracking-[0.14em] text-[#C5A15B]'>
                2 Corinthians 5:18–19
              </cite>
            </blockquote>
          </div>

          <div className='border-t border-white/10 px-7 py-7 text-center md:px-10'>
            <a
              href='https://tr.ee/8pZILy41ri'
              target='_blank'
              rel='noopener noreferrer'
              className='premium-primary border-[#C5A15B] bg-[#C5A15B] text-[#101A32]'>
              Support CHAYIL Ministries
            </a>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className='px-6 py-24 md:py-28'>
        <div className='mx-auto max-w-7xl'>
          <div className='mb-12 grid items-end gap-6 md:grid-cols-[.72fr_1.28fr]'>
            <div>
              <span className='hero-eyebrow'>STORIES OF TRANSFORMATION</span>
              <h3 className='mt-4 text-4xl leading-[.96] text-[#101A32] md:text-6xl font-serif'>
                Lives touched.
                <em className='block text-[#702C42]'>Purpose restored.</em>
              </h3>
            </div>
            <p className='max-w-xl text-lg leading-8 text-[#667085] md:justify-self-end'>
              Reflections from leaders and community voices who have witnessed
              faithful service, restoration and Kingdom impact.
            </p>
          </div>

          <div className='grid gap-6 md:grid-cols-2'>
            {testimonials.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
                className={`relative overflow-hidden px-7 py-10 md:px-10 md:py-12 ${
                  index === 0
                    ? "rounded-[1.25rem_5rem_1.25rem_5rem] bg-[#101A32] text-white"
                    : "rounded-[5rem_1.25rem_5rem_1.25rem] border border-[#101A32]/10 bg-[#F8EDEF] text-[#101A32]"
                }`}>
                <span
                  className={`absolute right-6 top-2 text-8xl font-serif leading-none ${index === 0 ? "text-white/8" : "text-[#702C42]/10"}`}>
                  “
                </span>
                <span
                  className={`text-xs font-black uppercase tracking-[0.18em] ${index === 0 ? "text-[#C5A15B]" : "text-[#702C42]"}`}>
                  Community voice 0{index + 1}
                </span>
                <p
                  className={`relative mt-6 font-serif text-xl leading-9 md:text-2xl ${index === 0 ? "text-white/92" : "text-[#252525]"}`}>
                  “{item.text}”
                </p>
                <div
                  className={`mt-8 flex items-center gap-3 ${index === 0 ? "text-[#C5A15B]" : "text-[#702C42]"}`}>
                  <span
                    className={`h-px w-10 ${index === 0 ? "bg-[#C5A15B]" : "bg-[#702C42]"}`}
                  />
                  <p className='text-sm font-black uppercase tracking-[0.12em]'>
                    — {item.name}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className='mt-10 text-center'>
            <Link to='/testimonials' className='premium-secondary'>
              View More Testimonies
            </Link>
          </div>
        </div>
      </section>

      {/* ================= WHATSAPP ================= */}
      <section className='px-6 pb-24 pt-8 md:pb-28'>
        <div className='mx-auto grid max-w-7xl overflow-hidden rounded-[1.25rem_5.5rem_1.25rem_5.5rem] border border-[#101A32]/10 bg-[#F8EDEF] md:grid-cols-[1.18fr_.82fr]'>
          <div className='flex flex-col justify-center px-7 py-12 md:px-12 lg:px-16'>
            <span className='hero-eyebrow'>THE COMMUNITY IS WAITING</span>
            <h2 className='mt-5 max-w-2xl text-4xl leading-[.96] text-[#101A32] md:text-6xl font-serif'>
              Stay close.
              <em className='block text-[#702C42]'>Grow together.</em>
            </h2>
            <p className='mt-6 max-w-xl text-lg leading-8 text-[#667085]'>
              Join sisters across nations for prayer, honest fellowship,
              spiritual growth and shared encouragement.
            </p>
          </div>

          <div className='relative flex min-h-[280px] items-center justify-center overflow-hidden bg-[#101A32] px-7 py-12'>
            <div className='absolute -right-16 -top-16 h-48 w-48 rounded-full border border-[#C5A15B]/30' />
            <div className='absolute -bottom-20 -left-10 hidden h-44 w-44 rounded-full border border-[#702C42]/70 md:block' />
            <div className='relative z-10 text-center'>
              <FaWhatsapp className='mx-auto text-5xl text-[#C5A15B]' />
              <p className='mt-5 text-xs font-black uppercase tracking-[0.18em] text-white/55'>
                Private community
              </p>
              <a
                href={whatsappGroupLink}
                target='_blank'
                rel='noopener noreferrer'
                className='premium-primary mt-6 border-[#C5A15B] bg-[#C5A15B] text-[#101A32]'>
                Join Our WhatsApp Group
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ChayilDaughters;
