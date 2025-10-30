"use client";
import React, { useState, useMemo } from 'react';

const initialClubs = [
  { id: 1, name: "Tech Society", members: 132, tags: ["Workshops", "Hackathons", "Coding"], activity: 85, trending: 90, type: "Official", logoText: "TS", isOnline: true, past: "AI Bootcamp, National Hackfest", upcoming: "Cloud Dev Workshop" },
  { id: 2, name: "Data Science Guild", members: 95, tags: ["Python", "Machine Learning", "Analytics"], activity: 92, trending: 75, type: "Official", logoText: "DSG", isOnline: true, past: "Kaggle Comp.", upcoming: "Stats Seminar" },
  { id: 3, name: "Design Crew", members: 58, tags: ["UI/UX", "Figma", "Creative"], activity: 70, trending: 88, type: "Official", logoText: "DC", isOnline: false, past: "Design Sprint", upcoming: "Prototyping Workshop" },
  { id: 4, name: "CyberSec Network", members: 77, tags: ["Security", "Networking", "Ethical Hacking"], activity: 95, trending: 95, type: "Official", logoText: "CSN", isOnline: true, past: "Hack the Box", upcoming: "Pen Test Challenge" },
  { id: 5, name: "Gaming Guild", members: 210, tags: ["E-Sports", "Casual", "Strategy"], activity: 60, trending: 65, type: "Community", logoText: "GG", isOnline: true, past: "Fall Tournament", upcoming: "Local LAN Party" },
  { id: 6, name: "Photography Enthusiasts", members: 45, tags: ["Creative", "Events", "Editing"], activity: 55, trending: 50, type: "Community", logoText: "PE", isOnline: false, past: "Field Trip", upcoming: "Sunset Shoot" },
  { id: 7, name: "Bookworm Club", members: 180, tags: ["Fiction", "Literature", "Discussions"], activity: 80, trending: 70, type: "Community", logoText: "BC", isOnline: true, past: "Tolkien Review", upcoming: "Sci-Fi Debate" },
  { id: 8, name: "Robotics Team", members: 62, tags: ["Engineering", "Hardware", "Coding"], activity: 98, trending: 99, type: "Community", logoText: "RT", isOnline: true, past: "Mech Challenge", upcoming: "Drone Build" },
];

const ClubCard = ({ club, viewMode }) => {
  const baseClasses = "bg-[#0d0d0d] rounded-xl shadow-xl hover:shadow-[#ff5400]/20 transition duration-300 p-6 ";
  const layoutClasses = viewMode === 'grid'
    ? "flex flex-col items-center hover:scale-[1.02]"
    : "flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0 md:space-x-6 hover:bg-[#1a1a1a]";
  const contentAlignment = viewMode === 'grid' ? "text-center" : "text-left md:w-3/5";

  const getSortMetric = () => (
    <div className="text-xs font-semibold text-gray-400 mt-2">
      {club.type === 'Official' ? (
        <>
          <span className="text-[#4cc9f0]">{club.members} Members</span> • <span className="text-[#80ed99]">{club.activity}% Active</span>
        </>
      ) : (
        <>
          <span className="text-pink-300">{club.members} Members</span> • <span className="text-yellow-300">Trending: {club.trending}</span>
        </>
      )}
    </div>
  );

  return (
    <div className={baseClasses + layoutClasses}>
      {/* left section*/}
      <div className={`flex ${viewMode === 'grid' ? 'flex-col items-center' : 'items-center'} md:w-2/5`}>
        <div className="relative mb-2 shrink-0">
          <div className="w-16 h-16 rounded-full border-4 border-[#4cc9f0] shadow-md bg-[#1a1a1a] flex items-center justify-center text-xl font-extrabold text-[#ff5400]">
            {club.logoText}
          </div>
          <span className={`absolute top-0 right-0 w-4 h-4 ${club.isOnline ? 'bg-[#80ed99]' : 'bg-[#f72585]'} border-2 border-[#1a1a1a] rounded-full`}></span>
        </div>
        <div className={viewMode === 'list' ? 'md:ml-4' : ''}>
          <div className="font-bold text-lg text-[#f2f2f2] mb-1 whitespace-nowrap">{club.name}</div>
          {viewMode === 'list' && getSortMetric()}
        </div>
      </div>
      
      {/* right section  */}
      <div className={`flex flex-col ${contentAlignment} ${viewMode === 'list' ? 'md:items-end' : 'items-center'} mt-2 md:mt-0 md:w-3/5`}>
        {viewMode === 'grid' && getSortMetric()}

        <div className="flex flex-wrap gap-1 mb-2 justify-center">
          {club.tags.slice(0, 3).map((tag, index) => (
            <span key={index} className="bg-[#1a1a1a] text-gray-300 px-2 rounded-full text-xs border border-[#4cc9f0]/30">{tag}</span>
          ))}
        </div>

        <div className="text-gray-500 text-xs mb-3 leading-tight">
          Past: {club.past} | Upcoming: {club.upcoming}
        </div>

        <div className="flex gap-3 mt-2">
          <button className="bg-[#ff5400] text-sm text-[#f2f2f2] px-4 py-2 rounded-full font-semibold shadow-md hover:bg-[#ff3300] transition duration-150 whitespace-nowrap">
            Join Club
          </button>
          <button className="text-[#4cc9f0] text-sm underline hover:text-[#25aee4] transition duration-150 whitespace-nowrap">
            View Events
          </button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [viewMode, setViewMode] = useState('grid');
  const [sortCriteria, setSortCriteria] = useState('members');

  const sortedClubs = useMemo(() => {
    return [...initialClubs].sort((a, b) => {
      const criteria = sortCriteria === 'activity' ? 'activity' : sortCriteria === 'trending' ? 'trending' : 'members';
      return b[criteria] - a[criteria];
    });
  }, [sortCriteria]);

  const officialClubs = sortedClubs.filter(club => club.type === 'Official');
  const communityClubs = sortedClubs.filter(club => club.type === 'Community');
  const listContainerClasses = viewMode === 'grid'
    ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    : "flex flex-col gap-4";

  return (
    <div className="bg-[#000000] min-h-screen pb-10 font-sans">
      <header className="py-8 w-full px-8 rounded-b-xl shadow-2xl shadow-zinc-900/70 mb-10 bg-[#1a1a1a]">
        <div className="flex flex-col items-center">
          <h1 className="text-[#f2f2f2] text-4xl font-extrabold tracking-tight">Clubs & Communities</h1>
          <div className="mt-6 flex flex-wrap justify-center items-center gap-4">
            <div className="flex space-x-2">
              <button 
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-full font-semibold shadow-sm border-2 transition ${viewMode === 'grid' 
                  ? 'bg-[#ff5400] text-white border-[#ff5400]' 
                  : 'bg-[#0d0d0d] text-[#f2f2f2] border-[#ff5400]'}`}
              >
                Grid View
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-full font-semibold shadow-sm border-2 transition ${viewMode === 'list' 
                  ? 'bg-[#ff5400] text-white border-[#ff5400]' 
                  : 'bg-[#0d0d0d] text-[#f2f2f2] border-[#ff5400]'}`}
              >
                List View
              </button>
            </div>

            <select 
              onChange={(e) => setSortCriteria(e.target.value)}
              value={sortCriteria}
              className="bg-[#0d0d0d] font-semibold text-[#4cc9f0] rounded-full py-2 px-4 border-2 border-[#ff5400] focus:ring-[#ff5400] focus:border-[#ff5400] transition"
            >
              <option value="members">Filter: Most Members</option>
              <option value="activity">Most Active</option>
              <option value="trending">Trending</option>
            </select>
          </div>
        </div>
      </header>

      <section className="mb-10 px-8">
        <div className="mx-4 my-6 p-4 rounded-lg flex items-center">
          <p className="text-[#f2f2f2] text-3xl font-extrabold border-b-4 border-[#4cc9f0] pb-1">Official Clubs</p>
        </div>
        <div className={listContainerClasses}>
          {officialClubs.map(club => (
            <ClubCard key={club.id} club={club} viewMode={viewMode} />
          ))}
        </div>
      </section>

      <section className="px-8">
        <div className="mx-4 my-6 p-4 rounded-lg flex items-center">
          <p className="text-[#f2f2f2] text-3xl font-extrabold border-b-4 border-[#ff5400] pb-1">Other Communities</p>
        </div>
        <div className={listContainerClasses}>
          {communityClubs.map(club => (
            <ClubCard key={club.id} club={club} viewMode={viewMode} />
          ))}
        </div>
      </section>
    </div>
  );
}
