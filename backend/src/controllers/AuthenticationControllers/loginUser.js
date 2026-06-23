const User = require("../../models/Users");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv")
dotenv.config();
const loginUser = async(req, res) => {
    try{

        const {email, password} = req.body;
    
        if(!email || !password){
            return res.status(400).json({
                success:  false,
                message: "Credentials are required"
            })
        }
    
        const existingUser = await User.findOne({email});
        if(!existingUser){
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        const isMatch = await bcrypt.compare(
            password,
            existingUser.password
        )

        if(!isMatch){
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            })
        }
        

        const token = jwt.sign(
            {
                id: existingUser._id,
                role: existingUser.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        )

        return res.status(200).json({
            success: true,
            message: "Login Successful",
            token,
            user:{
                id: existingUser._id,
                name: existingUser.name,
                email: existingUser.email,
                role: existingUser.role
            }
        });
    }
    catch(err){
        console.error(err);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
};

module.exports = loginUser;