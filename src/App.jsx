import React from 'react';
import menuData from './data/menuData.json';
import FullMenuPosterView from './components/FullMenuPosterView';

export default function App() {
  return (
    <FullMenuPosterView
      venue={menuData.venue}
      categories={menuData.categories}
    />
  );
}
