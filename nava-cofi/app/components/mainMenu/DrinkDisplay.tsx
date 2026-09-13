// app/components/mainMenu/DrinkDisplay.tsx
'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { DRINKS, DrinkType } from '../Drinks'
import DrinkAnnotations from './DrinkAnnotations'
import Typewriter from './Typewriter'
import CalibrationHelper from '@/app/helpers/CalibrationHelper'

export default function DrinkDisplay({ drinkKey }: { drinkKey: DrinkType }) {
  const drink = DRINKS[drinkKey]

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={drinkKey}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <div id="canvas" className="w-[300px] h-[300px] shrink-0 mx-auto">
            <video
              src={drink.video}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
            <DrinkAnnotations annotations={drink.annotations} />
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex flex-col text-cream text-lg mt-4 min-h-[180px]">
        <p className="font-bold text-2xl">Descripción:</p>
        <p>{drink.description}</p>
        <p>______________________________</p>
        <p className="font-bold text-2xl">Dulzor:</p>
        <p>{drink.dulzor}</p>
      </div>
    </>
  )
}