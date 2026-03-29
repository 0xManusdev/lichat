"use client";

import { memo, useEffect, useRef } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Heart,
  FileText,
  MoreHorizontal,
  CheckCheck,
} from "lucide-react";
import { Message } from "@/hooks/use-chat-socket";

interface MessageListProps {
  messages: Message[];
  typingUsers: Set<string>;
}

const MessageList = memo(function MessageList({ messages, typingUsers }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typingUsers]);

  return (
    <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
      <div className="flex justify-center mb-[-12px]">
        <div className="bg-blue-100 text-blue-800 text-xs font-medium px-4 py-2 rounded-t-xl opacity-0">Hey everyone...</div>
        <div className="absolute top-0 right-10 bg-blue-100 text-blue-900 px-5 py-2.5 rounded-2xl rounded-tr-none text-[15px] max-w-[80%] shadow-sm">
          <p>Hey everyone, just a quick reminder about the major...</p>
        </div>
      </div>

      {/* Hardcoded Old Messages */}
      <div className="flex gap-3 max-w-[80%]">
        <Avatar src="https://i.pravatar.cc/150?u=robert" fallback="R" className="w-8 h-8 mt-1" />
        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline gap-2 ml-1">
            <span className="text-xs font-semibold text-zinc-800 tracking-tight">Robert Fox</span>
            <span className="text-[11px] text-zinc-400">9:28 AM</span>
          </div>

          <div className="bg-zinc-100 px-5 py-2.5 rounded-2xl rounded-tl-sm text-[15px] text-zinc-900 w-fit">
            <p>I will let Krystal know</p>
          </div>

          <div className="bg-zinc-100 px-5 py-3.5 rounded-2xl text-[15px] text-zinc-900 flex flex-col gap-3">
            <p>Here is the latest spec doc we reviewed with the engineers this morning: <span className="font-semibold underline decoration-zinc-300 underline-offset-2">New Feature Spec.docx</span></p>

            <div className="flex items-center justify-between bg-white border border-black/5 rounded-xl p-3 shadow-sm w-[280px]">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50 text-blue-600">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold tracking-tight text-zinc-900">New feature Spec</span>
                  <span className="text-xs text-zinc-400 font-medium">Personal &gt; Menu</span>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="w-8 h-8 text-zinc-400">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="bg-zinc-100 px-5 py-2.5 rounded-2xl rounded-bl-sm text-[15px] text-zinc-900 w-fit">
            <p>We haven't had a break in awhile</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1.5 self-end items-end max-w-[80%]">
        <div className="flex items-center gap-1.5 mr-1 mb-0.5">
          <CheckCheck className="w-3.5 h-3.5 text-blue-500" />
          <span className="text-[11px] text-zinc-400">9:30 AM</span>
        </div>

        <div className="bg-[#e4ebfc] text-[#1e3264] px-5 py-2.5 rounded-2xl rounded-tr-sm text-[15px] font-medium w-fit">
          <p>Yeah, we haven't gotten lunch together in awhile either!</p>
        </div>

        <div className="bg-[#e4ebfc] text-[#1e3264] px-5 py-2.5 rounded-2xl rounded-br-sm text-[15px] font-medium w-fit">
          <p>We should go back to ramen place. I've been craving it the last few days</p>
        </div>
      </div>

      <div className="flex gap-3 max-w-[80%]">
        <Avatar src="https://i.pravatar.cc/150?u=rakob" fallback="R" className="w-8 h-8 mt-1" />
        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline gap-2 ml-1">
            <span className="text-xs font-semibold text-zinc-800 tracking-tight">Rakob Yasir</span>
            <span className="text-[11px] text-zinc-400">9:35 AM</span>
          </div>

          <div className="bg-zinc-100 px-5 py-2.5 rounded-2xl rounded-tl-sm text-[15px] text-zinc-900 w-fit">
            <p>Yes that would be wonderful</p>
          </div>

          <div className="relative bg-zinc-100 px-5 py-2.5 rounded-2xl rounded-bl-sm text-[15px] text-zinc-900 w-fit">
            <p>I'll make a reservation for next week. Sound good?</p>
            <div className="absolute -bottom-3 left-3 flex items-center gap-1 bg-white border border-black/5 rounded-full px-2 py-0.5 shadow-sm z-10">
              <Heart className="w-3 h-3 fill-red-500 text-red-500" />
              <span className="text-[11px] font-medium text-zinc-700">1</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 py-4 w-full group">
        <span className="text-xs font-semibold text-blue-600">New</span>
        <div className="flex-1 h-px bg-blue-200" />
      </div>

      <div className="flex flex-col gap-1.5 self-end items-end max-w-[80%] pb-4">
        <div className="flex items-center gap-1.5 mr-1 mb-0.5">
          <CheckCheck className="w-3.5 h-3.5 text-blue-500" />
          <span className="text-[11px] text-zinc-400">9:37 AM</span>
        </div>
        <div className="bg-[#e4ebfc] text-[#1e3264] px-5 py-2.5 rounded-2xl rounded-tr-sm text-[15px] font-medium w-fit">
          <p>I would love that!</p>
        </div>
      </div>

      {/* Dynamic Session Messages */}
      {messages.map((msg) => {
        const time = new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        if (msg.isMine) {
          return (
            <div key={msg.id} className="flex flex-col gap-1.5 self-end items-end max-w-[80%] pb-2">
              <div className="flex items-center gap-1.5 mr-1 mb-0.5">
                <CheckCheck className="w-3.5 h-3.5 text-blue-500" />
                <span className="text-[11px] text-zinc-400">{time}</span>
              </div>
              <div className="bg-[#e4ebfc] text-[#1e3264] px-5 py-2.5 rounded-2xl rounded-tr-sm text-[15px] font-medium w-fit">
                <p>{msg.text}</p>
              </div>
            </div>
          );
        }

        return (
          <div key={msg.id} className="flex gap-3 max-w-[80%] pb-2">
            <Avatar fallback={msg.sender[0]} className="w-8 h-8 mt-1" />
            <div className="flex flex-col gap-1.5">
              <div className="flex items-baseline gap-2 ml-1">
                <span className="text-xs font-semibold text-zinc-800 tracking-tight">{msg.sender}</span>
                <span className="text-[11px] text-zinc-400">{time}</span>
              </div>
              <div className="bg-zinc-100 px-5 py-2.5 rounded-2xl rounded-tl-sm text-[15px] text-zinc-900 w-fit">
                <p>{msg.text}</p>
              </div>
            </div>
          </div>
        );
      })}

      {/* Typing Indicators */}
      {Array.from(typingUsers).length > 0 && (
        <div className="flex gap-3 max-w-[80%] items-end mt-2">
          <Avatar fallback="T" className="w-6 h-6" />
          <div className="bg-zinc-100 px-4 py-2 rounded-2xl text-[13px] text-zinc-500 italic">
            Someone is typing...
          </div>
        </div>
      )}

      {/* Scroll anchor */}
      <div ref={bottomRef} className="h-1 w-full" />
    </div>
  );
});

export { MessageList };
