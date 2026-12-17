import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MAX_LENGTH = 180;

const TestimonialCard = ({ t, featured = false }) => {
	const [open, setOpen] = useState(false);
	const isLong = t.text.length > MAX_LENGTH;

	return (
		<motion.div
			whileHover={{ y: -4 }}
			className={`relative overflow-hidden px-7 py-9
                 border shadow-[0_18px_45px_rgba(16,26,50,.08)]
                 flex flex-col h-full ${
									featured
										? "min-h-[360px] bg-[#101A32] text-white border-[#101A32]"
										: "min-h-[300px] bg-[#F8EDEF] text-[#101A32] border-[#101A32]/10"
								}`}>
			<span className={`absolute right-5 top-1 text-8xl font-serif leading-none ${featured ? "text-[#C5A15B]/25" : "text-[#702C42]/10"}`}>
				“
			</span>
			{/* Text */}
			<div className='relative overflow-hidden '>
				<AnimatePresence initial={false}>
					<motion.p
						key={open ? "open" : "closed"}
						initial={{ opacity: 0, height: 0 }}
						animate={{ opacity: 1, height: "auto" }}
						exit={{ opacity: 0, height: 0 }}
						transition={{ duration: 0.35, ease: "easeInOut" }}
						className={`text-sm leading-7 md:text-base ${featured ? "text-white/78" : "text-[#252525]"}`}>
						{open || !isLong ? t.text : `${t.text.slice(0, MAX_LENGTH)}...`}
					</motion.p>
				</AnimatePresence>
			</div>

			{/* Read more */}
			{isLong && (
				<button
					onClick={() => setOpen(!open)}
					className={`mt-4 font-black uppercase tracking-[0.12em] text-xs self-start border-b pb-1 ${
						featured ? "border-[#C5A15B] text-[#C5A15B]" : "border-[#702C42] text-[#702C42]"
					}`}>
					{open ? "Show less" : "Read more"}
				</button>
			)}

			{/* Footer */}
			<div className={`mt-auto pt-5 border-t ${featured ? "border-white/12" : "border-[#101A32]/10"}`}>
				<h4 className={`font-serif text-xl mb-1 ${featured ? "text-white" : "text-[#101A32]"}`}>{t.name}</h4>
				<span className={`text-[10px] font-black uppercase tracking-[0.14em] ${featured ? "text-[#C5A15B]" : "text-[#702C42]"}`}>{t.role}</span>
			</div>
		</motion.div>
	);
};

export default TestimonialCard;
