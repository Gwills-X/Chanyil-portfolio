import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import missionsVideo from "../videos/misionJos.mp4";
import missionsPdf from "../assets/CHAYIL Ministries Mission Kit.pdf";
import slideshowImages from "../components/misionsPics";

function ImageSlider({ images, onImageClick }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!images || images.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images]);

  if (!images || images.length === 0) {
    return (
      <div className='w-full h-72 md:h-80 rounded-2xl bg-slate-200 flex items-center justify-center text-slate-400 font-medium'>
        Loading gallery...
      </div>
    );
  }

  return (
    <div
      className='relative w-full h-72 md:h-80 rounded-2xl overflow-hidden shadow-xl group cursor-pointer border border-slate-200/50'
      onClick={() => onImageClick(images[currentIndex])}>
      <AnimatePresence mode='wait'>
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7 }}
          className='absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500'
          alt='Mission impact highlight'
        />
      </AnimatePresence>
      <div className='absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center'>
        <span className='bg-black/70 text-white text-xs uppercase tracking-widest px-4 py-2 rounded-full backdrop-blur-md shadow-lg border border-white/10'>
          Click to Expand ✨
        </span>
      </div>
      <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4'>
        <div
          className='flex gap-2 justify-center w-full'
          onClick={(e) => e.stopPropagation()}>
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all ${
                currentIndex === idx ? "bg-yellow-400 w-6" : "bg-white/50 w-2"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function MissionTrip() {
  const [lightboxImage, setLightboxImage] = useState(null);

  const stats = [
    { label: "Widows & Families Blessed", value: "50+" },
    { label: "People Directly Reached", value: "89+" },

    { label: "Follow-up Contacts", value: "30+" },
    { label: "Hospital Wards Visited", value: "12+" },
    { label: "Hours of Prayer & Worship", value: "72+" },
  ];

  return (
    <div className='w-full min-h-screen bg-slate-50 text-gray-900 font-sans selection:bg-yellow-400 selection:text-slate-950'>
      {/* Hero Section */}
      <section className='relative w-full min-h-[90vh] flex flex-col lg:flex-row items-center justify-between px-6 md:px-16 lg:px-24 pt-32 pb-20 bg-gradient-to-br from-slate-950 via-zinc-900 to-slate-900 text-white overflow-hidden'>
        <div className='absolute top-1/4 left-10 w-80 h-80 bg-yellow-500/15 rounded-full blur-[120px] pointer-events-none' />
        <div className='absolute bottom-10 right-10 w-96 h-96 bg-amber-600/15 rounded-full blur-[140px] pointer-events-none' />

        <motion.div
          className='lg:w-1/2 z-10 text-center lg:text-left space-y-6'
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}>
          <span className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 font-medium text-sm tracking-wider uppercase backdrop-blur-sm'>
            🔥 Mission Accomplished • Jos 2026
          </span>
          <h1 className='text-4xl md:text-6xl font-extrabold tracking-tight leading-tight'>
            The Glory of God in <span className='text-yellow-400'>Nigeria</span>
          </h1>
          <p className='text-lg md:text-xl text-gray-300 font-light leading-relaxed max-w-xl'>
            “Arise, shine; for your light has come.” – Isaiah 60:1. Thank you to
            every partner, donor, and prayer warrior for pouring your hearts
            into this life-changing August 2026 outreach!
          </p>

          <div className='flex flex-wrap justify-center lg:justify-start gap-4 pt-4'>
            <a
              href='#impact'
              className='bg-yellow-400 text-slate-950 font-bold px-8 py-3.5 rounded-xl hover:bg-yellow-300 transition shadow-lg shadow-yellow-400/20 transform hover:-translate-y-0.5'>
              View Impact Gallery
            </a>
            <a
              href={missionsPdf}
              download={true}
              className='border border-white/20 hover:bg-white/10 text-white font-semibold px-8 py-3.5 rounded-xl transition backdrop-blur-sm'>
              Download Report PDF 📄
            </a>
          </div>
        </motion.div>

        <motion.div
          className='lg:w-1/2 w-full mt-12 lg:mt-0 z-10'
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}>
          <div className='relative aspect-video w-full rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-black ring-1 ring-white/10'>
            <iframe
              src={missionsVideo}
              title='Chayil Mission 2026 Highlights'
              frameBorder='0'
              allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
              allowFullScreen
              className='w-full h-full object-cover'></iframe>
          </div>
        </motion.div>
      </section>

      {/* Impact Statistics Bar */}
      <section className='bg-yellow-400 text-slate-950 py-12 px-6 shadow-inner'>
        <div className='max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 text-center'>
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className='space-y-1'>
              <div className='text-3xl md:text-5xl font-black tracking-tight'>
                {stat.value}
              </div>
              <div className='text-sm md:text-base font-medium opacity-90 uppercase tracking-wide'>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mission Overview with Heartfelt Quote */}
      <section className='max-w-5xl mx-auto py-24 px-6 text-center space-y-8'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className='space-y-4'>
          <span className='text-yellow-600 font-bold uppercase tracking-widest text-sm'>
            Transformed Communities
          </span>
          <h2 className='text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900'>
            Carrying His Love to Every Corner of Jos
          </h2>
          <p className='text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed'>
            Through intense prayer, practical acts of kindness, and the
            unfailing power of the Gospel, Chayil Ministries brought radiant
            hope across Plateau State. Every hug shared, every meal given, and
            every prayer uttered was a testament of God's unfailing grace.
          </p>
        </motion.div>

        {/* Testimonial / Highlight Quote Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className='bg-gradient-to-r from-amber-500/10 via-yellow-400/10 to-amber-500/10 border border-yellow-500/30 p-8 md:p-12 rounded-3xl shadow-sm relative overflow-hidden'>
          <div className='absolute top-2 left-6 text-yellow-500/20 text-8xl font-serif select-none pointer-events-none'>
            “
          </div>
          <p className='text-xl md:text-2xl font-medium text-slate-800 italic relative z-10 leading-relaxed'>
            "Seeing the tears of joy turn into radiant smiles on the faces of
            widows and children reminds us why we answered the call. We didn't
            just visit; we embraced family."
          </p>
          <div className='mt-4 font-semibold text-slate-900 tracking-wide uppercase text-sm'>
            — Chayil Ministries Field Report, Jos 2026
          </div>
        </motion.div>
      </section>

      {/* Interactive Photo Sliders by Outreach Category */}
      <section id='impact' className='max-w-7xl mx-auto py-12 px-6 space-y-24'>
        {/* Pillar I */}
        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='space-y-4'>
            <span className='inline-block px-3 py-1 rounded-md bg-yellow-100 text-yellow-800 font-bold tracking-wide uppercase text-xs'>
              Outreach Pillar I
            </span>
            <h3 className='text-3xl md:text-4xl font-bold text-slate-900'>
              Widows & Vulnerable Families
            </h3>
            <p className='text-gray-600 leading-relaxed text-lg'>
              We extended practical love, physical provisions, and spiritual
              comfort to precious widows and families in local communities,
              reminding them that they are seen, valued, and deeply cherished by
              God.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            <ImageSlider
              images={slideshowImages.widows}
              onImageClick={setLightboxImage}
            />
          </motion.div>
        </div>

        {/* Pillar II */}
        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='lg:order-2 space-y-4'>
            <span className='inline-block px-3 py-1 rounded-md bg-yellow-100 text-yellow-800 font-bold tracking-wide uppercase text-xs'>
              Outreach Pillar II
            </span>
            <h3 className='text-3xl md:text-4xl font-bold text-slate-900'>
              Orphanage & Children's Ministry
            </h3>
            <p className='text-gray-600 leading-relaxed text-lg'>
              Visiting children’s homes brought radiant joy! We shared laughter,
              gifts, educational supplies, and powerful moments of prayer and
              encouragement with the next generation of champions.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='lg:order-1'>
            <ImageSlider
              images={slideshowImages.orphanage}
              onImageClick={setLightboxImage}
            />
          </motion.div>
        </div>

        {/* Pillar III */}
        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='space-y-4'>
            <span className='inline-block px-3 py-1 rounded-md bg-yellow-100 text-yellow-800 font-bold tracking-wide uppercase text-xs'>
              Outreach Pillar III
            </span>
            <h3 className='text-3xl md:text-4xl font-bold text-slate-900'>
              Hospital Visitations & Healing Prayer
            </h3>
            <p className='text-gray-600 leading-relaxed text-lg'>
              Walking through hospital wards, our team brought divine comfort to
              patients and strength to hardworking healthcare staff, ministering
              healing, peace, and hope in rooms of need.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            <ImageSlider
              images={slideshowImages.hospital}
              onImageClick={setLightboxImage}
            />
          </motion.div>
        </div>

        {/* Pillar IV */}
        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='lg:order-2 space-y-4'>
            <span className='inline-block px-3 py-1 rounded-md bg-yellow-100 text-yellow-800 font-bold tracking-wide uppercase text-xs'>
              Outreach Pillar IV
            </span>
            <h3 className='text-3xl md:text-4xl font-bold text-slate-900'>
              The Chayil Conference & Empowerment
            </h3>
            <p className='text-gray-600 leading-relaxed text-lg'>
              An unforgettable gathering marked by deep worship, dynamic Word
              ministry, profound testimonies, and community empowerment that
              ignited lasting spiritual awakening across the region.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='lg:order-1'>
            <ImageSlider
              images={slideshowImages.conference}
              onImageClick={setLightboxImage}
            />
          </motion.div>
        </div>
      </section>

      {/* Evangelism & Street Outreach Section */}
      <section className='bg-white py-24 px-6 border-t border-slate-100'>
        <div className='max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center'>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='space-y-6'>
            <span className='inline-flex items-center gap-2 px-3 py-1 rounded-md bg-yellow-100 text-yellow-800 font-bold tracking-wide uppercase text-xs'>
              🔥 Soul Winning & Street Ministry
            </span>
            <h2 className='text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight'>
              Proclaiming the Light in the Streets of Jos
            </h2>
            <p className='text-gray-600 leading-relaxed text-lg'>
              Beyond organized conferences, our teams took the message directly
              to the streets, marketplaces, and neighborhoods. The Gospel was
              shared and prayer was offered to approximately 89 people directly,
              while about 150 people heard the message. We collected
              approximately 30 contacts for follow-up (15 currently documented,
              with remaining volunteer submissions expected tomorrow).
            </p>
            <div className='grid grid-cols-2 gap-6 pt-2'>
              <div className='border-l-4 border-yellow-400 pl-4'>
                <div className='text-2xl md:text-3xl font-black text-slate-900'>
                  89
                </div>
                <div className='text-sm text-gray-500 font-medium uppercase tracking-wider mt-1'>
                  People Directly Reached
                </div>
              </div>
              <div className='border-l-4 border-yellow-400 pl-4'>
                <div className='text-2xl md:text-3xl font-black text-slate-900'>
                  30
                </div>
                <div className='text-sm text-gray-500 font-medium uppercase tracking-wider mt-1'>
                  Follow-up Contacts
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            <ImageSlider
              images={slideshowImages.evangelism || slideshowImages.widows}
              onImageClick={setLightboxImage}
            />
          </motion.div>
        </div>
      </section>

      {/* Support Section */}
      <section
        id='join'
        className='bg-slate-950 text-white py-24 px-6 text-center space-y-8 mt-20 relative overflow-hidden'>
        <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-500/10 via-transparent to-transparent pointer-events-none' />
        <div className='max-w-3xl mx-auto space-y-4 relative z-10'>
          <h2 className='text-3xl md:text-5xl font-extrabold tracking-tight'>
            Continue the Journey With Us
          </h2>
          <p className='text-gray-300 text-lg leading-relaxed'>
            The work of the Kingdom doesn't stop here. Partner with us in
            prayer, support future missions, or join our community as we take
            the Gospel further.
          </p>
        </div>
        <div className='flex flex-wrap justify-center gap-4 pt-4 relative z-10'>
          <a
            href='https://www.gofundme.com/f/gods-chayil-daughters-nigeria-mission-outreach-trip?attribution_id=6ed3cb46-18db-48df-9c83-d2f81dfcb94f'
            target='_blank'
            rel='noopener noreferrer'
            className='bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-8 py-4 rounded-xl transition shadow-lg shadow-emerald-500/20 transform hover:-translate-y-0.5'>
            Support Future Missions 💚
          </a>
          <a
            href='https://chat.whatsapp.com/FoGIS6uPbK04ypYuD2irOb?mode=gi_t'
            target='_blank'
            rel='noopener noreferrer'
            className='bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-xl transition shadow-lg shadow-blue-600/20 transform hover:-translate-y-0.5'>
            Join Prayer Team WhatsApp 💬
          </a>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className='fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4'>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className='relative max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl'>
              <button
                onClick={() => setLightboxImage(null)}
                className='absolute top-4 right-4 z-10 bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-black transition shadow-lg'>
                ✕
              </button>
              <img
                src={lightboxImage}
                alt='Enlarged mission impact view'
                className='w-full h-auto max-h-[85vh] object-contain rounded-xl shadow-2xl'
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
