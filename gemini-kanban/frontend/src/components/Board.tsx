'use client';

import React, { useState, useEffect } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
  defaultDropAnimationSideEffects,
} from '@dnd-kit/core';
import {
  arrayMove,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import { createPortal } from 'react-dom';
import { useKanbanStore } from '../store/useKanbanStore';
import { Column } from './Column';
import { Card } from './Card';
import { Card as CardType } from '../types/kanban';

export const Board: React.FC = () => {
  const { columns, cards, columnOrder, moveCard } = useKanbanStore();
  const [activeCard, setActiveCard] = useState<CardType | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    if (event.active.data.current?.type === 'Card') {
      setActiveCard(event.active.data.current.card);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    if (activeId === overId) return;

    const isActiveACard = active.data.current?.type === 'Card';
    const isOverACard = over.data.current?.type === 'Card';
    const isOverAColumn = over.data.current?.type === 'Column' || overId in columns;

    if (!isActiveACard) return;

    // Dropping a Card over another Card
    if (isActiveACard && isOverACard) {
      const activeColumnId = active.data.current?.columnId;
      const overColumnId = over.data.current?.columnId;

      if (activeColumnId !== overColumnId) {
        const overIndex = columns[overColumnId].cardIds.indexOf(overId);
        moveCard(activeId, activeColumnId, overColumnId, overIndex);
      }
    }

    // Dropping a Card over a Column
    if (isActiveACard && isOverAColumn) {
      const activeColumnId = active.data.current?.columnId;
      const overColumnId = over.data.current?.columnId || overId;

      if (activeColumnId !== overColumnId) {
        moveCard(activeId, activeColumnId, overColumnId, columns[overColumnId].cardIds.length);
      }
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) {
      setActiveCard(null);
      return;
    }

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeColumnId = active.data.current?.columnId;
    const overColumnId = over.data.current?.columnId || overId;

    if (activeColumnId === overColumnId) {
      const oldIndex = columns[activeColumnId].cardIds.indexOf(activeId);
      const newIndex = columns[overColumnId].cardIds.indexOf(overId);

      if (oldIndex !== newIndex) {
        moveCard(activeId, activeColumnId, overColumnId, newIndex === -1 ? 0 : newIndex);
      }
    }

    setActiveCard(null);
  };

  if (!isMounted) return null;

  return (
    <div className="flex h-full w-full overflow-x-auto overflow-y-hidden p-8 gap-6 scrollbar-thin scrollbar-thumb-gray-200">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-6">
          {columnOrder.map((columnId) => {
            const column = columns[columnId];
            const columnCards = column.cardIds.map((id) => cards[id]).filter(Boolean);
            return <Column key={columnId} column={column} cards={columnCards} />;
          })}
        </div>

        {createPortal(
          <DragOverlay dropAnimation={{
            sideEffects: defaultDropAnimationSideEffects({
              styles: {
                active: {
                  opacity: '0.5',
                },
              },
            }),
          }}>
            {activeCard ? (
              <div className="w-[280px]">
                <Card card={activeCard} columnId="" />
              </div>
            ) : null}
          </DragOverlay>,
          document.body
        )}
      </DndContext>
    </div>
  );
};
