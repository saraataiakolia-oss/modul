"use client";

import CourseCard from "../components/CourseCard";


export default function page() {
  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
      
      <CourseCard
        title="تعلم Next.js من الصفر للاحتراف"
        instructor="سارة عطية "
        image="/images/course1.jpg"
        onEnroll={() => alert("تم التسجيل")}
      />

    </div>
  );
}