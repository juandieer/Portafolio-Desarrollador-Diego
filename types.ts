// Import React to resolve the 'Cannot find namespace React' error for React.ReactNode
import React from 'react';

export interface Project {
  id: string;
  title: string;
  type: string;
  description: string;
  imageUrl: string;
  tags: string[];
}

export interface Service {
  id: string;
  category: string;
  items: string[];
  icon: React.ReactNode;
}