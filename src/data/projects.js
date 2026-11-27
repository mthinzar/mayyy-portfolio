// All project content in one place. Edit text here, not in the components.
// "contribution" fields that still say "Add …" show as gold placeholder text.
import { GITHUB_URL } from '../config.js';

const TODO_CONTRIBUTION = {
  built: 'Add the parts you designed or developed',
  challenge: 'Add a problem you faced and how you fixed it',
  learned: 'Add a skill or takeaway from this project',
};

export const CATEGORIES = ['Web Applications', 'Web Games', 'Game Development', 'Graphic Design'];

export const PROJECTS = [
  {
    id: 'foodhub',
    title: 'FoodHub',
    type: 'Web Application',
    category: 'Web Applications',
    card: 'project-foodhub.png',
    image: 'cs-foodhub.jpg',
    text: 'A food discovery web app for browsing food stalls and exploring available dishes, built full-stack with MongoDB, Docker and a basic CI/CD pipeline.',
    stack: ['HTML', 'CSS', 'JavaScript', 'EJS', 'MongoDB', 'Docker', 'CI/CD'],
    github: GITHUB_URL,
    featured: true,
    contribution: TODO_CONTRIBUTION,
  },
  {
    id: 'pawcare',
    title: 'PawCare',
    type: 'Web Application',
    category: 'Web Applications',
    card: 'cs-pawcare.jpg',
    image: 'cs-pawcare.jpg',
    text: 'A pet care management platform where users manage pet profiles and access pet-related services, with dynamic pages and a MySQL database.',
    stack: ['MySQL', 'CSS', 'JavaScript', 'EJS'],
    github: GITHUB_URL,
    contribution: TODO_CONTRIBUTION,
  },
  {
    id: 'hexabloom',
    title: 'HexaBloom',
    type: 'Web Application',
    category: 'Web Applications',
    card: 'project-hexabloom.png',
    image: 'cs-hexabloom.jpg',
    text: 'A student learning platform for study organisation, with homework tracking, notes, a calendar and an AI-powered assistant.',
    stack: ['HTML', 'CSS', 'JavaScript', 'EJS'],
    github: GITHUB_URL,
    featured: true,
    contribution: TODO_CONTRIBUTION,
  },
  {
    id: 'phishing',
    title: 'Phishing Game',
    type: 'Interactive Web Game',
    category: 'Web Games',
    card: 'cs-phishing.jpg',
    image: 'cs-phishing.jpg',
    text: 'A story-driven web game that builds phishing awareness, using Firebase for data storage.',
    stack: ['Firebase', 'CSS', 'JavaScript', 'EJS'],
    github: GITHUB_URL,
    contribution: TODO_CONTRIBUTION,
  },
  {
    id: 'boo-or-bust',
    title: 'Boo or Bust',
    type: 'Game Development',
    category: 'Game Development',
    card: 'project-boo-or-bust.png',
    image: 'cs-boo-or-bust.jpg',
    text: 'A Halloween-themed escape adventure in Unity with interactive puzzles, character exploration and challenges, storing gameplay data in MongoDB.',
    stack: ['Unity', 'C#', 'MongoDB'],
    github: GITHUB_URL,
    featured: true,
    contribution: TODO_CONTRIBUTION,
  },
  {
    id: 'soi-booklet',
    title: 'SOI Signatory 2026 Booklet',
    type: 'Graphic Design',
    category: 'Graphic Design',
    card: 'cs-soi-booklet.jpg',
    image: 'cs-soi-booklet.jpg',
    text: 'An interactive event booklet for the SOI Signatory Competition 2026, with station clues, activities and stamp collection for the RP campus experience.',
    stack: ['Graphic Design', 'Booklet Layout', 'Event Design'],
    github: GITHUB_URL,
    contribution: TODO_CONTRIBUTION,
  },
];
