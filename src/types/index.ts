export type Role = 'cliente' | 'trabalhador';

export type ServiceStatus = 'aberto' | 'em_negociacao' | 'concluido';

export interface Category {
  id: string;
  label: string;
  icon: string; // Ionicons name
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  reviews: number;
  city: string;
  bio?: string;
  skills?: string[];
  jobsDone?: number;
  verified?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  price: number;
  negotiable: boolean;
  deadline: string; // human readable, e.g. "Hoje", "Até sexta"
  location: string;
  distanceKm: number;
  createdAt: string; // relative, e.g. "há 2h"
  owner: User;
  status: ServiceStatus;
  urgent?: boolean;
}

export interface Message {
  id: string;
  fromMe: boolean;
  text: string;
  time: string;
}

export interface Conversation {
  id: string;
  withUser: User;
  serviceTitle: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
  messages: Message[];
}
