import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import assets from "../assets/assets";
import { AuthContext } from "../context/AuthContext";

const Profile = () => {
  const { authUser, updateProfile } = useContext(AuthContext);

  const [selectedImage, setSelectedImage] = useState("");
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");

  const navigate = useNavigate();

  // ✅ important – set values after authUser loads
  useEffect(() => {
    if (authUser) {

      setSelectedImage(authUser?.profilePic || "");
      setName(authUser.fullName || "");
      setBio(authUser.bio || "");
    }
  }, [authUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    let updatedData = {
      fullName: name,
      bio: bio,
    };

    try {
      if (selectedImage) {
        const reader = new FileReader();

        reader.onloadend = async () => {
          updatedData.profilePic = reader.result;
          await updateProfile(updatedData);
          navigate("/");
        };

        reader.readAsDataURL(selectedImage);
      } else {
        await updateProfile(updatedData);
        navigate("/");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-4xl p-10 backdrop-blur-2xl text-gray-300 border border-gray-600 rounded-lg flex items-center justify-between max-sm:flex-col-reverse">

        {/* LEFT */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 flex-1">
          <h3 className="text-3xl font-semibold">Profile details</h3>

          <label
            htmlFor="avatar"
            className="flex items-center gap-3 cursor-pointer"
          >
            <input
              type="file"
              id="avatar"
              accept=".png, .jpeg, .jpg"
              hidden
              onChange={(e) => setSelectedImage(e.target.files[0])}
            />

            <img
              src={
                selectedImage
                  ? URL.createObjectURL(selectedImage)
                  : authUser?.profilePic || assets.avatar_icon
              }
              alt="avatar"
              className="w-14 h-14 rounded-full object-cover"
            />

            Upload Profile Image
          </label>

          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            type="text"
            required
            placeholder="Your Name"
            className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
          />

          <textarea
            onChange={(e) => setBio(e.target.value)}
            value={bio}
            placeholder="Type Your Bio..."
            required
            rows={3}
            className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
          />

          <button
            className="bg-gradient-to-r from-purple-400 to-violet-600 text-white p-2 rounded-full text-lg"
            type="submit"
          >
            Save
          </button>
        </form>

        {/* RIGHT */}
        <img
          className="w-40 h-40 rounded-full object-cover mx-10 max-sm:mt-10"
          src={authUser?.profilePic || assets.logo_icon}
          alt="profile"
        />
      </div>
    </div>
  );
};

export default Profile;
