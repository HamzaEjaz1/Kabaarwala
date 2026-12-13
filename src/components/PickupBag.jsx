import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { useBag } from '../context/BagContext'

export default function PickupBag() {
  const { items, count, clear, removeItem } = useBag()
  const [open, setOpen] = useState(false)

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-4 z-40 flex h-14 items-center gap-2 rounded-full bg-kabaar-700 pl-4 pr-5 text-white shadow-2xl shadow-kabaar-900/30 md:bottom-6 md:right-6"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        aria-label="Pickup bag"
      >
        <ShoppingBag size={22} />
        <span className="font-semibold">Pickup bag</span>
        <motion.span
          key={count}
          initial={{ scale: 1.3 }}
          animate={{ scale: 1 }}
          className="flex h-7 min-w-[1.75rem] items-center justify-center rounded-full bg-white px-1.5 text-sm font-bold text-kabaar-800"
        >
          {count}
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-kabaar-950/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.96 }}
              className="fixed bottom-24 right-4 left-4 z-50 mx-auto max-w-md rounded-2xl border border-kabaar-200 bg-white p-6 shadow-2xl sm:left-auto"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-kabaar-900">Pickup bag</h3>
                <button type="button" onClick={() => setOpen(false)} className="text-kabaar-500 p-1" aria-label="Close">
                  <X size={20} />
                </button>
              </div>
              {items.length === 0 ? (
                <p className="mt-4 text-sm text-kabaar-600">Tap items under &quot;What we buy&quot; to add them here.</p>
              ) : (
                <ul className="mt-4 max-h-48 space-y-2 overflow-y-auto">
                  {items.map((i) => (
                    <li
                      key={i.id}
                      className="flex items-center justify-between rounded-xl bg-kabaar-50 px-3 py-2 text-sm font-medium"
                    >
                      {i.title}
                      <button
                        type="button"
                        onClick={() => removeItem(i.id)}
                        className="text-kabaar-500 hover:text-kabaar-800 text-xs"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-6 flex gap-2">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={clear}
                    className="rounded-full border border-kabaar-200 px-4 py-2 text-sm font-medium text-kabaar-700"
                  >
                    Clear
                  </button>
                )}
                <a
                  href="#book"
                  onClick={() => setOpen(false)}
                  className="ml-auto rounded-full bg-kabaar-700 px-5 py-2 text-sm font-semibold text-white"
                >
                  Book pickup
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}