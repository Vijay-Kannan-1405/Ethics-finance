import { useState, useEffect, useRef } from 'react';

//
import { addChatResponse } from 'services/repository/business';
import { TextField } from 'src/app/components/form/textField';
import SvgIcon from 'src/app/components/svg';
import { generateKey } from 'services/repository/utils';
import { Logo } from 'src/app/components/logo';

//
interface IMessage {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
}

export default () => {
    const [messages, setMessages] = useState<IMessage[]>([]);
    const [userInput, setUserInput] = useState('');
    const [step, setStep] = useState(0);
    const [userData, setUserData] = useState({
        name: '',
        email: '',
        phone: '',
    });
    const [isOpen, setIsOpen] = useState(false);
    const [isBotTyping, setIsBotTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Initial greeting
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setIsBotTyping(true);
            setTimeout(() => {
                setMessages([
                    {
                        id: generateKey(),
                        text: "Hi there! I'm here to assist you. How can I help you today?",
                        sender: 'bot',
                        timestamp: new Date(),
                    },
                ]);
                setIsBotTyping(false);
            }, 1000);
        }
    }, [isOpen]);

    // Input validation functions
    const isValidName = (name: string) => /^[a-zA-Z\s]{2,}$/.test(name.trim());
    const isValidEmail = (email: string) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const isValidPhone = (phone: string) => /^\d{10}$/.test(phone.trim());

    // Handle user input submission
    const handleSend = async () => {
        if (userInput.trim() === '') {
            setMessages((prev) => [
                ...prev,
                {
                    id: generateKey(),
                    text: 'Please type something so I can assist you!',
                    sender: 'bot',
                    timestamp: new Date(),
                },
            ]);
            return;
        }

        const newUserMessage: IMessage = {
            id: generateKey(),
            text: userInput,
            sender: 'user',
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, newUserMessage]);
        setUserInput('');
        setIsBotTyping(true);

        await new Promise((resolve) => setTimeout(resolve, 800));

        let botResponse: IMessage;

        switch (step) {
            case 0: // Initial question
                if (
                    userInput.toLowerCase().includes('help') ||
                    userInput.toLowerCase().includes('info')
                ) {
                    botResponse = {
                        id: generateKey(),
                        text: "I'd be happy to help! To get started, may I have your name, please?",
                        sender: 'bot',
                        timestamp: new Date(),
                    };
                    setStep(1);
                } else {
                    botResponse = {
                        id: generateKey(),
                        text: "I'm here to assist you! Could you tell me your name so we can proceed?",
                        sender: 'bot',
                        timestamp: new Date(),
                    };
                    setStep(1);
                }
                break;

            case 1: // Collect and validate name
                if (isValidName(userInput)) {
                    setUserData((prev) => ({ ...prev, name: userInput }));
                    botResponse = {
                        id: generateKey(),
                        text: `Nice to meet you, ${userInput}! What’s your email address?`,
                        sender: 'bot',
                        timestamp: new Date(),
                    };
                    setStep(2);
                } else {
                    botResponse = {
                        id: generateKey(),
                        text: 'Hmm, that doesn’t seem like a valid name. Please enter your full name (at least 2 letters, no numbers).',
                        sender: 'bot',
                        timestamp: new Date(),
                    };
                }
                break;

            case 2: // Collect and validate email
                if (isValidEmail(userInput)) {
                    setUserData((prev) => ({ ...prev, email: userInput }));
                    botResponse = {
                        id: generateKey(),
                        text: 'Got it! Now, could you share your phone number? (10 digits, no spaces or dashes)',
                        sender: 'bot',
                        timestamp: new Date(),
                    };
                    setStep(3);
                } else {
                    botResponse = {
                        id: generateKey(),
                        text: 'That email doesn’t look right. Please enter a valid email address (e.g., you@example.com).',
                        sender: 'bot',
                        timestamp: new Date(),
                    };
                }
                break;

            case 3: // Collect and validate phone
                if (isValidPhone(userInput)) {
                    setUserData((prev) => ({ ...prev, phone: userInput }));
                    botResponse = {
                        id: generateKey(),
                        text: 'Thank you! I’ve got all your details. We’ll reach out to you soon!',
                        sender: 'bot',
                        timestamp: new Date(),
                    };
                    await addChatResponse({
                        name: userData.name,
                        email: userData.email,
                        phoneNumber: userInput,
                        chat: JSON.stringify(messages),
                    });
                    setStep(4);
                } else {
                    botResponse = {
                        id: generateKey(),
                        text: 'That phone number doesn’t seem correct. Please enter a 10-digit number (e.g., 1234567890).',
                        sender: 'bot',
                        timestamp: new Date(),
                    };
                }
                break;

            case 4: // Post-submission conversation
                if (
                    userInput.toLowerCase().includes('thanks') ||
                    userInput.toLowerCase().includes('thank you')
                ) {
                    botResponse = {
                        id: generateKey(),
                        text: 'You’re welcome! Anything else I can do for you?',
                        sender: 'bot',
                        timestamp: new Date(),
                    };
                } else if (
                    userInput.toLowerCase().includes('no') ||
                    userInput.toLowerCase().includes('bye')
                ) {
                    botResponse = {
                        id: generateKey(),
                        text: 'Alright, take care! Feel free to chat with me anytime.',
                        sender: 'bot',
                        timestamp: new Date(),
                    };
                } else {
                    botResponse = {
                        id: generateKey(),
                        text: 'I’ve submitted your info. How else can I assist you today?',
                        sender: 'bot',
                        timestamp: new Date(),
                    };
                }
                break;

            default:
                botResponse = {
                    id: generateKey(),
                    text: 'I’m not sure what you mean. How can I assist you?',
                    sender: 'bot',
                    timestamp: new Date(),
                };
        }

        setMessages((prev) => [...prev, botResponse]);
        setIsBotTyping(false);
    };

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <>
            <button
                className="fixed bottom-10 right-10 p-3 bg-primary-500 text-white rounded-full shadow-lg shadow-black transition-opacity z-50 duration-300"
                onClick={() => setIsOpen(true)}
            >
                <SvgIcon
                    path="/icons/svg/app/message.svg"
                    className="w-7 h-7 text-current"
                />
            </button>

            {isOpen && (
                <div className="max-w-sm max-h-[70dvh] h-full w-full fixed right-2 bottom-28 shadow-xl rounded-lg overflow-hidden flex flex-col bg-white !z-50">
                    <div className="flex gap-3 items-center p-3 bg-gray-50 border-b rounded-t-lg">
                        <p className="font-bold text-lg flex items-center gap-1 text-logo-500">
                            <Logo className="w-8 h-8" />
                            {import.meta.env.VITE_APP_NAME}
                        </p>
                        <button
                            className="ml-auto text-gray-600 hover:text-gray-800"
                            onClick={() => setIsOpen(false)}
                        >
                            <SvgIcon
                                path="/icons/svg/close.svg"
                                className="w-5 h-5"
                            />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex ${
                                    msg.sender === 'bot'
                                        ? 'justify-start'
                                        : 'justify-end'
                                }`}
                            >
                                <div
                                    className={`max-w-[75%] p-3 rounded-lg ${
                                        msg.sender === 'bot'
                                            ? 'bg-gray-100 text-gray-800'
                                            : 'bg-primary-500 text-white'
                                    }`}
                                >
                                    <p className="text-sm">{msg.text}</p>
                                    <span className="text-xs opacity-70 block mt-1">
                                        {formatTime(msg.timestamp)}
                                    </span>
                                </div>
                            </div>
                        ))}
                        {isBotTyping && (
                            <div className="flex justify-start">
                                <div className="bg-gray-100 p-3 rounded-lg">
                                    <div className="flex space-x-1">
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="p-3 bg-gray-50 border-t">
                        <TextField
                            name="message"
                            type="text"
                            value={userInput}
                            onChange={(field) => setUserInput(field.value)}
                            noError={true}
                            size="p-2 px-3"
                            className="w-full"
                            placeHolder={
                                step === 0
                                    ? 'How can I help you?'
                                    : step === 1
                                      ? 'Your name...'
                                      : step === 2
                                        ? 'Your email...'
                                        : step === 3
                                          ? 'Your phone...'
                                          : 'Type a message...'
                            }
                            endIcon={
                                <button onClick={handleSend}>
                                    <SvgIcon
                                        path="/icons/svg/app/send.svg"
                                        className="w-5 h-5 mr-3 -ml-1 cursor-pointer"
                                    />
                                </button>
                            }
                            onKeyPress={(e) =>
                                e.key === 'Enter' && handleSend()
                            }
                        />
                    </div>
                </div>
            )}
        </>
    );
};
