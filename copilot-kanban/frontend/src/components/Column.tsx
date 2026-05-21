'use client'

import React, { useState } from 'react'
import Card, { CardType } from './Card'

type ColumnType = {
  id: string
  title: string
  cards: CardType[]
}

export default function Column({ column, onAddCard, onDeleteCard, onMoveCard, onRename }: { column: ColumnType; onAddCard: (colId: string, title: string) => void; onDeleteCard: (cardId: string, colId: string) => void; onMoveCard: (cardId: string, fromColId: string, toColId: string) => void; onRename: (colId: string, title: string) => void }) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(column.title)
  const [newCardTitle, setNewCardTitle] = useState('')

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    try {
      const payload = JSON.parse(e.dataTransfer.getData('application/json'))
      if (payload?.cardId && payload?.fromColumnId) {
        onMoveCard(payload.cardId, payload.fromColumnId, column.id)
      }
    } catch (err) {
      // ignore invalid payloads
    }
  }

  return (
    <div className="w-80 bg-transparent">
      <div className="flex items-center justify-between mb-3">
        {editing ? (
          <input className="border rounded px-2 py-1 text-sm" value={title} onChange={(e) => setTitle(e.target.value)} onBlur={() => { setEditing(false); onRename(column.id, title) }} />
        ) : (
          <h2 className="text-lg font-semibold text-[#032147] cursor-pointer" onClick={() => setEditing(true)}>{column.title}</h2>
        )}
      </div>

      <div onDragOver={(e) => e.preventDefault()} onDrop={handleDrop} className="min-h-[80px] p-2 bg-[#f8fafc] rounded">
        {column.cards.map((c) => (
          <Card key={c.id} card={c} columnId={column.id} onDelete={onDeleteCard} />
        ))}
      </div>
      <div className="mt-3">
        <input className="w-full border rounded px-2 py-1 text-sm mb-2" placeholder="New card title" value={newCardTitle} onChange={(e) => setNewCardTitle(e.target.value)} />
        <button className="w-full bg-[#753991] text-white py-2 rounded" onClick={() => { if (newCardTitle.trim()) { onAddCard(column.id, newCardTitle.trim()); setNewCardTitle('') } }}>Add card</button>
      </div>
    </div>
  )
}
