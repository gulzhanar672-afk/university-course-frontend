"use client";

import React from "react";

function CourseItem({ course, selected, onSelect }) {
  // Render бүрт Console-д тоолж харуулна: "CourseItem render: 1, 2, 3..."
  console.count("CourseItem render");
  console.log("Render:", course.name);

  return (
    <li className={selected ? "selected" : ""}>
      <span>{course.code} — {course.name}</span>
      <button type="button" onClick={() => onSelect(course.id)}>
        Сонгох
      </button>
    </li>
  );
}

// Оновчлолгүй хувилбар (A): parent render бүрт дахин render болно
export const CourseItemPlain = CourseItem;

// Оновчлолтой хувилбар (B): prop өөрчлөгдөөгүй бол дахин render хийхгүй
export default React.memo(CourseItem);