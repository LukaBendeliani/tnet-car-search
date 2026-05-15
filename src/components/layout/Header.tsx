import React from 'react';
import { Logo } from './Logo';

export const Header: React.FC = () => (
  <header className="sticky top-0 h-20 z-30 border-b border-line bg-white">
    <div className="container flex h-full items-center">
      <Logo />
    </div>
  </header>
);
