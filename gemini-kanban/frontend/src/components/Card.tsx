'use client';

import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Trash2 } from 'lucide-react';
import { Card as CardType } from '../types/kanban';
import { useKanbanStore } from '../store/useKanbanStore';
import { cn } from '../lib/utils';

interface CardProps {
  card: CardType;
  columnId: string;
}

export const Card: React.FC<CardProps> = ({ card, columnId }) => {
  const deleteCard = useKanbanStore((state) => state.deleteCard);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    data: {
      type: 'Card',
      card,
      columnId,
    },
  });

  const style = {
    transition,
    transform: CSS.Translate.toString(transform),
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="opacity-30 bg-gray-100 h-[100px] min-h-[100px] items-center flex border-2 border-dashed border-gray-400 rounded-xl p-4 mb-3"
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      data-testid={`card-${card.id}`}
      className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:border-[#209dd7] transition-all group mb-3 cursor-grab active:cursor-grabbing"
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-[#032147] text-sm leading-tight">
          {card.title}
        </h3>
        <button
          data-testid={`delete-card-${card.id}`}
          onClick={(e) => {
            e.stopPropagation();
            deleteCard(card.id, columnId);
          }}
          className="text-gray-400 hover:text-red-500 transition-colors"
        >
          <Trash2 size={14} />
        </button>
      </div>
      <p className="text-[#888888] text-xs leading-relaxed">
        {card.details}
      </p>
    </div>
  );
};
