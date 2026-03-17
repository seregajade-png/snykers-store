import { useState } from 'react'
import type { Size } from '../types'

type SizeSystem = 'ru' | 'eu' | 'us'

interface SizeSelectorProps {
  sizes: Size[]
  selectedSize: string | null
  onSelect: (size: string) => void
}

export default function SizeSelector({ sizes, selectedSize, onSelect }: SizeSelectorProps) {
  const [system, setSystem] = useState<SizeSystem>('ru')

  const systems: { key: SizeSystem; label: string }[] = [
    { key: 'ru', label: 'RU' },
    { key: 'eu', label: 'EU' },
    { key: 'us', label: 'US' },
  ]

  const getSizeValue = (size: Size): string => size[system]

  return (
    <div>
      {/* Size system toggle */}
      <div className="flex items-center gap-1 mb-4">
        {systems.map((s) => (
          <button
            key={s.key}
            onClick={() => setSystem(s.key)}
            className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
              system === s.key
                ? 'bg-dark text-white'
                : 'bg-gray-bg text-gray-text hover:text-dark'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Size grid */}
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
        {sizes.map((size) => {
          const value = getSizeValue(size)
          const isSelected = selectedSize === size.ru
          const available = size.inStock

          return (
            <button
              key={size.ru}
              onClick={() => available && onSelect(size.ru)}
              disabled={!available}
              className={`border rounded px-4 py-2 text-sm transition-colors ${
                isSelected
                  ? 'bg-dark text-white border-dark'
                  : available
                    ? 'border-gray-border text-dark hover:border-dark'
                    : 'border-gray-light text-gray-text line-through opacity-50 cursor-not-allowed'
              }`}
            >
              {value}
            </button>
          )
        })}
      </div>
    </div>
  )
}
