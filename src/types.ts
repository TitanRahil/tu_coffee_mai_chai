import React from 'react';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
  isSpicy?: boolean;
}

export interface Review {
  id: string;
  text: string;
  author: string;
  rating: number;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}