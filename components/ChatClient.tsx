"use client";

import { useState, useEffect } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Menu,
	Video,
	X,
	Plus,
	Paperclip,
	SendHorizontal,
	ChevronDown,
	ArrowDown,
	MoreHorizontal,
	Loader2,
} from "lucide-react";
import { useChatSocket } from "@/hooks/use-chat-socket";
import { MessageList } from "./MessageList";

export function ChatClient() {
	const { isConnected, messages, typingUsers, sendMessage, emitTyping } = useChatSocket("general");
	const [inputText, setInputText] = useState("");

	// Handling typing indicator with basic debounce
	useEffect(() => {
		if (inputText.length > 0) {
			emitTyping(true);
			const timeout = setTimeout(() => {
				emitTyping(false);
			}, 2000);
			return () => clearTimeout(timeout);
		} else {
			emitTyping(false);
		}
	}, [inputText, emitTyping]);

	const handleSend = () => {
		if (!inputText.trim()) return;
		sendMessage(inputText);
		setInputText("");
	};

	const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Enter" && !e.shiftKey) {
			e.preventDefault();
			handleSend();
		}
	};

	return (
		<div className="relative flex flex-col w-full max-w-[800px] h-[85vh] min-h-[600px] rounded-3xl border border-black/5 bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] overflow-hidden">
			{/* Top Header */}
			<header className="flex items-center justify-between px-6 py-4 border-b border-black/5 bg-white z-10 relative">
				<div className="flex items-center gap-4">
					<Button variant="ghost" size="icon" className="text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600">
						<Menu className="w-5 h-5" />
					</Button>
					<div className="flex items-center justify-center w-8 h-8 rounded-full bg-zinc-900 text-white shadow-sm">
						<div className="w-4 h-4 rounded-full border-[3px] border-dotted border-white/60" />
					</div>
					<div className="flex flex-col">
						<h1 className="font-semibold text-zinc-900 tracking-tight text-[17px] leading-tight">Influencer Squad</h1>
						{!isConnected && (
							<span className="text-[11px] font-medium text-amber-500 flex items-center gap-1">
								<Loader2 className="w-3 h-3 animate-spin" /> Reconnecting...
							</span>
						)}
					</div>
				</div>

				<div className="flex items-center gap-4">
					<div className="flex items-center -space-x-1.5 bg-zinc-50 py-1 pl-1 pr-2 rounded-full border border-black/5">
						<Avatar className="w-7 h-7 border-2 border-white" src="https://i.pravatar.cc/150?u=a042581f4e" />
						<Avatar className="w-7 h-7 border-2 border-white" src="https://i.pravatar.cc/150?u=a042581f4u" />
						<Avatar className="w-7 h-7 border-2 border-white" src="https://i.pravatar.cc/150?u=a048581f4c" />
						<span className="text-xs font-medium text-zinc-600 pl-2 pr-1">+14</span>
					</div>

					<div className="flex items-center rounded-lg border border-black/5 bg-white shadow-sm p-0.5">
						<Button variant="ghost" className="h-8 w-11 rounded-md p-0 flex items-center justify-center hover:bg-zinc-50">
							<Video className="w-4 h-4 text-zinc-600" />
						</Button>
						<div className="w-px h-4 bg-zinc-200 mx-px" />
						<Button variant="ghost" className="h-8 w-6 rounded-md p-0 flex items-center justify-center hover:bg-zinc-50">
							<ChevronDown className="w-3 h-3 text-zinc-500" />
						</Button>
					</div>

					<Button variant="ghost" size="icon" className="text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 ml-1">
						<X className="w-5 h-5" />
					</Button>
				</div>
			</header>

			{/* Chat Area Container */}
			<div className="relative flex-1 bg-white overflow-hidden flex flex-col">
				{/* Floating 'New Messages' Pill */}
				<div className="absolute top-4 left-1/2 -translate-x-1/2 z-20">
					<div className="flex items-center gap-2 bg-white rounded-full border border-black/5 shadow-[0_8px_16px_-6px_rgba(0,0,0,0.08)] px-4 py-2 text-sm font-medium text-zinc-800">
						<ArrowDown className="w-3.5 h-3.5 text-zinc-500" />
						<span>3 new messages</span>
						<button className="text-zinc-400 hover:text-zinc-600 ml-1">
							<X className="w-3.5 h-3.5" />
						</button>
					</div>
				</div>

				{/* Scrollable Messages List - Memoized */}
				<MessageList messages={messages} typingUsers={typingUsers} />

				{/* Bottom Input Area */}
				<div className="px-6 py-5 bg-white border-t border-transparent z-10 w-full mb-2">
					<div className="flex items-center p-2 rounded-2xl bg-[#f4f4f5] border border-transparent focus-within:border-blue-500/30 focus-within:ring-2 focus-within:ring-blue-500/10 transition-all">
						<div className="flex-1 flex flex-col w-full relative">
							<div className="w-full relative py-2 px-3">
								<Input
									value={inputText}
									onChange={(e) => setInputText(e.target.value)}
									onKeyDown={handleKeyDown}
									placeholder="Type a new message"
									className="border-0 shadow-none focus-visible:ring-0 px-0 h-auto text-[15px] bg-transparent pb-6"
								/>
							</div>

							<div className="flex items-center justify-between px-2 pb-1.5 w-full">
								<div className="flex items-center gap-1">
									<Button variant="ghost" size="icon" className="w-8 h-8 text-zinc-500 hover:text-zinc-800 hover:bg-zinc-200/50 rounded-full">
										<Plus className="w-5 h-5" />
									</Button>
									<Button variant="ghost" size="icon" className="w-8 h-8 text-zinc-500 hover:text-zinc-800 hover:bg-zinc-200/50 rounded-full">
										<MoreHorizontal className="w-5 h-5" />
									</Button>
									<Button variant="ghost" size="icon" className="w-8 h-8 text-zinc-500 hover:text-zinc-800 hover:bg-zinc-200/50 rounded-full">
										<Paperclip className="w-4 h-4" />
									</Button>
								</div>

								<div
									onClick={handleSend}
									className="flex items-center h-8 bg-zinc-900 rounded-full overflow-hidden text-white pl-1 border border-zinc-800 hover:bg-zinc-800 transition-colors cursor-pointer mr-1"
								>
									<div className="flex items-center justify-center pl-3 pr-2 h-full">
										<SendHorizontal className="w-4 h-4" />
									</div>
									<div className="w-px h-full bg-zinc-700 mx-px" />
									<div className="flex items-center justify-center pl-2 pr-2.5 h-full hover:bg-zinc-700">
										<ChevronDown className="w-3.5 h-3.5" />
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
