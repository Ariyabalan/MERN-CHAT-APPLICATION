import React, { useEffect, useState, useContext } from "react";
import assets from "../assets/assets";
import { AuthContext } from "../context/AuthContext";
import { ChatContext } from "../context/ChatContext";

const RightSideBar = () => {
  const { selectedUser, messages } = useContext(ChatContext);
  const { logout, onlineUsers } = useContext(AuthContext);

  const [msgImages, setMsgImages] = useState([]);

  // ✅ get all images from messages
  useEffect(() => {
    if (messages?.length) {
      const images = messages
        .filter((msg) => msg.image)   // only messages with image
        .map((msg) => msg.image);     // extract image url

      setMsgImages(images);
    }
  }, [messages]);

  return (
    selectedUser && (
      <div className="bg-[#8185B2]/10 text-white w-full relative overflow-y-scroll max-md:hidden">

        {/* USER INFO */}
        <div className="pt-16 flex flex-col items-center gap-2 text-xs font-light mx-auto">
          <img
            src={selectedUser?.profilePic || assets.avatar_icon}
            alt="profile"
            className="w-20 aspect-square rounded-full object-cover"
          />

          <h1 className="px-10 text-xl font-medium mx-auto flex items-center gap-2">
            {onlineUsers.includes(selectedUser._id) && (
              <span className="w-2 h-2 rounded-full bg-green-500" />
            )}
            {selectedUser.fullName}
          </h1>

          <p className="px-10 mx-auto text-center">
            {selectedUser.bio}
          </p>
        </div>

        <hr className="border-[#ffffff50] my-5" />

        {/* MEDIA SECTION */}
        <div className="px-5 text-xs">
          <p className="mb-2">Media</p>

          <div className="max-h-[200px] overflow-y-scroll grid grid-cols-2 gap-4 opacity-80">
            {msgImages.length > 0 ? (
              msgImages.map((url, index) => (
                <div key={index} onClick={() => window.open(url, "_blank")}>
                  <img
                    src={url}
                    alt="media"
                    className="h-full rounded-md object-cover cursor-pointer"
                  />
                </div>
              ))
            ) : (
              <p className="col-span-2 text-center text-gray-400">
                No media shared
              </p>
            )}
          </div>
        </div>

        {/* LOGOUT */}
        <button
          onClick={logout}
          className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-400 to-violet-600 text-white text-sm py-2 px-20 rounded-full"
        >
          Logout
        </button>
      </div>
    )
  );
};

export default RightSideBar;
