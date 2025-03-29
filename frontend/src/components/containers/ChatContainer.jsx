import { useChatStore } from '../../store/useChatStore.js';
import { useAuthStore } from '../../store/useAuthStore.js';
import { useEffect, useRef } from 'react';
import MessageInput from '../widgets/MessageInput.jsx';

import { howLongAgo } from '../../lib/time.js';

const ChatContainer = () => {
  const { messages, getMessages, isMessagesLoading, selectedUser, subscribeToMessages, unsubscribeFromMessages } = useChatStore();
  const { authUser } = useAuthStore();
  const chatEndRef = useRef(null); // Ref for auto-scrolling

  useEffect(() => {
    subscribeToMessages();
    getMessages(selectedUser.Id);

    return () => unsubscribeFromMessages();
  }, [getMessages, selectedUser.Id, subscribeToMessages, unsubscribeFromMessages]);

  
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]); // Triggered when messages change

  if (isMessagesLoading)
    return (
      <div className="flex justify-center items-center h-full w-full">
        <span className="loading loading-infinity loading-lg scale-150"></span>
      </div>
    );

  return (
    <div className="flex flex-col h-full max-h-screen">

      {console.log(messages)}

      {/* Chat Header */}
      <div className="flex items-center w-full bg-base-200 p-5 border-l-2 border-primary">
        {/* Profile Picture */}
        <div className="w-10 h-10 rounded-full border border-primary flex items-center justify-center text-lg font-bold text-primary">
          {selectedUser.avatar ? (
            <img
              src={selectedUser.avatar}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <span>{selectedUser.Username.substring(0, 2).toUpperCase()}</span>
          )}
        </div>

        {/* Username */}
        <span className="ml-3 text-lg font-semibold">{selectedUser.Username}</span>
      </div>

      {/* Chat Messages (Scrollable Area) */}
      <div className="flex-1 p-8 space-y-4 overflow-y-auto h-full max-h-full">
        {messages.map((message) => {
          const isOwnMessage = message.SenderId == authUser.Id;
          const alignmentClass = false ? "chat chat-end" : "chat chat-start";
          const messageColor = "bg-base-300"

          return (
            <div key={message.Id} className={alignmentClass}>
              {/* Chat Avatar */}
              <div className={`chat-image w-10 h-10 rounded-full border ${!isOwnMessage ? 'border-primary' : 'border-base'} flex items-center justify-center text-lg font-bold ${!isOwnMessage ? 'text-primary' : ''}`}>
                {selectedUser.avatar ? (
                  <img
                    src={selectedUser.avatar}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <span>{message.SenderUsername.substring(0, 2).toUpperCase()}</span>
                )}
              </div>

              {/* Chat Header */}
              <div className={`chat-header mb-2 ${!isOwnMessage ? 'text-primary' : 'text-base'}`}>
                {message.SenderUsername}
                <time className="text-xs opacity-50 ml-2">
                  {howLongAgo(message.Timestamp)}
                </time>
              </div>

              {/* Chat Bubble */}
              <div className={`chat-bubble ${messageColor}`}>{message.Content}</div>
            </div>
          );
        })}

        {/* Invisible div to scroll into view */}
        <div ref={chatEndRef}></div>
      </div>

      {/* Message Input */}
      <MessageInput />
    </div>
  );
};

export default ChatContainer;
