"use client";

import Image from "next/image";

export default function CourseCard({ title, instructor, image, onEnroll }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
      
      {/* صورة الكورس */}
      <div className="relative w-full h-48">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
      </div>

      {/* محتوى البطاقة */}
      <div className="p-5 space-y-3">
        
        {/* عنوان الكورس */}
        <h2 className="text-xl font-bold text-gray-800 line-clamp-2">
          {title}
        </h2>

        {/* اسم المحاضر */}
        <p className="text-sm text-gray-500">
          👨‍🏫 {instructor}
        </p>

        {/* زر التسجيل */}
        <button
          onClick={onEnroll}
          className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold transition duration-300"
        >
          سجل الآن
        </button>
      </div>
    </div>
  );
}