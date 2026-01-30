import { useSocketContext } from "../../context/SocketContext";
import useConversation from "../../zustand/useConversation";

const Conversation = ({ conversation, lastIdx, emoji }) => {
    const { selectedConversation, setSelectedConversation } = useConversation();
    const { onlineUsers } = useSocketContext();
    const isSelected = selectedConversation?._id === conversation._id;
    const isOnline = onlineUsers.includes(conversation._id);

    // DEBUG: Log the profilePic URL
    console.log('Avatar URL:', conversation.profilePic);

    return (
        <>
            <div
                className={`flex gap-2 items-center hover:bg-sky-500 rounded p-2 py-1 cursor-pointer
                ${isSelected ? "bg-sky-500" : ""}
            `}
                onClick={() => setSelectedConversation(conversation)}
            >
                <div className={`avatar ${isOnline ? "online" : ""}`}>
                    <div className='w-12 rounded-full'>
                        {/* FIXED: Add error handling + force reload */}
                        <img 
                            src={conversation.profilePic}
                            alt={`${conversation.fullName} avatar`}
                            onError={(e) => {
                                console.error('🛑 Avatar failed:', conversation.profilePic);
                                // Force fallback to visible broken image (no silent DaisyUI fallback)
                                e.target.src = 'https://via.placeholder.com/48x48/6c757d/ffffff?text=👤';
                            }}
                            onLoad={() => console.log('✅ Avatar loaded:', conversation.profilePic)}
                            loading="lazy"
                        />
                    </div>
                </div>

                <div className='flex flex-col flex-1'>
                    <div className='flex gap-3 justify-between'>
                        <p className='font-bold text-gray-200'>{conversation.fullName}</p>
                        <span className='text-xl'>{emoji}</span>
                    </div>
                </div>
            </div>

            {!lastIdx && <div className='divider my-0 py-0 h-1' />}
        </>
    );
};

export default Conversation;
