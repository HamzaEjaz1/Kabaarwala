import { motion, useScroll, useTransform } from 'framer-motion'
import { Calendar, MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../utils/whatsapp'

export default function StickyCta() {
  const { scrollY } = useScroll()
  const show = useTransform(scrollY, [320, 480], [0, 1])

  return (
    <motion.div
      style={{ opacity: show, y: useTransform(show, [0, 1], [20, 0]) }}
      className="pointer-events-none fixed bottom-0 left-0 right-0 z-40 border-t border-kabaar-200 bg-white/95 p-3 shadow-[0_-8px_30px_rgba(20,83,45,0.12)] backdrop-blur-md md:hidden"
    >
      <div className="pointer-events-auto mx-auto flex max-w-lg gap-2">
        <a
          href="#book"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-kabaar-700 py-3 text-sm font-bold text-white"
        >
          <Calendar size={18} />
          Book pickup
        </a>
        <a
          href={whatsappUrl('Hi, I want to sell scrap. Please share today’s rates and pickup slots.', 'sticky_bar')}
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-kabaar-600 py-3 text-sm font-bold text-kabaar-800"
        >
          <MessageCircle size={18} />
          WhatsApp
        </a>
      </div>
    </motion.div>
  )
}