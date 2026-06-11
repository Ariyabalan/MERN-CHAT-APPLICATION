import React, { useEffect, useState, useContext } from "react";
import assets from "../assets/assets.js";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";
import { ChatContext } from "../context/ChatContext.jsx";

const SideBar = () => {
  const {
    getUsers,
    users,
    selectedUser,
    setSelectedUser,
    unseenMessages,

  } = useContext(ChatContext);

  const { logout, onlineUsers } = useContext(AuthContext);

  const [input, setInput] = useState("");
  const navigate = useNavigate();

  // ✅ Fetch users when component mounts or online users change
  useEffect(() => {
    getUsers();
  }, [onlineUsers]);

  // ✅ Filtered Users Logic
  const filteredUsers =
    input.trim() === ""
      ? users
      : users.filter((user) =>
          user.fullName.toLowerCase().includes(input.toLowerCase())
        );

  return (
    <div
      className={`bg-[#8185B2]/10 h-full p-5 rounded-r-xl overflow-y-scroll text-white ${
        selectedUser ? "max-md:hidden" : ""
      }`}
    >
      {/* Header */}
      <div className="pb-5">
        <div className="flex justify-between items-center">
          <img src={assets.logo} alt="logo" className="max-w-40" />

          <div className="relative py-2 group">
            <img
              src={assets.menu_icon}
              alt="menu"
              className="max-h-5 cursor-pointer"
            />

            <div className="absolute top-full right-0 z-20 w-32 p-5 rounded-md bg-[#282142] border border-gray-600 text-gray-100 hidden group-hover:block">
              <p
                className="cursor-pointer text-xs"
                onClick={() => navigate("/profile")}
              >
                Edit Profile
              </p>

              <hr className="my-2 border-t border-gray-500" />

              <p
                onClick={logout}
                className="cursor-pointer text-xs"
              >
                Logout
              </p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="bg-[#282142] rounded-full px-4 py-3 flex items-center gap-2 mt-5">
          <img
            src={assets.search_icon}
            alt="search"
            className="w-3"
          />

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            className="bg-transparent border-none outline-none text-white text-xs placeholder:text-[#c8c8c8] flex-1"
            placeholder="Search User..."
          />
        </div>
      </div>

      {/* User List */}
      <div className="flex flex-col">
        {filteredUsers?.length > 0 ? (
          filteredUsers.map((user) => (
            <div
              key={user._id}
              onClick={() => setSelectedUser(user) }
              className={`relative flex items-center gap-2 p-2 pl-4 rounded cursor-pointer max-sm:text-sm ${
                selectedUser?._id === user._id
                  ? "bg-[#282142]/50"
                  : ""
              }`}
            >
              <img
                src={user?.profilePic || assets.avatar_icon}
                alt="avatar"
                className="w-[35px] aspect-square rounded-full"
              />

              <div className="flex flex-col leading-5">
                <p>{user.fullName}</p>

                {onlineUsers?.includes(user._id) ? (
                  <span className="text-green-400 text-xs">
                    Online
                  </span>
                ) : (
                  <span className="text-neutral-400 text-xs">
                    Offline
                  </span>
                )}
              </div>

              {unseenMessages?.[user._id] > 0 && (
                <p className="absolute top-4 right-4 text-xs h-5 w-5 flex justify-center items-center rounded-full bg-violet-500/50">
                  {unseenMessages[user._id]}
                </p>
              )}
            </div>
          ))
        ) : (
          <p className="text-center text-sm text-gray-400 mt-5">
            No Users Found
          </p>
        )}
      </div>
    </div>
  );
};

export default SideBar;
