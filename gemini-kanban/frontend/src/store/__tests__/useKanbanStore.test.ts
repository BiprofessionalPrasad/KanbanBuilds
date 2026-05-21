import { useKanbanStore } from '../useKanbanStore';

describe('useKanbanStore', () => {
  it('should initialize with dummy data', () => {
    const { cards, columns, columnOrder } = useKanbanStore.getState();
    expect(Object.keys(cards).length).toBe(5);
    expect(Object.keys(columns).length).toBe(5);
    expect(columnOrder.length).toBe(5);
  });

  it('should add a card to a column', () => {
    const { addCard } = useKanbanStore.getState();
    addCard('col-1', 'New Card', 'Details');
    
    const { cards, columns } = useKanbanStore.getState();
    const cardIds = columns['col-1'].cardIds;
    const newCardId = cardIds[cardIds.length - 1];
    
    expect(cards[newCardId]).toBeDefined();
    expect(cards[newCardId].title).toBe('New Card');
  });

  it('should delete a card', () => {
    const { deleteCard } = useKanbanStore.getState();
    const cardIdToDelete = 'card-1';
    
    deleteCard(cardIdToDelete, 'col-1');
    
    const { cards, columns } = useKanbanStore.getState();
    expect(cards[cardIdToDelete]).toBeUndefined();
    expect(columns['col-1'].cardIds).not.toContain(cardIdToDelete);
  });

  it('should rename a column', () => {
    const { renameColumn } = useKanbanStore.getState();
    renameColumn('col-1', 'New Title');
    
    const { columns } = useKanbanStore.getState();
    expect(columns['col-1'].title).toBe('New Title');
  });
});
