import { useContext, useState, useEffect, useRef, useMemo } from 'react';

//
import { UserContext } from 'src/providers/context';
import { TextField } from 'src/app/components/form/textField';
import SvgIcon from 'src/app/components/svg';
import { updateIsRead } from 'services/libraries/socket';
import { generateKey } from 'services/repository/utils';

// Interface for a notification
interface INotification {
    id: string;
    senderId: string;
    senderName: string;
    message: string;
    createdAt: string;
    isRead: boolean;
}

export const NotificationScreen = () => {
    const [filter, setFilter] = useState('');
    const loggedUser = useContext(UserContext);
    const notifications = {};
    // const { notifications } = useContext(SocketContext); // Assuming notifications are provided here
    const notificationEndRef = useRef<HTMLDivElement>(null);

    // Flatten and filter notifications
    const allNotifications = useMemo(() => {
        const flatNotifications = Object.values(
            notifications || {}
        ).flat() as INotification[];
        return flatNotifications.filter(
            (n) =>
                n.message.toLowerCase().includes(filter.toLowerCase()) ||
                n.senderName.toLowerCase().includes(filter.toLowerCase())
        );
    }, [notifications, filter]);

    // Calculate unread count
    const unreadCount = useMemo(
        () => allNotifications.filter((n) => !n.isRead).length,
        [allNotifications]
    );

    // Scroll to the bottom of notifications
    const scrollToBottom = () => {
        notificationEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            scrollToBottom();
        }, 500);
        return () => clearTimeout(timer);
    }, [allNotifications.length]);

    // Mark notification as read
    const markAsRead = (notificationId: string, senderId: string) => {
        updateIsRead({
            senderId,
            receiverId: loggedUser?.userId,
            notificationId, // Adjust based on your socket API
        });
    };

    return (
        <div className="flex w-full h-[90dvh] min-h-full relative flex-col">
            {/* Header with Filter and Unread Count */}
            <div className="flex gap-3 items-center p-3 bg-gray-50 border-b">
                <p className="font-bold text-lg">Notifications</p>
                {unreadCount > 0 && (
                    <span className="min-w-6 min-h-6 rounded-full bg-primary-300 flex items-center justify-center text-white text-sm font-bold">
                        {unreadCount}
                    </span>
                )}
                <div className="flex-1">
                    <TextField
                        name="filter"
                        type="text"
                        value={filter}
                        onChange={(field) => setFilter(field.value)}
                        noError={true}
                        size="p-2 px-3"
                        placeHolder="Search notifications..."
                        startIcon={
                            <SvgIcon
                                path="/icons/svg/app/search.svg"
                                className="w-5 h-5 ml-3 -mr-1"
                            />
                        }
                    />
                </div>
            </div>

            {/* Notification List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 w-full no-scrollbar bg-white">
                {allNotifications.length > 0 ? (
                    allNotifications.map((notification) => (
                        <div
                            key={generateKey()}
                            className={`flex flex-col gap-1 p-3 rounded-lg w-full max-w-[70%] bg-gray-200 ${
                                notification.isRead ? 'opacity-75' : ''
                            }`}
                        >
                            <div className="flex gap-2 items-center">
                                <p className="text-sm font-medium">
                                    {notification.senderName}
                                </p>
                                <p className="text-xs text-gray-500">
                                    {new Date(
                                        notification.createdAt
                                    ).toLocaleString()}
                                </p>
                            </div>
                            <p className="text-sm">{notification.message}</p>
                            {!notification.isRead && (
                                <button
                                    className="self-end text-xs text-blue-600 hover:underline"
                                    onClick={() =>
                                        markAsRead(
                                            notification.id,
                                            notification.senderId
                                        )
                                    }
                                >
                                    Mark as Read
                                </button>
                            )}
                        </div>
                    ))
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center">
                        <p className="text-2xl text-gray-600 font-semibold">
                            No Notifications
                        </p>
                        <p className="text-gray-500 text-lg">
                            You’re all caught up!
                        </p>
                    </div>
                )}
                <div ref={notificationEndRef} className="min-h-48 w-full" />
            </div>
        </div>
    );
};
