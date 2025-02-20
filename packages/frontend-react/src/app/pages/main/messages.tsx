import { useContext, useEffect, useMemo, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { IAllMessages } from 'services/repository/authentication';

//
import { Avatar } from 'src/app/components/avatar';
import { TextField } from 'src/app/components/form/textField';
import SvgIcon from 'src/app/components/svg';
import { SocketContext, UserContext } from 'src/providers/context';

//

export default () => {
    const [currentUser, setCurrentUser] = useState<IAllMessages | null>(null);
    const [message, setMessage] = useState('');
    const [filter, setFilter] = useState('');
    const user = useContext(UserContext);
    const { messages, sendMessage } = useContext(SocketContext);
    const { state } = useLocation();
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const userMessages = useMemo(
        () => messages[currentUser?.receiverId || '']?.messages || [],
        [messages, currentUser]
    );

    const users = useMemo(
        () =>
            Object.values(messages).filter((u) =>
                u.receiverName.toLowerCase().includes(filter)
            ),
        [messages, filter]
    );

    const sendMessageCall = async () => {
        if (!message.trim() || !currentUser) return;
        await sendMessage(currentUser.publicKey, {
            senderId: user?.userId || '',
            receiverId: currentUser.receiverId,
            message,
            files: [],
        });
        setMessage('');
        scrollToBottom();
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (messages && state?.userId) {
            const selectedUser = messages[state.userId];
            setCurrentUser(selectedUser);
        } else if (messages.length && !currentUser) {
            const firstKey = Object.keys(messages)[0];
            setCurrentUser(messages[firstKey]);
        }
    }, [messages, state?.userId]);

    useEffect(() => {
        scrollToBottom();
    }, [messages[currentUser?.receiverId || '']?.messages?.length]);

    return (
        <div className="flex w-full h-[90dvh] divide-x min-h-full relative">
            <div className="flex flex-col gap-3 px-2 min-w-[300px] bg-gray-50">
                <p className="font-bold p-3">Customer Messages</p>
                <TextField
                    name="filter"
                    type="text"
                    value={filter}
                    onChange={(field) => setFilter(field.value)}
                    noError={true}
                    size="p-2 px-3"
                    placeHolder="Search..."
                    startIcon={
                        <SvgIcon
                            path="/icons/svg/app/search.svg"
                            className="w-5 h-5 ml-3 -mr-1"
                        />
                    }
                />
                <div className="flex flex-col divide-y max-h-[82vh] overflow-y-auto no-scrollbar">
                    {users.map((user) => (
                        <div
                            key={user.receiverId}
                            className={`flex gap-3 items-center p-3 hover:bg-gray-100 rounded-md cursor-pointer ${currentUser?.receiverId === user.receiverId ? 'bg-gray-200' : ''}`}
                            onClick={() => setCurrentUser(user)}
                        >
                            <Avatar name={user.receiverName} />
                            <div className="flex flex-col gap-1 flex-1">
                                <p className="whitespace-nowrap truncate text-sm font-medium">
                                    {user.receiverName}
                                </p>
                                <p className="whitespace-nowrap text-sm text-gray-500 truncate">
                                    {messages[user.receiverId]?.messages?.slice(
                                        -1
                                    )?.[0]?.message || 'No messages yet'}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col w-full h-full bg-white">
                {currentUser ? (
                    <div className="flex flex-col h-full">
                        <div className="flex gap-2 justify-between items-center p-3 border-b bg-gray-50">
                            <div className="flex gap-3 items-center">
                                <Avatar name={currentUser.receiverName} />
                                <div className="flex flex-col gap-1">
                                    <p className="text-sm font-medium">
                                        {currentUser.receiverName}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        Online
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button className="p-2 hover:bg-gray-200 rounded-md">
                                    <SvgIcon
                                        path="/icons/svg/app/call.svg"
                                        className="w-5 h-5"
                                    />
                                </button>
                                <button className="p-2 hover:bg-gray-200 rounded-md">
                                    <SvgIcon
                                        path="/icons/svg/app/video.svg"
                                        className="w-5 h-5"
                                    />
                                </button>
                            </div>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 w-full no-scrollbar">
                            {userMessages.map((m, index) => (
                                <div
                                    key={index}
                                    className={`flex flex-col gap-1 p-3 rounded-lg w-fit max-w-[70%] ${
                                        m.senderId === user?.userId
                                            ? 'bg-blue-100 ml-auto self-end'
                                            : 'bg-gray-100 self-start'
                                    }`}
                                >
                                    {m.files?.map((f, i) => (
                                        <img
                                            key={i}
                                            src={f}
                                            className="w-32 h-32 rounded-md"
                                            alt="Attached file"
                                        />
                                    ))}
                                    {m.message && (
                                        <p className="text-sm">{m.message}</p>
                                    )}
                                    <p className="text-xs text-gray-500">
                                        {new Date(m.createdAt).toLocaleString(
                                            'en-US',
                                            { hour12: true }
                                        )}
                                    </p>
                                </div>
                            ))}
                            <div
                                ref={messagesEndRef}
                                className="min-h-48 w-full"
                            />
                        </div>
                        <div className="flex gap-2 p-3 items-center border-t">
                            <button className="p-2 hover:bg-gray-200 rounded-md">
                                <SvgIcon
                                    path="/icons/svg/app/pin.svg"
                                    className="w-6 h-6"
                                />
                            </button>
                            <TextField
                                name="message"
                                type="text"
                                value={message}
                                onChange={(field) => setMessage(field.value)}
                                // onKeyPress={(e) =>
                                //     e.key === 'Enter' && sendMessageCall()
                                // }
                                noError={true}
                                size="py-2 px-3 flex-1"
                                placeHolder="Type your message..."
                            />
                            <button
                                className="app-button-fill flex gap-2 items-center"
                                onClick={sendMessageCall}
                            >
                                <SvgIcon
                                    path="/icons/svg/app/send.svg"
                                    className="w-5 h-5"
                                />
                                Send
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center">
                        <p className="text-2xl text-gray-600 font-semibold">
                            Your messages are secure
                        </p>
                        <p className="text-gray-500 text-lg">
                            Select a user to start chatting
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};
