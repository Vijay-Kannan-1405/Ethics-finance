import { useContext, useState, useMemo } from 'react';

//
import { SocketContext, UserContext } from 'src/providers/context';
import { TextField } from 'src/app/components/form/textField';
import SvgIcon from 'src/app/components/svg';
import { updateIsRead } from 'services/libraries/socket';
import { generateKey, getFriendlyTimestamp } from 'services/repository/utils';

export default () => {
    const [filter, setFilter] = useState('');
    const loggedUser = useContext(UserContext);
    // const notifications = {};
    const { notifications } = useContext(SocketContext); // Assuming notifications are provided here

    const allNotifications = useMemo(() => {
        return notifications.filter((n) =>
            n.message.toLowerCase().includes(filter.toLowerCase())
        );
    }, [notifications, filter]);

    // const unreadCount = useMemo(
    //     () => allNotifications.length,
    //     [allNotifications]
    // );

    // const markAsRead = (notificationId: string, senderId: string) => {
    //     updateIsRead({
    //         senderId,
    //         receiverId: loggedUser?.userId,
    //         notificationId, // Adjust based on your socket API
    //     });
    // };

    return (
        <div className="flex w-full h-[90dvh] min-h-full relative flex-col">
            {/* Header with Filter and Unread Count */}
            <div className="flex gap-3 items-center p-3 bg-gray-50 border-b">
                <p className="font-bold text-lg">Notifications</p>
                {/* {unreadCount > 0 && (
                    <span className="min-w-6 min-h-6 rounded-full bg-primary-300 flex items-center justify-center text-white text-sm font-bold">
                        {unreadCount}
                    </span>
                )} */}
                <TextField
                    name="filter"
                    type="text"
                    value={filter}
                    onChange={(field) => setFilter(field.value)}
                    noError={true}
                    size="p-2 px-3"
                    className="self-end ml-auto max-w-56"
                    placeHolder="Search notifications..."
                    startIcon={
                        <SvgIcon
                            path="/icons/svg/app/search.svg"
                            className="w-5 h-5 ml-3 -mr-1"
                        />
                    }
                />
            </div>

            {/* Notification List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 w-full no-scrollbar bg-white">
                {allNotifications.length > 0 ? (
                    allNotifications.map((notification) => (
                        <div
                            key={generateKey()}
                            className={`flex flex-col gap-1 p-3 rounded-lg w-full bg-gray-100 border ${
                                notification.isRead ? 'opacity-75' : ''
                            }`}
                        >
                            <div className="flex gap-2 items-center">
                                <p className="text-sm font-medium flex-1">
                                    {notification.senderName}
                                </p>
                                <p className="text-xs text-gray-500">
                                    {getFriendlyTimestamp(
                                        notification.createdAt
                                    )}
                                </p>
                            </div>
                            <p className="text-sm">{notification.message}</p>
                            {/* {!notification.isRead && (
                                <button
                                    className="self-end text-xs text-blue-600 hover:underline"
                                    onClick={() =>
                                        markAsRead(
                                            notification.notificationId,
                                            notification.senderId
                                        )
                                    }
                                >
                                    Mark as Read
                                </button>
                            )} */}
                        </div>
                    ))
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center">
                        <p className="text-2xl text-gray-600 font-semibold">
                            No Notifications
                        </p>
                        <p className="text-gray-500 text-lg">
                            You're all caught up!
                        </p>
                    </div>
                )}
                <div className="min-h-48 w-full" />
            </div>
        </div>
    );
};
