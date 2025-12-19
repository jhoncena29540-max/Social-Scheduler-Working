import React from 'react';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  created_at: string;
}

export interface AIRequest {
  id: string;
  user_id: string;
  prompt: string;
  response: string;
  category: 'content' | 'coaching';
  created_at: string;
}

export interface NavItem {
  label: string;
  id: string;
  icon: React.ReactNode;
}

export enum AppView {
  LANDING = 'LANDING',
  AUTH = 'AUTH',
  DASHBOARD = 'DASHBOARD'
}

export enum DashboardView {
  STUDIO = 'STUDIO',
  COACHING = 'COACHING',
  HISTORY = 'HISTORY',
  SETTINGS = 'SETTINGS'
}