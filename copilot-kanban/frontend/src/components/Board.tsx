'use client'

import React, { useState } from 'react'
import Column from './Column'
import { CardType } from './Card'

type ColumnState = {
  id: string
  title: string
  cards: CardType[]
}

const generateId = (prefix = '') => `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`

export default function Board() {
  const [columns, setColumns] = useState<ColumnState[]>([
    { id: 'col-1', title: 'Backlog', cards: [{ id: 'c-1', title: 'Project kickoff', details: 'Create project plan' }] },
    { id: 'col-2', title: 'To Do', cards: [{ id: 'c-2', title: 'Design mockups', details: 'Initial UI concepts' }] },
    { id: 'col-3', title: 'In Progress', cards: [{ id: 'c-3', title: 'Implement scaffold', details: 'Set up Next.js app' }] },
    { id: 'col-4', title: 'Review', cards: [{ id: 'c-4', title: 'Code review', details: 'Review PR #12' }] },
    { id: 'col-5', title: 'Done', cards: [{ id: 'c-5', title: 'Initial commit', details: 'Repository created' }] },
  ])

  const handleAddCard = (colId: string, title: string) => {
    const newCard: CardType = { id: generateId('card-'), title, details: '' }
    setColumns((prev) => prev.map((c) => (c.id === colId ? { ...c, cards: [...c.cards, newCard] } : c)))
  }
  const handleDeleteCard = (cardId: string, colId: string) => {
    setColumns((prev) => prev.map((c) => (c.id === colId ? { ...c, cards: c.cards.filter((x) => x.id !== cardId) } : c)))
  }
  const handleMoveCard = (cardId: string, fromColId: string, toColId: string) => {
    if (fromColId === toColId) return
    let moving: CardType | null = null
    setColumns((prev) => {
      const next = prev.map((col) => {
        if (col.id === fromColId) {
          const remaining = col.cards.filter((c) => {
            if (c.id === cardId) {
              moving = c
              return false
            }
            return true
          })
          return { ...col, cards: remaining }
        }
        return col
      })
      if (moving) {
        return next.map((col) => (col.id === toColId ? { ...col, cards: [...col.cards, moving as CardType] } : col))
      }
      return next
    })
  }
  const handleRename = (colId: string, title: string) => {
    setColumns((prev) => prev.map((c) => (c.id === colId ? { ...c, title } : c)))
  }
  return (
    <div>
      <div className="flex gap-6 overflow-x-auto py-4">
        {columns.map((col) => (
          <Column key={col.id} column={col} onAddCard={handleAddCard} onDeleteCard={handleDeleteCard} onMoveCard={handleMoveCard} onRename={handleRename} />
        ))}
      </div>
    </div>
  )
}
