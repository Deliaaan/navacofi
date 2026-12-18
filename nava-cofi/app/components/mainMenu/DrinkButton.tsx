
'use client'

export default function DrinkButton({
  name,
  isActive,
  onSelect,
}: {
  name: string
  isActive: boolean
  onSelect: () => void
}) {
  return (
    <button
      onClick={onSelect}
      className={`text-[1.5rem] sm:text-3xl transition-colors rounded-full w-fit px-5 py-3 sm:px-6 sm:py-3.5 h-fit items-center ${
        isActive
          ? 'bg-cream text-cofi-green'
          : 'bg-cofi-green text-cream'
      }`}
    >
      {name}
    </button>
  )
}