import React, { useContext, useEffect, useRef, useState } from "react";
import assets from "../assets/assets.js";
import { formatMessageTime } from "../lib/utilis.js";
import { ChatContext } from "../context/ChatContext.jsx";
import { AuthContext } from "../context/AuthContext.jsx";
import toast from "react-hot-toast";

const ChatContainer = () => {
    const {
        messages,
        selectedUser,
        setSelectedUser,
        sendMessage,
        getMessages,
    } = useContext(ChatContext);

    const { authUser, onlineUsers } = useContext(AuthContext);
    const containerRef = useRef(null);
    const scrollEndRef = useRef(null);


    const [input, setInput] = useState("");


    /* ================= SEND TEXT MESSAGE ================= */
    const handleSendMessage = async (e) => {
        e.preventDefault();

        if (!input.trim()) return;

        await sendMessage({ text: input.trim() });
        setInput("");
    };

    /* ================= SEND IMAGE ================= */
    const handleSendImage = async (e) => {
        const file = e.target.files[0];

        if (!file || !file.type.startsWith("image/")) {
            toast.error("Select a valid image file");
            return;
        }

        const reader = new FileReader();

        reader.onloadend = async () => {
            await sendMessage({ image: reader.result });
            e.target.value = "";
        };

        reader.readAsDataURL(file);
    };

    /* ================= FETCH MESSAGES ================= */
    useEffect(() => {
        if (selectedUser?._id) {
            getMessages(selectedUser._id);
        }
    }, [selectedUser, getMessages]);

    /* ================= AUTO SCROLL ================= */
    //     useEffect(() => {
    //  const container = scrollEndRef.current?.parentNode;
    //     const isNearBottom =
    //     container.scrollHeight - container.scrollTop - container.clientHeight < 100;

    //     if (isNearBottom) {
    //        scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
    //     }
    //     }, [messages]);

    
  const scrollToBottom = () => {
    const container = containerRef.current;
    if (!container) return;

        const distanceFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;

      if (distanceFromBottom < 150) {
      // Use requestAnimationFrame for smooth scrolling
      requestAnimationFrame(() => {
        scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);





    /* ================= IF NO USER SELECTED ================= */
    if (!selectedUser) {
        return (
            <div className="flex flex-col justify-center items-center gap-2 text-gray-500 bg-white/10 max-md:hidden">
                <img src={assets.logo} alt="logo" className="max-w-80" />
                <p className="text-lg font-medium text-white">
                    Chat Anywhere at Anytime
                </p>
            </div>
        );
    }

    return (
        <div className="h-full overflow-hidden scroll relative backdrop-blur-lg">
            {/* ================= HEADER ================= */}
            <div className="flex items-center gap-3 py-3 mx-4 border-b border-stone-500">
                <img
                    src={selectedUser?.profilePic || assets.avatar_icon}
                    alt="avatar"
                    className="w-8 rounded-full"
                />

                <div className="flex-1">
                    <p className="text-lg text-white flex items-center gap-2">
                        {selectedUser.fullName}
                        {onlineUsers?.includes(selectedUser._id) && (
                            <span className="w-2 h-2 rounded-full bg-green-500" />
                        )}
                    </p>
                </div>

                <img
                    onClick={() => setSelectedUser(null)}
                    src={assets.arrow_icon}
                    alt="Back"
                    className="md:hidden max-w-7 cursor-pointer"
                />

                <img
                    src={assets.help_icon}
                    alt="Help"
                    className="max-md:hidden max-w-5"
                />
            </div>

            {/* ================= CHAT AREA ================= */}
            <div className="flex flex-col h-[calc(100%-110px)] overflow-y-auto p-3 pb-6 "    ref={containerRef}>
                {messages?.map((msg, index) => {
                    const isMe = msg.senderId === authUser?._id;

                    return (
                        <div
                            key={index}
                            className={`flex items-end gap-2 mb-6 ${isMe ? "justify-end" : "justify-start"
                                }`}
                        >
                            {!isMe && (
                                <img
                                    src={
                                        selectedUser?.profilePic || assets.avatar_icon
                                    }
                                    alt="user"
                                    className="w-7 rounded-full"
                                />
                            )}

                            {msg.image ? (
                                <img
                                    src={msg.image}
                                    alt="chat-img"
                                    className="max-w-[230px] border border-gray-700 rounded-lg"
                                />
                            ) : (
                                <p
                                    className={`p-2 max-w-[220px] md:text-sm font-light rounded-lg break-words ${isMe
                                        ? "bg-violet-500/30 text-white rounded-br-none"
                                        : "bg-gray-700 text-white rounded-bl-none"
                                        }`}
                                >
                                    {msg.text}
                                </p>
                            )}

                            {isMe && (
                                <img
                                    src={
                                        authUser?.profilePic || assets.avatar_icon
                                    }
                                    alt="me"
                                    className="w-7 rounded-full"
                                />
                            )}

                            <p className="text-gray-500 text-xs">
                                {formatMessageTime(msg.createdAt)}
                            </p>
                        </div>
                    );
                })}

                <div ref={scrollEndRef} />
            </div>

            {/* ================= INPUT AREA ================= */}
            <div className="absolute bottom-0 left-0 right-0 flex items-center gap-3 p-3">
                <form
                    onSubmit={handleSendMessage}
                    className="flex-1 flex items-center bg-gray-100/12 px-3 rounded-full"
                >
                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        type="text"
                        placeholder="Send a message"
                        className="flex-1 text-sm p-3 bg-transparent border-none outline-none text-white placeholder-gray-400"
                    />

                    <input
                        onChange={handleSendImage}
                        type="file"
                        id="image"
                        accept="image/png, image/jpg, image/jpeg"
                        hidden
                    />

                    <label htmlFor="image">
                        <img
                            src={assets.gallery_icon}
                            alt="gallery"
                            className="w-5 mr-2 cursor-pointer"
                        />
                    </label>
                </form>

                <img
                    onClick={handleSendMessage}
                    src={assets.send_button}
                    alt="send"
                    className="w-7 cursor-pointer mr-2"
                />
            </div>
        </div>
    );
};

export default ChatContainer;
