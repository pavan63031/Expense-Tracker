const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) => {
    return jwt.sign({ id },process.env.JWT_SECRET, { expiresIn : "4h"});
}


// exports.registerUser = async (req,res) => {
//     const {fullName,email,password,profileImageUrl} = req.body;

//     if(!fullName || !email || !password){
//        return res.status(400).json({message : "all details are required"});
//     }

//     try{
//         const existingUser = await User.findOne({email});
//         if(existingUser){
//             return res.status(400).json({message : "User Exists"});
//         }

//         const user = await User.create({
//             fullName,
//             email,
//             password,
//             profileImageUrl,
//         });

//        return res.status(201).json({
//             id : user._id,
//             user,
//             token : generateToken(user._id),
//         });
//     }
//     catch(err){
//       return  res.status(500).json({message : "server error"});
//     }
// };

// exports.loginUser = async (req,res) => {
//     const {email,password} = req.body;
//     if(!email || !password) {
//         return res.status(400).json({message : "All Fields Are Required"});
//     }

//     try{
//         const user = await User.findOne({email});
//         if(!user || !(await user.comparePassword(password))) {
//             return res.status(400).json({message : "Invalid Credentials"});
//         }

//          return res.status(201).json({
//             id : user._id,
//             user,
//             token : generateToken(user._id),
//         });
//     }
//     catch(err){
//             res.status(500).json({message : "Error of Server"});
//         }
// };

// exports.getUserInfo = async () => {
//     try{
//         const user = await User.findById(req.user.id).select("-password");

//         if(!user){
//             return res.status(404).json({message : "User Not Found!"});
//         }
//         return res.status(200).json(user);
//     }
//     catch(err){
//         console.log(err);
//     }
// };

exports.registerUser = async (req, res) => {
    const { fullName, email, password, profileImageUrl } = req.body;

    if (!fullName || !email || !password) {
        return res.status(400).json({ message: "All details are required" });
    }

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const user = await User.create({
            fullName,
            email,
            password,
            profileImageUrl,
        });

        return res.status(201).json({
            id: user._id,
            fullName: user.fullName,
            email: user.email,
            profileImageUrl: user.profileImageUrl,
            token: generateToken(user._id),
        });
    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message });
    }
};


exports.loginUser = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const user = await User.findOne({ email });
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        return res.status(200).json({
            id: user._id,
            fullName: user.fullName,
            email: user.email,
            profileImageUrl: user.profileImageUrl,
            token: generateToken(user._id),
        });
    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message });
    }
};


exports.getUserInfo = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User Not Found!" });
        }

        return res.status(200).json(user);
    } catch (err) {
        return res.status(500).json({ message: "Server Error", error: err.message });
    }
};


