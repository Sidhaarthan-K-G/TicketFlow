const mongoose = require("mongoose");

const AttachmentSchema = new mongoose.Schema(
    {
        fileName: {
            type: String,
            required: true,
            trim: true
        },

        originalName: {
            type: String,
            required: true,
            trim: true
        },

        fileUrl: {
            type: String,
            required: true
        },

        mimeType: {
            type: String,
            required: true
        },

        fileSize: {
            type: String,
            required: true
        },

        uploadedBy: {
            type: ObjectId,
            required: true,
            ref: "User"
        },

        ticketId: {
            type: ObjectId,
            required: true,
            ref: "Ticket"
        },

        uploadedAt: {
            type: Data,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
)

module.exports = mongoose.model("Attachments", AttachmentSchema);