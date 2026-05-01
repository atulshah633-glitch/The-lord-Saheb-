import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { StickySubscribe } from '../ui/StickySubscribe';

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <StickySubscribe />
    </div>
  );
}
