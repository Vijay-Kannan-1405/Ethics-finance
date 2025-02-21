import { useState, useEffect, SetStateAction } from 'react';

//
import { IMessage } from 'services/repository/authentication';
import { decryptData, getFriendlyTimestamp } from 'services/repository/utils';

//
export const Message = ({
    alter,
    setViewFile,
    message,
}: {
    message: IMessage;
    alter: boolean;
    setViewFile: (value: SetStateAction<string>) => void;
}) => {
    const [decryptedMessage, setDecryptedMessage] = useState<IMessage>({
        ...message,
        message: '',
        files: [],
    });

    useEffect(() => {
        const decryptMessage = async () => {
            try {
                const decryptedData = await decryptData(
                    message.symmetricKey,
                    message.encryptedData,
                    message.iv
                );
                setDecryptedMessage({ ...message, ...decryptedData });
            } catch (error) {
                setDecryptedMessage({
                    ...message,
                    message: 'Error decrypting message',
                });
            }
        };

        decryptMessage();
    }, [message]);

    return (
        <div
            key={message.createdAt}
            className={`flex flex-col gap-1 p-3 rounded-lg w-fit max-w-[70%] ${
                alter
                    ? 'bg-blue-100 ml-auto self-end'
                    : 'bg-gray-200 self-start'
            }`}
        >
            {decryptedMessage.files?.map((f, i) => (
                <img
                    key={i}
                    src={f}
                    className="w-48 h-48 rounded-md cursor-pointer"
                    alt="Attached file"
                    onClick={() => setViewFile(f)}
                />
            ))}
            {decryptedMessage.message && (
                <p className="text-sm">{decryptedMessage.message}</p>
            )}
            <p className="text-xs text-gray-500">
                {getFriendlyTimestamp(decryptedMessage.createdAt)}
            </p>
        </div>
    );
};
