const mongoose = require("mongoose");

const TicketSchema = new mongoose.Schema(
    {
        ticketId:{
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        category: {
            type: String,
            required: true,
            enum: ["Hardware", "Software", "Network", "Printer", "Email", "Account Access", "Other"]
        },

        priority: {
            type: String,
            required: true,
            enum: ["Low", "Medium", "High", "Critical"],
            default: "Low"
        },

        status: {
            type: String,
            required: true,
            enum: ["Open", "Assigned", "In Progress", "Resolved", "Closed", "Reopened"],
            default: "Open"
        },

        createdBy: {
            type: ObjectId,
            required: true,
            ref: "User"
        },

        assignedTo: {
            type: String,
            ref: "User"
        },

        attachments: {
            type: [String],
            default: []
        },

        resolutionNotes: {
            type: String,
            trim: true
        },

        closedBy: {
            type: ObjectId,
            ref: "User"
        },

        closedAt: {
            type: Date
        }
    },
    {
        timestamps : true
    }
);

module.exports = mongoose.model("Tickets",TicketSchema);