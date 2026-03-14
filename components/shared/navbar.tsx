"use client";

import React, { useState } from "react";
import { Zap, Menu, X } from "lucide-react";
import { Button } from "../ui/button";
import { navItems } from "@/static/nav-items";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full md:max-w-7xl mx-auto px-4 py-4">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-x-2">
          <article className="bg-primary inline-flex p-2 rounded-full">
            <Zap className="text-primary-foreground" />
          </article>
          <p className="font-extrabold text-xl">Summarize.ai</p>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-x-10 items-center">
          {navItems.map((item) => (
            <li className="capitalize cursor-pointer" key={item.title}>
              <a href={item.href}>{item.title}</a>
            </li>
          ))}
        </ul>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <Button size="lg" className="rounded-full">
            Get Started
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="flex flex-col gap-6 mt-6 md:hidden">
          {navItems.map((item) => (
            <p key={item.title} className="capitalize text-lg">
              <a href={item.href}>{item.title}</a>
            </p>
          ))}
          <Button size="lg" className="rounded-full w-full">
            Get Started
          </Button>
        </div>
      )}
    </nav>
  );
}
