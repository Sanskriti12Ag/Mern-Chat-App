import { useAuthContext } from "../../context/AuthContext";
import { extractTime } from "../../utils/extractTime";
import useConversation from "../../zustand/useConversation";

const Message = ({ message }) => {
    const { authUser } = useAuthContext();
    const { selectedConversation } = useConversation();
    const fromMe = message.senderId === authUser._id;
    const formattedTime = extractTime(message.createdAt);
    const chatClassName = fromMe ? "chat-end" : "chat-start";
    
    // ✅ FIXED: Proper avatar source hierarchy
    const profilePic = fromMe 
        ? (authUser.profilePic || "https://i.pravatar.cc/300?u=me")
        : (message.senderProfilePic || 
           selectedConversation?.profilePic || 
           "https://i.pravatar.cc/300?u=guest");

    const bubbleBgColor = fromMe ? "bg-blue-500" : "bg-gray-600";
    const shakeClass = message.shouldShake ? "shake" : "";

    return (
        <div className={`chat ${chatClassName}`}>
            {/* ✅ FIXED: Pure Tailwind - NO DaisyUI avatar classes */}
            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                <img 
                    src={profilePic}
                    alt={`${fromMe ? authUser.username || 'You' : 'User'} avatar`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        console.error('Avatar failed:', profilePic);
                        e.target.src = 'https://i.pravatar.cc/300?u=guest';
                    }}
                    loading="lazy"
                />
            </div>
            
            <div className={`chat-bubble text-white ${bubbleBgColor} ${shakeClass} pb-2`}>
                {message.message}
            </div>
            
            <div className='chat-footer opacity-50 text-xs flex gap-1 items-center'>
                {formattedTime}
            </div>
        </div>
    );
};

export default Message;
