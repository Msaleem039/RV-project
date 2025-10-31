'use client'

import React, { useState } from 'react';
import AIChatIcon from '@/assets/custom-icons/AIChatIcon';
import AdminIcon from '@/assets/custom-icons/dashboard/AdminIcon';
import SubmitIcon from '@/assets/custom-icons/SubmitIcon';
import { ChatBotIcon } from '@/assets/icons/icons';

const chatData = [
  {
    from: 'ai',
    text: `Hello! I understand you're interested in selling your RV. Can you tell me about your RV?`,
    time: '7:20',
  },
  {
    from: 'user',
    text: `Hi! Yes, I have a 2020 Winnebago Adventurer Class A motorhome that I'm looking to sell.`,
    time: '7:20',
    // avatar: '/assets/images/profile.png',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',

  },
  {
    from: 'ai',
    text: `Great! What's the approximate mileage on your Winnebago Adventurer?`,
    time: '7:20',
  },
  {
    from: 'user',
    text: `It has about 25,000 miles on it. It's in excellent condition.`,
    time: '7:20',
    // avatar: '/assets/images/profile.png',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',

  },
  
];

const ChatScreen = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(chatData);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      const userMsg = {
        from: 'user',
        text: message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      };
      setMessages(prev => [...prev, userMsg]);
      setMessage('');
      setTimeout(() => {
        const aiMsg = {
          from: 'ai',
          text: 'This is a dummy AI reply.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages(prev => [...prev, aiMsg]);
      }, 1000);
    }
  };
  return (
    <div className="flex flex-col h-full bg-white border border-[#F3F3F3] px-0 py-0">
      {/* Header */}
      <div className="px-4">
  <div className="flex items-center gap-3 px-8 pt-8 pb-4 border-b border-gray-300/10">
    <img
      src="https://randomuser.me/api/portraits/women/44.jpg"
      alt="John Smith"
      className="w-12 h-12 rounded-full object-cover border-2 border-white shadow"
    />

    <div className="flex flex-col">
      {/* Name and status in same row with gap-4 */}
      <div className="flex items-center gap-4">
        <span className="font-medium text-gray-300 text-[1rem]">John Smith</span>
        <span className="px-3 py-1 mb-2 rounded-full text-[0.625rem] font-normal bg-success/20 text-success">
          Active
        </span>
      </div>
      {/* RV title below */}
      <span className="text-[0.625rem] text-gray-200">RV001 - Class A Motorhome</span>
    </div>
  </div>
</div>


      {/* Chat Area */}
      <div className="flex-1 min-h-0 overflow-y-auto px-8 py-6 flex flex-col gap-6 bg-white">
        {messages.map((msg, i) =>
          msg.from === 'ai' ? (
            <div key={i} className="flex-row-reverse items-end gap-3">
              <div className="flex flex-col items-start">
                <div className="relative">
                  <div className="bg-primary-500 text-white font-normal px-5 py-3 rounded-2xl rounded-bl-none max-w-[350px] text-xs shadow ">
                    {msg.text}
                  </div>
                  <div className="absolute bottom-[-8px] w-0 h-0 border-l-transparent border-r-[0.875rem] border-r-transparent border-t-[8px] border-t-primary-500"></div>
                </div>
                <span className="text-[0.5169rem] text-[#888888] mt-2 ml-10">{msg.time}</span>
              </div>
              <ChatBotIcon />
            </div>
          ) : (
            <div key={i} className="gap-3">
              <div className="flex flex-col items-end">
                <div className="relative">
                  <div className="bg-gray-500 text-gray-300 px-5 py-3 rounded-2xl rounded-br-none max-w-[350px] text-[0.75rem] font-normal shadow">
                    {msg.text}
                  </div>
                  <div className="absolute -right-0 w-0 h-0  border-t-[14px] border-t-gray-500 border-l-[14px] border-l-transparent"></div>
                </div>
              </div>
              <div className='flex flex-row-reverse mt-5'>
                <img src={msg.avatar} alt="User" className="w-10 h-10 rounded-full shadow" />
              </div>
            </div>
          )
        )}
      </div>
      {/* Input Area */}
      <form onSubmit={handleSend} className="flex items-center justify-center rounded-2xl gap-3 px-4 my-4 mx-2 border-t border-[#F3F3F3] bg-gray-500">
        <input
          type="text"
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="Type your message here..."
          className="flex-1 rounded-2xl bg-gray-500 pt-5 ml-3 pb-16 text-gray-300  placeholder:text-gray-300/40 focus:outline-none text-[0.93rem]"
        />
        <button
          type="submit"
          className=" mb-10 rounded-2xl"
          aria-label="Send"
        >
          <SubmitIcon />
        </button>
      </form>
    </div>
  );
};

export default ChatScreen; 