import { createContext, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";


//backend url setup with axios
const backendUrl = import.meta.env.VITE_BACKEND_URL;
axios.defaults.baseURL = backendUrl;

//creating a context
export const AuthContext = createContext();


//Authprovider
export const AuthProvider = ({ children }) => {

    //state variables
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [authUser, setAuthUser] = useState(null);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [socket, setSocket] = useState(null);

    //check if user is authenticated and if so , set the user data and connect the socket

    const checkAuth = async () => {
        try {
            const { data } = await axios.get("/api/auth/check");
            if (data.success) {
                setAuthUser(data.user);
                connectSocket(data.user);
            }

            toast.success(data.message);

        } catch (error) {
            console.log("error in check auth", error);
            toast.error(error.message);

        }
    }


    //login function to handle user authenctication and socket connection

    const login = async (state, credentials) => {
        try {
            const { data } = await axios.post(`/api/auth/${state}`, credentials);
            if (data.success) {
                setAuthUser(data.userdata);
                connectSocket(data.userdata);
                axios.defaults.headers.common["token"] = data.token;
                // axios.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
                setToken(data.token);
                localStorage.setItem("token", data.token);
                toast.success(data.message);
            } else {
                toast.error(data.message);
            }

        } catch (error) {
            toast.error(error.message);

        }
    }

    //logout function to handle users logouyt and socket disconnection
    const logout = async () => {
        localStorage.removeItem("token");
        setToken(null);
        setAuthUser(null);
        setOnlineUsers([]);
        axios.defaults.headers.common["token"] = null;
        // delete axios.defaults.headers.common["Authorization"];

        toast.success("Logout successfully");
        socket.disconnect();
    }

    const updateProfile = async (body) => {
        try {
            const { data } = await axios.put(
                "/api/auth/update-profile",
                body,
                {
                    headers: {
                        token: localStorage.getItem("token")
                    }
                }
            );

            if (data.success) {
                setAuthUser(data.user);
                toast.success("Profile updated successfully!");
            }

        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };


    //calling useEffect
    useEffect(() => {
        if (token) {
            axios.defaults.headers.common["token"] = token;
            // axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
            checkAuth();
        }
    }, [token])



    //connet socket function to handle socket and online users updates

    const connectSocket = (userdata) => {
        if (!userdata || socket?.connected) return;
        const newSocket = io(backendUrl, {
            query: {
                userId: userdata._id,
            }
        });
        newSocket.connect();
        setSocket(newSocket);

        newSocket.on("getOnlineUsers", (userIds) => {
            setOnlineUsers(userIds)
        })
    }






    const value = {
        axios,
        authUser,
        onlineUsers,
        socket,
        login,
        logout,
        updateProfile
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
