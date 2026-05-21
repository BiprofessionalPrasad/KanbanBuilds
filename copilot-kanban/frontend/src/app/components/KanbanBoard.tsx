"use client";

import React, { useState } from 'react';
import {
  DndContext,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// Types
interface Card {
  id: string;
  title: string;
  details: string;
}

interface Column {
  id: string;
  title: string;
  cardIds: string[];
}

interface BoardData {
  columns: Column[];
  cards: Record<string, Card>;
}

// Card Component
function Card({ id, title, details }: Card) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white rounded-lg shadow-md p-4 mb-3 cursor-grab border border-gray-200 hover:shadow-lg transition-shadow"
    >
      <h3 className="font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{details}</p>
    </div>
  );
}

// Column Component
function Column({ column, cards }: { column: Column; cards: Card[] }) {
  return (
    <div className="flex flex-col w-64 bg-gray-100 rounded-lg p-4">
      <h2 className="font-bold text-lg mb-4 text-gray-800">{column.title}</h2>
      <SortableContext items={column.cardIds} strategy={verticalListSortingStrategy}>
        <div className="min-h-[100px]">
          {cards.map((card) => (
            <Card key={card.id} {...card} />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}

// Kanban Board Component
export default function KanbanBoard() {
  // Initial dummy data
  const initialData: BoardData = {
    columns: [
      {
        id: 'todo',
        title: 'To Do',
        cardIds: ['card1', 'card2'],
      },
      {
        id: 'inprogress',
        title: 'In Progress',
        cardIds: ['card3'],
      },
      {
        id: 'review',
        title: 'Review',
        cardIds: ['card4'],
      },
      {
        id: 'testing',
        title: 'Testing',
        cardIds: [],
      },
      {
        id: 'done',
        title: 'Done',
        cardIds: ['card5'],
      },
    ],
    cards: {
      card1: {
        id: 'card1',
        title: 'Design Homepage',
        details: 'Create wireframes and mockups for the homepage layout',
      },
      card2: {
        id: 'card2',
        title: 'Setup Project',
        details: 'Initialize repository and configure development environment',
      },
      card3: {
        id: 'card3',
        title: 'Implement Auth',
        details: 'Create authentication system with login and signup',
      },
      card4: {
        id: 'card4',
        title: 'API Integration',
        details: 'Connect frontend to backend APIs',
      },
      card5: {
        id: 'card5',
        title: 'Database Schema',
        details: 'Design and implement database schema',
      },
    },
  };

  const [boardData, setBoardData] = useState<BoardData>(initialData);
  const [newCardTitle, setNewCardTitle] = useState('');
  const [newCardDetails, setNewCardDetails] = useState('');
  const [selectedColumn, setSelectedColumn] = useState('todo');

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleDragStart(event: DragStartEvent) {
    // Handle drag start if needed
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over) return;

    if (active.id !== over.id) {
      setBoardData((prev) => {
        const activeColumn = prev.columns.find((col) =>
          col.cardIds.includes(active.id as string)
        );
        const overColumn = prev.columns.find((col) =>
          col.cardIds.includes(over.id as string)
        );

        // If both cards are in the same column
        if (activeColumn?.id === overColumn?.id) {
          const newCardIds = arrayMove(
            activeColumn.cardIds,
            activeColumn.cardIds.indexOf(active.id as string),
            activeColumn.cardIds.indexOf(over.id as string)
          );

          return {
            ...prev,
            columns: prev.columns.map((col) =>
              col.id === activeColumn.id ? { ...col, cardIds: newCardIds } : col
            ),
          };
        }

        // If cards are in different columns
        const newColumns = prev.columns.map((col) => {
          if (col.id === activeColumn?.id) {
            return {
              ...col,
              cardIds: col.cardIds.filter((id) => id !== active.id),
            };
          }
          if (col.id === overColumn?.id) {
            return {
              ...col,
              cardIds: [...col.cardIds, active.id as string],
            };
          }
          return col;
        });

        return { ...prev, columns: newColumns };
      });
    }
  }

  const addCard = () => {
    if (!newCardTitle.trim()) return;

    const newCardId = `card${Date.now()}`;
    const newCard: Card = {
      id: newCardId,
      title: newCardTitle,
      details: newCardDetails,
    };

    setBoardData((prev) => ({
      ...prev,
      cards: {
        ...prev.cards,
        [newCardId]: newCard,
      },
      columns: prev.columns.map((col) =>
        col.id === selectedColumn
          ? { ...col, cardIds: [...col.cardIds, newCardId] }
          : col
      ),
    }));

    setNewCardTitle('');
    setNewCardDetails('');
  };

  const deleteCard = (cardId: string) => {
    setBoardData((prev) => ({
      ...prev,
      cards: Object.fromEntries(
        Object.entries(prev.cards).filter(([id]) => id !== cardId)
      ),
      columns: prev.columns.map((col) => ({
        ...col,
        cardIds: col.cardIds.filter((id) => id !== cardId),
      })),
    }));
  };

  return (
    <div className="flex flex-col h-full p-6">
      <h1 className="text-3xl font-bold text-[#032147] mb-6">Project Kanban Board</h1>

      <div className="mb-6 flex flex-wrap gap-4">
        <input
          type="text"
          value={newCardTitle}
          onChange={(e) => setNewCardTitle(e.target.value)}
          placeholder="Card title"
          className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#209dd7]"
        />
        <input
          type="text"
          value={newCardDetails}
          onChange={(e) => setNewCardDetails(e.target.value)}
          placeholder="Card details"
          className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#209dd7]"
        />
        <select
          value={selectedColumn}
          onChange={(e) => setSelectedColumn(e.target.value)}
          className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#209dd7]"
        >
          {boardData.columns.map((column) => (
            <option key={column.id} value={column.id}>
              {column.title}
            </option>
          ))}
        </select>
        <button
          onClick={addCard}
          className="bg-[#753991] text-white rounded-md px-4 py-2 hover:bg-purple-700 transition-colors"
        >
          Add Card
        </button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 overflow-x-auto pb-4">
          <SortableContext items={boardData.columns.map((col) => col.id)}>
            {boardData.columns.map((column) => (
              <Column
                key={column.id}
                column={column}
                cards={column.cardIds.map((id) => boardData.cards[id])}
              />
            ))}
          </SortableContext>
        </div>
      </DndContext>
    </div>
  );
}