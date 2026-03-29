import { useEffect, useState, useCallback, useRef } from "react";
import { socket } from "@/lib/socket";
import { toast } from "sonner";

export interface Message {
  id: string;
  text: string;
  sender: string;
  timestamp: number;
  isMine: boolean;
}

export function useChatSocket(roomId: string = "general") {
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingUsers, setTypingUsers] = useState<Set<string>>(new Set());

  useEffect(() => {
    function onConnect() {
      setIsConnected(true);
      socket.emit("join_room", roomId);
    }

    function onDisconnect(reason: string) {
      setIsConnected(false);
      if (reason === "io server disconnect") {
        // the disconnection was initiated by the server, you need to reconnect manually
        socket.connect();
      }
    }

    function onConnectError(error: Error) {
      setIsConnected(false);
      toast.error(`Connection Error: ${error.message}`);
    }

    // Connect manually
    socket.connect();

    // Listeners
    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("connect_error", onConnectError);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("connect_error", onConnectError);
      socket.disconnect();
    };
  }, [roomId]);

  useEffect(() => {
    function onReceiveMessage(message: Message) {
      setMessages((prev) => {
        // Prevent duplicate messages if we echoed our own
        if (prev.some((m) => m.id === message.id)) return prev;
        return [...prev, message];
      });
    }

    function onTypingStatus({ user, isTyping }: { user: string; isTyping: boolean }) {
      if (user === "Me") return; // Ignore own typing status
      
      setTypingUsers((prev) => {
        const next = new Set(prev);
        if (isTyping) {
          next.add(user);
        } else {
          next.delete(user);
        }
        return next;
      });
    }

    socket.on("receive_message", onReceiveMessage);
    socket.on("typing_status", onTypingStatus);

    return () => {
      socket.off("receive_message", onReceiveMessage);
      socket.off("typing_status", onTypingStatus);
    };
  }, []);

  const sendMessage = useCallback(
    (text: string) => {
      if (!text.trim()) return;

      const tempMessage: Message = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        text,
        sender: "Me",
        timestamp: Date.now(),
        isMine: true,
      };

      setMessages((prev) => [...prev, tempMessage]);
      socket.emit("send_message", { room: roomId, message: tempMessage });
    },
    [roomId]
  );

  const emitTyping = useCallback(
    (isTyping: boolean) => {
      socket.emit("typing_status", { room: roomId, isTyping, user: "Me" });
    },
    [roomId]
  );

  return {
    isConnected,
    messages,
    typingUsers,
    sendMessage,
    emitTyping,
  };
}
