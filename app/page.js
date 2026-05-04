"use client";

import CourseCard from "./components/CourseCard";
import Navbar from "./components/Navbar";

export default function Home() {
  const courses = [
    {
      id: 1,
      title: "تعلم Next.js من الصفر",
      instructor: "سارة عطية ",
      image: "/images/course1.jpg",
    },
    {
      id: 2,
      title: "احتراف JavaScript",
      instructor: "أحمد محمد",
      image: "/images/course2.png",
    },
    {
      id: 3,
      title: "أساسيات قواعد البيانات SQL",
      instructor: "محمد علي",
      image: "/images/course3.png",
    },
  ];

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="bg-blue-600 text-white text-center py-20 px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          تعلم المهارات الحديثة بسهولة 🚀
        </h1>
        <p className="text-lg md:text-xl mb-6">
          منصة تعليمية تساعدك على تطوير مهاراتك في البرمجة والتقنية
        </p>

        <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
          ابدأ الآن
        </button>
      </section>

      {/* Courses Section */}
      <section className="p-10 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">
          الكورسات المتاحة
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-items-center">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              instructor={course.instructor}
              image={course.image}
            />
          ))}
        </div>
      </section>
    </>
  );
}