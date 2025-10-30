"use client";


import React, { useState, useEffect, useRef } from "react";

const ChatApp = () => {
  const currentUser = "You";
  const [activeContact, setActiveContact] = useState(null);
  const [chats, setChats] = useState({});
  const [message, setMessage] = useState("");
  const chatboxRef = useRef();

  const contacts = [
    { id: "ankit", name: "Ankit", color: "bg-orange-500" },
    { id: "anmol", name: "Anmol", color: "bg-blue-500" },
    { id: "ritik", name: "Ritik", color: "bg-green-500" },
    { id: "sachin", name: "Sachin", color: "bg-purple-500" },
    { id: "batman coders", name: "Batman Coders", color: "bg-pink-500" },
    { id: "ironman devs", name: "Ironman Devs", color: "bg-red-500" },
    { id: "spiderman hackers", name: "Spiderman Hackers", color: "bg-yellow-500" },
    { id: "wonderwomen geeks", name: "Wonderwomen Geeks", color: "bg-teal-500" },
    { id: "flash programmers", name: "Flash Programmers", color: "bg-indigo-500" },
    { id: "superman techies", name: "Superman Techies", color: "bg-gray-500" },
    { id: "yashit", name: "Yashit", color: "bg-cyan-500" },
    { id: "Divyansh", name: "Divyansh", color: "bg-lime-500" },
    { id: "Aman", name: "Aman", color: "bg-amber-500" },
    { id: "Rohan", name: "Rohan", color: "bg-rose-500" },
    { id: "Mohan", name: "Mohan", color: "bg-violet-500" },
    { id: "Sohan", name: "Sohan", color: "bg-fuchsia-500" },
    { id: "Loki", name: "Loki", color: "bg-sky-500" },
    { id: "Thanos", name: "Thanos", color: "bg-emerald-500" },

  ];

  // Scroll to bottom when messages change
  useEffect(() => {
    if (chatboxRef.current) {
      chatboxRef.current.scrollTop = chatboxRef.current.scrollHeight;
    }
  }, [chats, activeContact]);

  const selectContact = (id) => {
    setActiveContact(id);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim() || !activeContact) return;

    const msg = {
      id: Date.now().toString(),
      text: message.trim(),
      sender: currentUser,
      time: new Date().toLocaleTimeString(),
    };

    setChats((prev) => ({
      ...prev,
      [activeContact]: [...(prev[activeContact] || []), msg],
    }));

    setMessage("");
  };

  const deleteMessage = (id) => {
    setChats((prev) => ({
      ...prev,
      [activeContact]: prev[activeContact].filter((m) => m.id !== id),
    }));
  };

  const activeMessages = chats[activeContact] || [];
  const activeName =
    contacts.find((c) => c.id === activeContact)?.name || "Select a contact";

  return (
    <div className="bg-black text-white h-screen flex">
      {/* Sidebar */}
      <div className="w-1/3 border-r border-white/20 flex flex-col">
        <div className="p-4 border-b border-white/20">
          <h1 className="text-lg font-bold">Your Chats</h1>
        </div>

        <div className="flex-1 overflow-y-auto">
          {contacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => selectContact(contact.id)}
              className={`w-full text-left p-4 border-b border-white/10 hover:bg-white/10 flex items-center gap-3 ${
                activeContact === contact.id ? "bg-white/10" : ""
              }`}
            >
              <div
                className={`w-10 h-10 ${contact.color} rounded-full flex items-center justify-center`}
              >
                {contact.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold">{contact.name}</h3>
                <p className="text-xs text-gray-400">Tap to chat</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        <header className="p-4 border-b border-white/20 flex justify-between items-center">
          <div>
            <h2 id="chatWith" className="text-lg font-semibold">
              Chat with {activeName}
            </h2>
            {activeContact && <p className="text-sm text-green-400">Online</p>}
          </div>
        </header>

        {/* Messages */}
        <div
          ref={chatboxRef}
          className="flex-1 overflow-y-auto p-4 space-y-3 flex flex-col"
        >
          {activeContact ? (
            activeMessages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[70%] p-3 rounded-xl shadow w-fit ${
                  msg.sender === currentUser
                    ? "self-end bg-blue-500"
                    : "self-start bg-gray-700"
                }`}
              >
                <div className="flex justify-between items-center">
                  <strong>{msg.sender}</strong>
                  <small className="text-xs text-gray-300">{msg.time}</small>
                </div>
                <p className="mt-1">{msg.text}</p>
                {msg.sender === currentUser && (
                  <button
                    className="text-xs text-red-400 underline mt-2"
                    onClick={() => deleteMessage(msg.id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-center mt-10">
              Select a contact to start chatting.
            </p>
          )}
        </div>

        {/* Message Input */}
        <form
          onSubmit={handleSubmit}
          className="p-4 border-t border-white/20 flex items-center gap-3"
        >
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            type="text"
            placeholder="Type a message..."
            className="flex-1 bg-black border border-white/20 rounded-full px-4 py-2 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-blue-500 px-4 py-2 rounded-full hover:bg-blue-600"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatApp;
