"use client";
import { useState } from "react";

const SettingsDashboard = () => {
  const [activeTab, setActiveTab] = useState("settings");
  const [posts, setPosts] = useState([
    { title: "Community Meetup – March 15" },
  ]);

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
  });


  const setTheme = (theme) => {
    alert(`🎨 Theme changed to: ${theme}`);
  };


  const changePassword = () => {
    if (!passwords.current || !passwords.new) {
      alert("⚠ Please fill in both password fields!");
      return;
    }
    alert("✅ Password changed successfully!");
    setPasswords({ current: "", new: "" });
  };

 
  const createPost = () => {
    const title = prompt("Enter post title:");
    if (title) {
      setPosts([...posts, { title }]);
    }
  };

 
  const removePost = (index) => {
    const updated = [...posts];
    updated.splice(index, 1);
    setPosts(updated);
    alert("🗑 Post removed!");
  };

  return (
    <div className="bg-black text-gray-200 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-6">

       
        <div className="flex flex-col sm:flex-row justify-center mb-8 gap-4">
          <button
            onClick={() => setActiveTab("settings")}
            className={`px-6 py-2 rounded-full font-semibold text-white transition ${
              activeTab === "settings"
                ? "bg-[#ff5400]"
                : "bg-[#ff5400]/60 hover:bg-[#ff5400]/50"
            }`}
          >
            Settings
          </button>
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`px-6 py-2 rounded-full font-semibold text-white transition ${
              activeTab === "dashboard"
                ? "bg-[#ff5400]"
                : "bg-[#ff5400]/60 hover:bg-[#ff5400]/50"
            }`}
          >
            Admin Dashboard
          </button>
        </div>

        {activeTab === "settings" && (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-center text-white">⚙ Settings</h1>
 
            <div className="bg-[#0d0d0d] p-6 rounded-xl">
              <h2 className="text-xl font-semibold mb-4">Account & Privacy</h2>
              <label className="flex justify-between items-center mb-3">
                <span>Who can see my profile?</span>
                <input type="checkbox" className="h-5 w-5 text-[#ff5400]" />
              </label>
              <label className="flex justify-between items-center">
                <span>Allow followers to see posts?</span>
                <input type="checkbox" defaultChecked className="h-5 w-5 text-indigo-500" />
              </label>
            </div>

            <div className="bg-[#0d0d0d] p-6 rounded-xl">
              <h2 className="text-xl font-semibold mb-4">Notifications</h2>
              <label className="flex justify-between items-center mb-3">
                <span>Email notifications</span>
                <input type="checkbox" defaultChecked className="h-5 w-5 text-indigo-500" />
              </label>
              <label className="flex justify-between items-center mb-3">
                <span>Push notifications</span>
                <input type="checkbox" defaultChecked className="h-5 w-5 text-indigo-500" />
              </label>
              <label className="flex justify-between items-center">
                <span>In-app notifications</span>
                <input type="checkbox" className="h-5 w-5 text-indigo-500" />
              </label>
            </div>

           
            <div className="bg-[#0d0d0d] p-6 rounded-xl">
              <h2 className="text-xl font-semibold mb-4">Theme Selection</h2>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setTheme("light")}
                  className="flex-1 font-bold text-lg bg-[#ff5400]/50 py-2 rounded-full"
                >
                  Light
                </button>
                <button
                  onClick={() => setTheme("dark")}
                  className="flex-1 font-bold text-lg bg-black border-2 border-[#ff5400] py-2 rounded-full"
                >
                  Dark
                </button>
                <button
                  onClick={() => setTheme("accent")}
                  className="flex-1 font-bold text-lg bg-[#ff5400] py-2 rounded-full"
                >
                  Accent
                </button>
              </div>
            </div>

      
            <div className="bg-[#0d0d0d] p-6 rounded-xl">
              <h2 className="text-xl font-semibold mb-4">Security</h2>
              <div className="flex gap-4 flex-col justify-center">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <input
                    type="password"
                    placeholder="Current Password"
                    value={passwords.current}
                    onChange={(e) =>
                      setPasswords({ ...passwords, current: e.target.value })
                    }
                    className="bg-[#1a1a1a] p-2 rounded-full"
                  />
                  <input
                    type="password"
                    placeholder="New Password"
                    value={passwords.new}
                    onChange={(e) =>
                      setPasswords({ ...passwords, new: e.target.value })
                    }
                    className="bg-[#1a1a1a] p-2 rounded-full"
                  />
                </div>
                <button
                  onClick={changePassword}
                  className="w-1/4 bg-[#ff5400] hover:bg-[#ff5400]/80 py-2 rounded-full"
                >
                  Change Password
                </button>
                <label className="flex justify-between items-center mt-4 border-t border-slate-600 pt-3">
                  <span>Enable 2FA</span>
                  <input type="checkbox" className="h-5 w-5 text-indigo-500" />
                </label>
              </div>
            </div>
          </div>
        )}

        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-center text-white">
              📊 Admin Dashboard
            </h1>

        
            <div className="bg-[#0d0d0d] p-6 rounded-xl">
              <h2 className="text-xl font-semibold mb-4">Content Management</h2>
              <button
                onClick={createPost}
                className="w-full bg-[#ff5400] hover:bg-[#ff5400]/80 py-2 rounded-full mb-4"
              >
                + Create New Post
              </button>
              <div id="postList" className="space-y-3">
                {posts.map((post, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row justify-between bg-[#1a1a1a] p-3 rounded"
                  >
                    <span>{post.title}</span>
                    <div className="flex gap-2">
                      <button className="text-indigo-400">Edit</button>
                      <button
                        className="text-red-400"
                        onClick={() => removePost(index)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-800 p-6 rounded-xl text-center">
                <h2 className="text-lg font-semibold mb-2">Engagement</h2>
                <p className="text-3xl text-indigo-400 font-bold">75%</p>
              </div>
              <div className="bg-slate-800 p-6 rounded-xl text-center">
                <h2 className="text-lg font-semibold mb-2">Active Members</h2>
                <p className="text-3xl text-indigo-400 font-bold">1240</p>
              </div>
              <div className="bg-slate-800 p-6 rounded-xl text-center">
                <h2 className="text-lg font-semibold mb-2">Post Reach</h2>
                <p className="text-3xl text-indigo-400 font-bold">14,500</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsDashboard;
