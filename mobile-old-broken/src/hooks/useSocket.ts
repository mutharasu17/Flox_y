import { useEffect, useRef } from 'react';
import io, { Socket } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000'; // Update with local IP

export const useSocket = () => {
    const socketRef = useRef<Socket | null>(null);

    useEffect(() => {
        socketRef.current = io(SOCKET_URL);

        return () => {
            if (socketRef.current) socketRef.current.disconnect();
        };
    }, []);

    const joinConversation = (id: string) => {
        socketRef.current?.emit('join_conversation', id);
    };

    const sendMessage = (data: any) => {
        socketRef.current?.emit('send_message', data);
    };

    return {
        socket: socketRef.current,
        joinConversation,
        sendMessage
    };
};
