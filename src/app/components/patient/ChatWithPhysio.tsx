import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Paperclip, Send } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

interface Message {
  id: string;
  sender: "patient" | "physio";
  text: string;
  timestamp: string;
}

const initialMessages: Message[] = [
  {
    id: "1",
    sender: "physio",
    text: "Hi John! How are you feeling after today's session?",
    timestamp: "9:15 AM",
  },
  {
    id: "2",
    sender: "patient",
    text: "Hey Dr. Thompson! My knee felt a bit tight during the squats.",
    timestamp: "9:23 AM",
  },
  {
    id: "3",
    sender: "physio",
    text: "That's normal at this stage. Try reducing the depth slightly and focus on controlled movement. Let me know if the tightness persists.",
    timestamp: "9:27 AM",
  },
  {
    id: "4",
    sender: "patient",
    text: "Will do, thanks! Should I continue with the same number of reps?",
    timestamp: "9:30 AM",
  },
  {
    id: "5",
    sender: "physio",
    text: "Yes, keep the same reps but prioritize form over depth. I'll check in with you tomorrow.",
    timestamp: "9:32 AM",
  },
];

export function ChatWithPhysio() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputText, setInputText] = useState("");

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: "patient",
      text: inputText,
      timestamp: new Date().toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }),
    };

    setMessages([...messages, newMessage]);
    setInputText("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-[#0066CC] text-white p-4 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-1">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex-1">
          <h1 className="font-semibold">Chat with Dr. Ryan Thompson</h1>
          <p className="text-xs opacity-90">Usually responds within 24 hours</p>
        </div>
      </div>

      {/* Response Time Notice */}
      <div className="bg-blue-50 border-b border-blue-100 px-4 py-2">
        <p className="text-xs text-gray-700 text-center">
          Your physiotherapist typically responds within 24 hours
        </p>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.sender === "patient" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[75%] ${
                message.sender === "patient" ? "order-2" : "order-1"
              }`}
            >
              <div
                className={`rounded-2xl px-4 py-2 ${
                  message.sender === "patient"
                    ? "bg-[#0066CC] text-white rounded-br-sm"
                    : "bg-white text-gray-900 rounded-bl-sm shadow-sm"
                }`}
              >
                <p className="text-sm">{message.text}</p>
              </div>
              <p
                className={`text-xs text-gray-500 mt-1 ${
                  message.sender === "patient" ? "text-right" : "text-left"
                }`}
              >
                {message.timestamp}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex items-end gap-2">
          <button className="p-2 text-gray-500 hover:text-gray-700">
            <Paperclip className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="w-full"
            />
          </div>
          <Button
            onClick={handleSend}
            size="icon"
            className="bg-[#0066CC] hover:bg-[#0052A3]"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Annotation */}
      <div className="bg-blue-50 border-t border-blue-200 p-3">
        <div className="max-w-md mx-auto text-xs">
          <p className="font-semibold text-[#0066CC] mb-1">FR9: Patient-Physio Chat</p>
          <p className="text-gray-700">
            Real-time messaging interface with patient messages (right, blue) and physio messages 
            (left, gray). Includes attachment option and send functionality.
          </p>
        </div>
      </div>
    </div>
  );
}
