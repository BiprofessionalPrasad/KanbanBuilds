'use client';

import React, { useState } from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Plus, X } from 'lucide-react';
import { Column as ColumnType, Card as CardType } from '../types/kanban';
import { useKanbanStore } from '../store/useKanbanStore';
import { Card } from './Card';
import { cn } from '../lib/utils';

interface ColumnProps {
  column: ColumnType;
  cards: CardType[];
}

export const Column: React.FC<ColumnProps> = ({ column, cards }) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [title, setTitle] = useState(column.title);
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');
  const [newCardDetails, setNewCardDetails] = useState('');

  const renameColumn = useKanbanStore((state) => state.renameColumn);
  const addCard = useKanbanStore((state) => state.addCard);

  const handleRename = () => {
    if (title.trim() && title !== column.title) {
      renameColumn(column.id, title);
    }
    setIsEditingTitle(false);
  };

  const handleAddCard = () => {
    if (newCardTitle.trim()) {
      addCard(column.id, newCardTitle, newCardDetails);
      setNewCardTitle('');
      setNewCardDetails('');
      setIsAddingCard(false);
    }
  };

  return (
    <div className="flex flex-col w-[300px] h-full bg-[#f8f9fa] rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex-shrink-0">
      <div className="p-4 border-b border-gray-100 bg-white">
        {isEditingTitle ? (
          <input
            autoFocus
            className="w-full bg-gray-50 border border-[#209dd7] rounded px-2 py-1 text-sm font-semibold text-[#032147] focus:outline-none"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleRename}
            onKeyDown={(e) => e.key === 'Enter' && handleRename()}
          />
        ) : (
          <h2
            onClick={() => setIsEditingTitle(true)}
            className="font-bold text-[#032147] text-base cursor-pointer hover:text-[#209dd7] transition-colors"
          >
            {column.title}
            <span className="ml-2 text-xs text-gray-400 font-normal">
              {cards.length}
            </span>
          </h2>
        )}
      </div>

      <div className="flex-1 p-3 overflow-y-auto scrollbar-hide">
        <SortableContext items={column.cardIds} strategy={verticalListSortingStrategy}>
          {cards.map((card) => (
            <Card key={card.id} card={card} columnId={column.id} />
          ))}
        </SortableContext>

        {isAddingCard ? (
          <div className="bg-white p-4 rounded-xl shadow-md border-2 border-[#753991] animate-in fade-in slide-in-from-top-2 duration-200">
            <input
              autoFocus
              placeholder="Card title..."
              className="w-full mb-2 text-sm font-semibold focus:outline-none"
              value={newCardTitle}
              onChange={(e) => setNewCardTitle(e.target.value)}
            />
            <textarea
              placeholder="Details..."
              className="w-full text-xs text-[#888888] focus:outline-none resize-none min-h-[60px]"
              value={newCardDetails}
              onChange={(e) => setNewCardDetails(e.target.value)}
            />
            <div className="flex justify-end gap-2 mt-2">
              <button
                onClick={() => setIsAddingCard(false)}
                className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg"
              >
                <X size={16} />
              </button>
              <button
                onClick={handleAddCard}
                className="px-3 py-1.5 bg-[#753991] text-white text-xs font-semibold rounded-lg hover:opacity-90 transition-opacity"
              >
                Add Card
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsAddingCard(true)}
            className="w-full py-3 flex items-center justify-center gap-2 text-gray-400 hover:text-[#209dd7] hover:bg-white rounded-xl transition-all border-2 border-dashed border-transparent hover:border-[#209dd7]"
          >
            <Plus size={18} />
            <span className="text-sm font-medium">Add card</span>
          </button>
        )}
      </div>
    </div>
  );
};
