"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* اللوجو */}
        <h1 className="text-2xl font-bold text-blue-600">
          MyCourses
        </h1>

        {/* روابط الديسكتوب */}
        <div className="hidden md:flex space-x-6 font-medium">
          <Link href="/" className="hover:text-blue-600 transition">الرئيسية</Link>
          <Link href="/cources" className="hover:text-blue-600 transition">الكورسات</Link>
          <Link href="/about" className="hover:text-blue-600 transition">من نحن</Link>
          <Link href="/contact" className="hover:text-blue-600 transition">تواصل</Link>
        </div>

        {/* زر تسجيل */}
        <button className="hidden md:block bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition">
          تسجيل الدخول
        </button>

        {/* زر الموبايل */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* قائمة الموبايل */}
      {isOpen && (
        <div className="md:hidden px-6 pb-4 space-y-3 bg-white shadow">
          <Link href="/" className="block">الرئيسية</Link>
          <Link href="/cources" className="block">الكورسات</Link>
          <Link href="/about" className="block">من نحن</Link>
          <Link href="/contact" className="block">تواصل</Link>

          <button className="w-full bg-blue-600 text-white py-2 rounded-xl">
            تسجيل الدخول
          </button>
        </div>
      )}
    </nav>
  );
}