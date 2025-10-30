"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";

const initialStudents = [
  {
    id: 1,
    name: "Alex Johnson",
    skills: ["Hackathon", "Flutter", "Machine Learning"],
    past: "CodeJam Winner, Chess Club, UI Hackfest",
    online: true,
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Sarah Lee",
    skills: ["Web Development", "React", "Node.js"],
    past: "Open Source Contributor, Design Sprint",
    online: true,
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Mike Chen",
    skills: ["Python", "Data Science", "SQL"],
    past: "Kaggle Competitor, Robotics Club",
    online: false,
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    id: 4,
    name: "Emily Davis",
    skills: ["Flutter", "UI/UX Design", "Figma"],
    past: "Design Hackathon Finalist, Gaming Guild",
    online: true,
    image: "https://randomuser.me/api/portraits/women/67.jpg",
  },
  {
    id: 5,
    name: "Jordan Bell",
    skills: ["Machine Learning", "Python", "Deep Learning"],
    past: "Research Assistant, AI Workshop Organizer",
    online: true,
    image: "https://randomuser.me/api/portraits/men/12.jpg",
  },
  {
    id: 6,
    name: "Chloe Kim",
    skills: ["JavaScript", "React Native", "Firebase"],
    past: "Mobile App Challenge Winner, Women in Tech",
    online: false,
    image: "https://randomuser.me/api/portraits/women/15.jpg",
  },
  {
    id: 7,
    name: "David Rodriguez",
    skills: ["Cloud Computing", "AWS", "Security"],
    past: "Cybersecurity Workshop Lead, IT Support",
    online: true,
    image: "https://randomuser.me/api/portraits/men/58.jpg",
  },
  {
    id: 8,
    name: "Aisha Khan",
    skills: ["Data Analysis", "R", "Statistics"],
    past: "Consulting Project, Mathletes",
    online: true,
    image: "https://randomuser.me/api/portraits/women/21.jpg",
  },
];

const StudentCard = ({ student }) => (
  <div className="bg-[#0d0d0d] rounded-3xl shadow p-6 flex flex-col items-center hover:shadow-lg hover:scale-105 transition duration-300 relative">
    <div className="relative mb-2">
      <img
        src={student.image}
        className="w-16 h-16 rounded-full border-4 border-[#ef233c] shadow"
        alt={student.name}
      />
      <span
        className={`absolute top-0 right-0 w-4 h-4 ${
          student.online ? "bg-green-500" : "bg-red-500"
        } border-2 border-white rounded-full`}
      ></span>
    </div>
    <div className="font-bold text-lg text-white mb-1">{student.name}</div>
    <div className="flex flex-wrap gap-1 mb-1 justify-center">
      <span className="bg-[#1a1a1a] text-white px-2 rounded-full text-xs">
        Looking for: Project
      </span>
      {student.skills.map((skill, index) => (
        <span
          key={index}
          className="bg-[#1a1a1a] text-pink-300 px-2 rounded-full text-xs"
        >
          {skill}
        </span>
      ))}
    </div>
    <div className="text-gray-500 text-xs text-center mb-2">
      Past: {student.past}
      <br />
      Clubs: (Logos)
      <span className="inline-block w-6 h-6 bg-[#1a1a1a] rounded-full mx-1"></span>
      <span className="inline-block w-6 h-6 bg-[#1a1a1a] rounded-full mx-1"></span>
    </div>
    <button className="bg-[#ff5400] text-white px-6 py-2 rounded-full font-semibold mt-2 shadow hover:scale-105 transition hover:bg-[#ff3300]">
      Quick Connect
    </button>
    <button className="mt-2 text-sky-500 underline text-xs hover:text-sky-400">
      Create/Join Team Post
    </button>
  </div>
);

export default function App() {
  const [inputValue, setInputValue] = useState("");
  const [filterText, setFilterText] = useState("");
  const timeoutRef = useRef(null);
  const DEBOUNCE_DELAY = 300;

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleSearchChange = (event) => {
    const value = event.target.value;
    setInputValue(value);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setFilterText(value);
    }, DEBOUNCE_DELAY);
  };

  const filteredStudents = useMemo(() => {
    return initialStudents.filter(
      (student) =>
        student.name.toLowerCase().includes(filterText.toLowerCase()) ||
        student.skills.some((skill) =>
          skill.toLowerCase().includes(filterText.toLowerCase())
        )
    );
  }, [filterText]);

  const headerText = filterText ? "● Search Results" : "● Suggested for You";

  return (
    <div className="bg-black min-h-screen font-sans">
      <div className="header py-8 px-8 rounded-b-3xl shadow-2xl shadow-zinc-900/50 mb-8 bg-[#1a1a1a]">
        <div className="flex flex-col items-center">
          <h1 className="text-[#ff5400] text-5xl font-extrabold tracking-tight">
            Teammate <span className="text-white">Finder</span>
          </h1>

          <form className="mt-6 flex flex-wrap justify-center items-center gap-2 max-w-4xl mx-auto">
            <input
              type="search"
              placeholder="Search by name, skill, or interest (e.g., Python, Sarah)"
              className="px-6 py-3 bg-[#0d0d0d] border-2 border-[#444] focus:border-[#ff5400] transition duration-200 rounded-full text-white shadow-lg w-full md:w-96 placeholder:text-gray-500 placeholder:italic"
              value={inputValue}
              onChange={handleSearchChange}
            />

            <button
              type="button"
              className="px-4 py-2 rounded-full bg-[#1a1a1a] border-[3px] border-[#ff5400] text-pink-300 font-medium shadow-sm hover:bg-[#ff5400]/20 transition duration-150 text-sm"
            >
              Skills
            </button>
            <button
              type="button"
              className="px-4 py-2 rounded-full bg-[#1a1a1a] border-[3px] border-[#ff5400] text-sky-300 font-medium shadow-sm hover:bg-[#ff5400]/20 transition duration-150 text-sm"
            >
              Interests
            </button>
            <button
              type="button"
              className="px-4 py-2 rounded-full bg-[#1a1a1a] border-[3px] border-[#ff5400] text-gray-300 font-medium shadow-sm hover:bg-[#ff5400]/20 transition duration-150 text-sm"
            >
              Course
            </button>
            <button
              type="button"
              className="px-4 py-2 rounded-full bg-[#1a1a1a] border-[3px] border-[#ff5400] text-emerald-300 font-medium shadow-sm hover:bg-[#ff5400]/20 transition duration-150 text-sm"
            >
              Availability
            </button>
          </form>
        </div>

        <h1 className="text-2xl text-white font-bold ml-4 mt-12 mb-4 md:ml-10">
          {headerText}
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-8 mb-14">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))
        ) : (
          <div className="col-span-full text-center text-gray-400 text-xl py-20">
            No teammates found matching "{inputValue}". Try a different term! 😔
          </div>
        )}
      </div>

      <div className="max-w-xl mx-auto">
        <div className="bg-[#0d0d0d] rounded-2xl p-4 shadow-xl shadow-zinc-900/50 mt-8 mb-10 border border-[#ff5400]/50">
          <h3 className="font-semibold mb-2 text-pink-500">
            AI Suggestions Coming Soon
          </h3>
          <p className="text-gray-400 text-sm">
            Smarter teammate matching via AI is under development. This feature
            will use advanced algorithms to suggest the best collaborators for
            your projects.
          </p>
        </div>
      </div>
    </div>
  );
}
