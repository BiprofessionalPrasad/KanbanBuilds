'use client'

import React from 'react'

export type CardType = {
  id: string
  title: string
  details?: string
}

export default function Card({ card, columnId, onDelete }: { card: CardType; columnId: string; onDelete: (cardId: string, columnId: string) => void }) {
  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('application/json', JSON.stringify({ cardId: card.id, fromColumnId: columnId }))
    e.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="bg-white shadow rounded p-3 mb-3 cursor-grab"
    >
      <div className="flex justify-between items-start gap-2">
        <div>
          <div className="font-semibold text-[14px] text-[#032147]">{card.title}</div>
          {card.details && <div className="text-sm text-[#888888] mt-1">{card.details}</div>}
        </div>
        <button className="text-sm text-[#753991]" onClick={() => onDelete(card.id, columnId)} aria-label="Delete card">✕</button>
      </div>
    </div>
  )
}
