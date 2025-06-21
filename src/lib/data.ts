import type { LucideIcon } from "lucide-react";
import { Book, BrainCircuit, Code, Languages, History, Palette, Share2, Sigma, Video, FileText, Award, Users, Settings } from 'lucide-react';

export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  chapters: Chapter[];
}

export interface Chapter {
  id:string;
  title: string;
  materials: ContentMaterial[];
}

export interface ContentMaterial {
  id: string;
  type: 'video' | 'pdf' | 'quiz' | 'flashcards';
  title: string;
  size: string;
  icon: LucideIcon;
}

export interface PeerDevice {
    id: string;
    name: string;
    avatar: string;
    status: 'available' | 'connected' | 'busy';
}

export interface ProgressStat {
    label: string;
    value: string;
    icon: LucideIcon;
}

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: LucideIcon;
}

export interface ReceivedFile {
  id: string;
  title: string;
  subject: string;
  type: 'video' | 'pdf' | 'quiz';
  icon: LucideIcon;
}

export const subjects: Subject[] = [
  {
    id: 'math',
    name: 'Mathematics',
    description: 'Algebra, Geometry, Calculus',
    icon: Sigma,
    chapters: [
        { id: 'm1', title: 'Chapter 1: Algebra Basics', materials: [
            { id: 'm1v1', type: 'video', title: 'Introduction to Algebra', size: '120 MB', icon: Video },
            { id: 'm1p1', type: 'pdf', title: 'Algebraic Equations', size: '5 MB', icon: FileText },
        ]},
        { id: 'm2', title: 'Chapter 2: Geometry', materials: [
            { id: 'm2v1', type: 'video', title: 'Understanding Shapes', size: '150 MB', icon: Video },
        ]},
    ],
  },
  {
    id: 'science',
    name: 'Science',
    description: 'Physics, Chemistry, Biology',
    icon: BrainCircuit,
    chapters: [],
  },
  {
    id: 'history',
    name: 'History',
    description: 'World & Local History',
    icon: History,
    chapters: [],
  },
  {
    id: 'language',
    name: 'Languages',
    description: 'Grammar, Literature',
    icon: Languages,
    chapters: [],
  },
  {
    id: 'art',
    name: 'Art & Culture',
    description: 'Painting, Music, Heritage',
    icon: Palette,
    chapters: [],
  },
  {
    id: 'cs',
    name: 'Computer Science',
    description: 'Programming, Logic',
    icon: Code,
    chapters: [],
  },
];

export const peerDevices: PeerDevice[] = [
    { id: 'peer1', name: 'Aarav', avatar: 'https://placehold.co/100x100.png', status: 'available' },
    { id: 'peer2', name: 'Priya', avatar: 'https://placehold.co/100x100.png', status: 'available' },
    { id: 'peer3', name: 'Rohan', avatar: 'https://placehold.co/100x100.png', status: 'busy' },
    { id: 'peer4', name: 'Sana', avatar: 'https://placehold.co/100x100.png', status: 'available' },
];

export const progressStats: ProgressStat[] = [
    { label: 'Lessons Completed', value: '24', icon: Book },
    { label: 'Files Shared', value: '102', icon: Share2 },
    { label: 'Quizzes Attempted', value: '12', icon: BrainCircuit },
];

export const badges: Badge[] = [
    { id: 'b1', name: 'Super Sharer', description: 'Shared over 100 files', icon: Award },
    { id: 'b2', name: 'Math Whiz', description: 'Completed all math modules', icon: Sigma },
    { id: 'b3', name: 'Quick Learner', description: 'Finished a chapter in one day', icon: Video },
    { id: 'b4', name: 'Community Helper', description: 'Connected with 5 peers', icon: Users },
];

export const receivedFiles: ReceivedFile[] = [
    { id: 'rf1', title: 'Introduction to Algebra', subject: 'Mathematics', type: 'video', icon: Video },
    { id: 'rf2', title: 'World History: Part 1', subject: 'History', type: 'pdf', icon: FileText },
    { id: 'rf3', title: 'Biology Basics Quiz', subject: 'Science', type: 'quiz', icon: BrainCircuit },
];
