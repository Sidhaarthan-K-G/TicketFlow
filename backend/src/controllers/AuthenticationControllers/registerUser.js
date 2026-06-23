const bcrypt = require("bcrypt");

const User = require("../../models/Users");

const registerUser = async(req, res) => {
    try{
        const {name, email, password, mobileNo, role} = req.body;

        if(!name || !email || !password || !mobileNo || !role){
            return res.status(400).json({
                success: false,
                message: "All required fields must be provided",
            });
        }

        const existingUser = await User.findOne({email});

        if(existingUser){
            res.status(409).json({
                success: false,
                message: "User already exists",
            })
        }

        const hashedPwd = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPwd,
            mobileNo,
            role
        });

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    }
    catch(err){
        console.error(err);
        return res.status(500).json({
            success: false,
            message: "Internal Server error"
        })
    }
};

module.exports = registerUser