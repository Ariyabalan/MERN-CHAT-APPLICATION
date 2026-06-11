import cloudinary from "../lib/cloudinary.js";
import { generateToken } from "../lib/utilis.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs"

//signup
export const signup = async (req, res) => {

    const { fullName, email, password, bio } = req.body;

    try {
        if (!fullName || !email || !password || !bio) {
            return res.json({ success: false, message: "Missing Details!" })
        }

        const user = await User.findOne({ email });

        if (user) {
            return res.json({ success: false, message: "Account Already Exists!" })
        }

        //password creating
        const salt = await bcrypt.genSalt(10);
        const hashedPaswword = await bcrypt.hash(password, salt);

        //creating new user
        const newUser = await User.create({
            fullName,
            email,
            password: hashedPaswword,
            bio,
        })

        // Token
        const token = generateToken(newUser._id) //generate a token 
        res.json({ success: true, userData: newUser, token, message: "Account created SuccessfullY!" });

    } catch (error) {
        console.log("Error in signup  controllers", error);
        res.json({ success: false, message: error.message });
    }
}

//login
export const login = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password are required"
            });
        }

        const userData = await User.findOne({ email });

        if (!userData) {
            return res.status(400).json({
                success: false,
                message: "User not found"
            });
        }

        const isPasswordCorrect = await bcrypt.compare(password, userData.password);

        if (!isPasswordCorrect) {
            return res.status(400).json({
                success: false,
                message: "Invalid Credentials"
            });
        }

        const token = generateToken(userData._id);

        // Remove password before sending
        const userResponse = {
            _id: userData._id,
            fullName: userData.fullName,
            email: userData.email,
            bio: userData.bio,
        };

        res.status(200).json({
            success: true,
            user: userResponse,
            token,
            message: "Login successfully!"
        });

    } catch (error) {
        console.log("Error in login controller:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


//checkAuth
export const checkAuth = async (req, res) => {
    try {

        const user = {
            _id: req.user._id,
            fullName: req.user.fullName,
            email: req.user.email,
            bio: req.user.bio,
            profilePic: req.user.profilePic
        };

        res.status(200).json({
            success: true,
            user,
            message: "Authenticated successfully"
        });

    } catch (error) {
        console.log("error in checkAuth", error)
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};






//updateprofile
export const updateProfile = async (req, res) => {
    try {

        const { fullName, bio, profilePic } = req.body

        const userId = req.user._id;

        let updatedUser;

        if (profilePic) {
            const upload = await cloudinary.uploader.upload(profilePic);
            updatedUser = await User.findByIdAndUpdate(
                userId,
                { profilePic: upload.secure_url, bio, fullName },
                { new: true }
            );
        } else {
            updatedUser = await User.findByIdAndUpdate(
                userId,
                { bio, fullName },
                { new: true }
            );
        }


        res.json({ success: true, user: updatedUser, message: "changes occurs in updateProfile" });

    }
    catch (error) {
        console.log("Error in update profile controller:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
