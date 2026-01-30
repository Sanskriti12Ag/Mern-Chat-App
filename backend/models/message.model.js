import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
    {
        senderId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        receiverId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        message: {
            type: String,
            required: true,
        },
        // ✅ NEW FIELDS: Fix "tailwind" text issue
        senderProfilePic: {
            type: String,
            default: "https://i.pravatar.cc/300?u=guest"
        },
        senderUsername: {
            type: String,
            default: "User"
        }
    },
    { timestamps: true }
);

const Message = mongoose.model("Message", messageSchema);

export default Message;
