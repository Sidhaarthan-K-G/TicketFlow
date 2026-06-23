const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
    {
        name : {
            type : String,
            required : true,
            trim : true
        },

        email : {
            type : String,
            required : true,
            trim : true,
            lowercase : true
        },

        password : {
            type : String,
            required : true
        },

        role : {
            type : String,
            enum : ["user", "admin", "agent"],
            default : "user"
        },

        employeeId : {
            type : String,
            unique : true
        },

        mobileNo : {
            type : String,
            required : true,
            trim : true
        },

        isActive : {
            type : Boolean,
            default : true
        },

        lastLogin : {
            type : Date
        }     
    },
    {
        timestamps : true
    }
);

module.exports = mongoose.model("User", UserSchema);
