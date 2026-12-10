"use client";

import CourseItem, { CourseItemPlain } from "./CourseItem";

export default function CourseList({ courses, selectedId, onSelect, optimized }) {
  const Item = optimized ? CourseItem : CourseItemPlain;

  if (courses.length === 0) {
    return <p className="muted">Хайлтад тохирох хичээл олдсонгүй.</p>;
  }

  return (
    <ul className="course-list">
      {courses.map((course) => (
        <Item
          key={course.id}
          course={course}
          selected={course.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </ul>
  );
}