import { create } from 'zustand';
import { KanbanState, Card, Column } from '../types/kanban';

interface KanbanStore extends KanbanState {
  addCard: (columnId: string, title: string, details: string) => void;
  deleteCard: (cardId: string, columnId: string) => void;
  renameColumn: (columnId: string, title: string) => void;
  moveCard: (
    cardId: string,
    sourceColumnId: string,
    targetColumnId: string,
    index: number
  ) => void;
}

const initialCards: Record<string, Card> = {
  'card-1': { id: 'card-1', title: 'Design UI', details: 'Create high-fidelity mockups for the dashboard.' },
  'card-2': { id: 'card-2', title: 'Setup Project', details: 'Initialize Next.js with Tailwind CSS.' },
  'card-3': { id: 'card-3', title: 'Implement Store', details: 'Set up Zustand for state management.' },
  'card-4': { id: 'card-4', title: 'Drag and Drop', details: 'Add dnd-kit for card movement.' },
  'card-5': { id: 'card-5', title: 'Testing', details: 'Write unit and integration tests.' },
};

const initialColumns: Record<string, Column> = {
  'col-1': { id: 'col-1', title: 'Backlog', cardIds: ['card-1'] },
  'col-2': { id: 'col-2', title: 'To Do', cardIds: ['card-2'] },
  'col-3': { id: 'col-3', title: 'In Progress', cardIds: ['card-3'] },
  'col-4': { id: 'col-4', title: 'Review', cardIds: ['card-4'] },
  'col-5': { id: 'col-5', title: 'Done', cardIds: ['card-5'] },
};

export const useKanbanStore = create<KanbanStore>((set) => ({
  cards: initialCards,
  columns: initialColumns,
  columnOrder: ['col-1', 'col-2', 'col-3', 'col-4', 'col-5'],

  addCard: (columnId, title, details) => {
    const id = `card-${Math.random().toString(36).substr(2, 9)}`;
    const newCard: Card = { id, title, details };

    set((state) => ({
      cards: { ...state.cards, [id]: newCard },
      columns: {
        ...state.columns,
        [columnId]: {
          ...state.columns[columnId],
          cardIds: [...state.columns[columnId].cardIds, id],
        },
      },
    }));
  },

  deleteCard: (cardId, columnId) => {
    set((state) => {
      const newCards = { ...state.cards };
      delete newCards[cardId];

      return {
        cards: newCards,
        columns: {
          ...state.columns,
          [columnId]: {
            ...state.columns[columnId],
            cardIds: state.columns[columnId].cardIds.filter((id) => id !== cardId),
          },
        },
      };
    });
  },

  renameColumn: (columnId, title) => {
    set((state) => ({
      columns: {
        ...state.columns,
        [columnId]: { ...state.columns[columnId], title },
      },
    }));
  },

  moveCard: (cardId, sourceColumnId, targetColumnId, index) => {
    set((state) => {
      const sourceCardIds = [...state.columns[sourceColumnId].cardIds];
      const targetCardIds = sourceColumnId === targetColumnId 
        ? sourceCardIds 
        : [...state.columns[targetColumnId].cardIds];

      const sourceIndex = sourceCardIds.indexOf(cardId);
      sourceCardIds.splice(sourceIndex, 1);

      if (sourceColumnId === targetColumnId) {
        sourceCardIds.splice(index, 0, cardId);
        return {
          columns: {
            ...state.columns,
            [sourceColumnId]: {
              ...state.columns[sourceColumnId],
              cardIds: sourceCardIds,
            },
          },
        };
      } else {
        targetCardIds.splice(index, 0, cardId);
        return {
          columns: {
            ...state.columns,
            [sourceColumnId]: {
              ...state.columns[sourceColumnId],
              cardIds: sourceCardIds,
            },
            [targetColumnId]: {
              ...state.columns[targetColumnId],
              cardIds: targetCardIds,
            },
          },
        };
      }
    });
  },
}));
