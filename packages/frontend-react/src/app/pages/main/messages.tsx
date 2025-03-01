import {
    useContext,
    useEffect,
    useMemo,
    useState,
    useRef,
    ChangeEvent,
} from 'react';
import { useLocation } from 'react-router-dom';

//
import { IAllMessages } from 'services/repository/authentication';
import { uploadFile } from 'services/repository/authentication';
import { Avatar } from 'src/app/components/avatar';
import { TextField } from 'src/app/components/form/textField';
import SvgIcon from 'src/app/components/svg';
import { SocketContext, UserContext } from 'src/providers/context';
import { DialogView } from 'src/app/components/dialog';
import { FileViewer } from 'src/app/components/fileViewer';
import { updateIsRead } from 'services/libraries/socket';
import { Message } from './components/message';

// Assuming this is your file upload API function

export default () => {
    const [currentUser, setCurrentUser] = useState<IAllMessages | null>(null);
    const [message, setMessage] = useState('');
    const [filter, setFilter] = useState('');
    const [viewFile, setViewFile] = useState<string>('');
    const [files, setFiles] = useState<File[]>([]); // State for selected files
    const loggedUser = useContext(UserContext);
    const { messages, sendMessage } = useContext(SocketContext);
    const { state } = useLocation();
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const userMessages = useMemo(
        () => messages[currentUser?.userId || '']?.messages || [],
        [messages, currentUser]
    );
    const users = useMemo(
        () =>
            Object.values(messages).filter((u) =>
                u.name.toLowerCase().includes(filter.toLowerCase())
            ),
        [messages, filter]
    );

    const handleViewFile = (file: string) => setViewFile(file);

    const sendMessageCall = async () => {
        if (!message.trim() && files.length === 0) return;
        if (!currentUser) return;

        const fileURLs = await Promise.all(
            files.map(async (file) => await uploadFile(file))
        );

        await sendMessage(currentUser.publicKey, {
            senderId: loggedUser?.userId || '',
            receiverId: currentUser.userId,
            message: message.trim(),
            files: fileURLs,
        });
        setMessage('');
        setFiles([]);
        if (fileInputRef.current) fileInputRef.current.value = '';
        scrollToBottom();
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFiles((prev) => [...prev, ...Array.from(e.target.files || [])]);
        }
    };

    useEffect(() => {
        if (messages && state?.userId) {
            const selectedUser = messages[state.userId];
            setCurrentUser(selectedUser);
        } else if (Object.keys(messages).length && !currentUser) {
            const firstKey = Object.keys(messages)[0];
            setCurrentUser(messages[firstKey]);
        }
    }, [messages, state?.userId]);

    useEffect(() => {
        const timer = setTimeout(() => {
            scrollToBottom();
        }, 500);
        return () => {
            clearTimeout(timer);
        };
    }, [userMessages.length]);

    return (
        <div className="flex w-full h-[90dvh] divide-x min-h-full relative">
            <div className="flex flex-col gap-3 px-2 w-[300px] bg-gray-50">
                <p className="font-bold p-3">Messages</p>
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
                    {users.length > 0 ? (
                        users.map((user) => (
                            <div
                                key={user.userId}
                                className={`flex gap-3 items-center p-3 hover:bg-gray-100 rounded-md cursor-pointer relative ${
                                    currentUser?.userId === user.userId
                                        ? 'bg-gray-200'
                                        : ''
                                }`}
                                onClick={() => {
                                    setCurrentUser(user);
                                    updateIsRead({
                                        senderId: user.userId,
                                        receiverId: loggedUser?.userId,
                                        conversationId: user.conversationId,
                                    });
                                }}
                            >
                                <Avatar name={user.name} />
                                <div className="flex flex-col gap-1 max-w-[150px] w-full">
                                    <p className="text-sm font-medium truncate">
                                        {user.name}
                                    </p>
                                    <p className="text-sm text-gray-500 truncate">
                                        {messages[user.userId]?.lastMessage
                                            ?.message || 'No messages yet'}
                                    </p>
                                </div>
                                {messages[user.userId]?.unreadCount ? (
                                    <span className="self-start min-w-4 min-h-4 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-bold cursor-pointer">
                                        {messages[user.userId].unreadCount}
                                    </span>
                                ) : (
                                    <></>
                                )}
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500 text-center text-xl w-full py-10">
                            No users available
                        </p>
                    )}
                </div>
            </div>
            <div className="flex flex-col w-full h-full bg-white">
                {currentUser ? (
                    <div className="flex flex-col h-full">
                        <div className="flex gap-2 justify-between items-center p-3 border-b bg-gray-50">
                            <div className="flex gap-3 items-center">
                                <Avatar name={currentUser.name} />
                                <div className="flex flex-col gap-1">
                                    <p className="text-sm font-medium">
                                        {currentUser.name}
                                    </p>
                                    <p className="text-xs text-gray-500 capitalize">
                                        {currentUser.status}
                                    </p>
                                </div>
                            </div>
                            {/* <div className="flex gap-2">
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
                            </div> */}
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 w-full no-scrollbar bg-gray-100">
                            {userMessages.map((m, index) => (
                                <>
                                    {messages[currentUser.userId]
                                        ?.unreadCount ===
                                    userMessages.length - index ? (
                                        <div
                                            key={`${m.createdAt}_new`}
                                            className="inline-flex items-center justify-center min-w-full relative"
                                        >
                                            <hr className="w-full h-px my-8 bg-gray-200 border-0 dark:bg-gray-700" />
                                            <span
                                                className="absolute p-0.5 px-2 font-medium text-xs text-white bg-green-500 rounded-full -translate-x-1/2 left-1/2 cursor-pointer"
                                                onClick={() => {
                                                    updateIsRead({
                                                        senderId:
                                                            currentUser.userId,
                                                        receiverId:
                                                            loggedUser?.userId,
                                                        conversationId:
                                                            currentUser.conversationId,
                                                    });
                                                }}
                                            >
                                                New
                                            </span>
                                        </div>
                                    ) : (
                                        <></>
                                    )}
                                    <Message
                                        key={m.createdAt}
                                        setViewFile={setViewFile}
                                        alter={
                                            m.senderId === loggedUser?.userId
                                        }
                                        message={m}
                                    />
                                </>
                            ))}
                            <div
                                ref={messagesEndRef}
                                className="min-h-48 w-full"
                            />
                        </div>
                        <div className="flex gap-2 p-3 items-center border-t">
                            <div className="relative">
                                <button
                                    className="p-2 hover:bg-gray-200 rounded-md"
                                    onClick={() =>
                                        fileInputRef.current?.click()
                                    }
                                >
                                    <SvgIcon
                                        path="/icons/svg/app/pin.svg"
                                        className="w-6 h-6"
                                    />
                                </button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleFileChange}
                                    multiple
                                    className="hidden"
                                    accept="image/*,.pdf"
                                />
                                {files.length ? (
                                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-bold cursor-pointer">
                                        {files.length}
                                    </span>
                                ) : (
                                    <></>
                                )}
                            </div>
                            <TextField
                                name="message"
                                type="textarea"
                                value={message}
                                onChange={(field) => setMessage(field.value)}
                                onKeyPress={(e) =>
                                    e.key === 'Enter' &&
                                    !e.shiftKey &&
                                    sendMessageCall()
                                }
                                noError={true}
                                size="py-2 px-3 flex-1"
                                layoutClass="border-none"
                                placeHolder="Write your message..."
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
            <DialogView
                open={!!viewFile}
                close={() => handleViewFile('')}
                contentClass="!bg-black !bg-opacity-50 !border-none"
            >
                <FileViewer url={viewFile} />
            </DialogView>
        </div>
    );
};
