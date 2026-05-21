import { Board } from '@/lib/types';

export const initialBoard: Board = {
  columns: [
    {
      id: 'column-1',
      title: 'Backlog',
      cardIds: ['card-1', 'card-2', 'card-3'],
    },
    {
      id: 'column-2',
      title: 'To Do',
      cardIds: ['card-4', 'card-5'],
    },
    {
      id: 'column-3',
      title: 'In Progress',
      cardIds: ['card-6', 'card-7'],
    },
    {
      id: 'column-4',
      title: 'Review',
      cardIds: ['card-8'],
    },
    {
      id: 'column-5',
      title: 'Done',
      cardIds: ['card-9', 'card-10'],
    },
  ],
  cards: {
    'card-1': {
      id: 'card-1',
      title: 'Research competitors',
      description: 'Analyze competitor features and pricing models',
    },
    'card-2': {
      id: 'card-2',
      title: 'Define user personas',
      description: 'Create detailed user personas for target audience',
    },
    'card-3': {
      id: 'card-3',
      title: 'Plan marketing strategy',
      description: 'Outline marketing channels and tactics for product launch',
    },
    'card-4': {
      id: 'card-4',
      title: 'Design homepage',
      description: 'Create wireframes and mockups for the homepage',
    },
    'card-5': {
      id: 'card-5',
      title: 'Implement authentication',
      description: 'Set up user registration and login functionality',
    },
    'card-6': {
      id: 'card-6',
      title: 'Build API endpoints',
      description: 'Develop RESTful API endpoints for core features',
    },
    'card-7': {
      id: 'card-7',
      title: 'Create database schema',
      description: 'Design and implement database structure',
    },
    'card-8': {
      id: 'card-8',
      title: 'Write unit tests',
      description: 'Implement comprehensive unit tests for all components',
    },
    'card-9': {
      id: 'card-9',
      title: 'Set up project repository',
      description: 'Initialize Git repository and configure project structure',
    },
    'card-10': {
      id: 'card-10',
      title: 'Configure CI/CD pipeline',
      description: 'Set up automated testing and deployment workflows',
    },
  },
};