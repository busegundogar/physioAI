import { useState } from "react";
import { Link } from "react-router";
import { Search, Paperclip, Send, ExternalLink, Flag, Calendar, TrendingUp } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";

interface Message {
  id: string;
  sender: "clinician" | "patient";
  text: string;
  timestamp: string;
}

interface Conversation {
  patientId: string;
  patientName: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  flagged: boolean;
  messages: Message[];
}

const conversations: Conversation[] = [
  {
    patientId: "P_34567",
    patientName: "John Smith",
    lastMessage: "Thanks for adjusting my program...",
    timestamp: "2 hours ago",
    unread: 0,
    flagged: false,
    messages: [
      {
        id: "1",
        sender: "patient",
        text: "Thanks for adjusting my program. The new exercises feel much better!",
        timestamp: "2 hours ago",
      },
      {
        id: "2",
        sender: "clinician",
        text: "Great to hear! Keep focusing on form and let me know if you have any concerns.",
        timestamp: "1 hour ago",
      },
    ],
  },
  {
    patientId: "P_45829",
    patientName: "Sarah Johnson",
    lastMessage: "My knee is still hurting after squats",
    timestamp: "5 hours ago",
    unread: 2,
    flagged: true,
    messages: [
      {
        id: "1",
        sender: "patient",
        text: "My knee is still hurting after squats. Should I continue?",
        timestamp: "5 hours ago",
      },
      {
        id: "2",
        sender: "patient",
        text: "Pain level is around 6-7 during the exercise",
        timestamp: "5 hours ago",
      },
    ],
  },
  {
    patientId: "P_56789",
    patientName: "Michael Chen",
    lastMessage: "Completed week 3! Feeling stronger",
    timestamp: "Yesterday",
    unread: 0,
    flagged: false,
    messages: [
      {
        id: "1",
        sender: "patient",
        text: "Completed week 3! Feeling much stronger now.",
        timestamp: "Yesterday",
      },
      {
        id: "2",
        sender: "clinician",
        text: "Excellent progress Michael! Let's move to Phase 2 next week.",
        timestamp: "Yesterday",
      },
    ],
  },
  {
    patientId: "P_23456",
    patientName: "Emily Rodriguez",
    lastMessage: "Can we schedule a video call?",
    timestamp: "2 days ago",
    unread: 1,
    flagged: false,
    messages: [
      {
        id: "1",
        sender: "patient",
        text: "Can we schedule a video call to discuss my progress?",
        timestamp: "2 days ago",
      },
    ],
  },
];

export function Messages() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(
    conversations[0].patientId
  );
  const [filter, setFilter] = useState<"all" | "unread" | "flagged">("all");
  const [inputText, setInputText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredConversations = conversations.filter((conv) => {
    if (filter === "unread" && conv.unread === 0) return false;
    if (filter === "flagged" && !conv.flagged) return false;
    if (searchQuery && !conv.patientId.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  const activeConversation = conversations.find(
    (conv) => conv.patientId === selectedConversation
  );

  const handleSend = () => {
    if (!inputText.trim()) return;
    // Handle sending message
    console.log("Sending message:", inputText);
    setInputText("");
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      <div className="flex-1 flex overflow-hidden">
        {/* Left Column - Conversation List */}
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <h1 className="text-xl font-bold text-gray-900 mb-3">Messages</h1>
            
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by patient ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2 mt-3">
              <Button
                size="sm"
                variant={filter === "all" ? "default" : "outline"}
                onClick={() => setFilter("all")}
                className={filter === "all" ? "bg-[#0066CC]" : ""}
              >
                All
              </Button>
              <Button
                size="sm"
                variant={filter === "unread" ? "default" : "outline"}
                onClick={() => setFilter("unread")}
                className={filter === "unread" ? "bg-[#0066CC]" : ""}
              >
                Unread
              </Button>
              <Button
                size="sm"
                variant={filter === "flagged" ? "default" : "outline"}
                onClick={() => setFilter("flagged")}
                className={filter === "flagged" ? "bg-[#0066CC]" : ""}
              >
                Flagged
              </Button>
            </div>
          </div>

          {/* Conversation List */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conv) => (
              <button
                key={conv.patientId}
                onClick={() => setSelectedConversation(conv.patientId)}
                className={`w-full p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors text-left ${
                  selectedConversation === conv.patientId ? "bg-blue-50" : ""
                }`}
              >
                <div className="flex items-start justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-gray-900">{conv.patientId}</p>
                    {conv.flagged && (
                      <Flag className="w-3 h-3 text-[#FF3B30] fill-[#FF3B30]" />
                    )}
                  </div>
                  {conv.unread > 0 && (
                    <Badge className="bg-[#FF3B30] text-white text-xs h-5 min-w-5 flex items-center justify-center">
                      {conv.unread}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-600 truncate mb-1">{conv.lastMessage}</p>
                <p className="text-xs text-gray-500">{conv.timestamp}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Right Column - Active Conversation */}
        <div className="flex-1 flex flex-col">
          {activeConversation ? (
            <>
              {/* Chat Header */}
              <div className="bg-white border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-semibold text-gray-900">
                      {activeConversation.patientId}
                    </h2>
                    <p className="text-sm text-gray-600">{activeConversation.patientName}</p>
                  </div>
                  <Link to={`/clinician/patient/${activeConversation.patientId.replace("P_", "")}`}>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Patient Details
                    </Button>
                  </Link>
                </div>

                {/* Quick Actions */}
                <div className="flex gap-2 mt-3">
                  <Button variant="outline" size="sm">
                    <Calendar className="w-4 h-4 mr-2" />
                    Adjust Program
                  </Button>
                  <Button variant="outline" size="sm">
                    <Flag className="w-4 h-4 mr-2" />
                    Flag Patient
                  </Button>
                  <Button variant="outline" size="sm">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View Exercise History
                  </Button>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 bg-gray-50 space-y-4">
                {activeConversation.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender === "clinician" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[70%] ${
                        message.sender === "clinician" ? "order-2" : "order-1"
                      }`}
                    >
                      <div
                        className={`rounded-2xl px-4 py-2 ${
                          message.sender === "clinician"
                            ? "bg-[#0066CC] text-white rounded-br-sm"
                            : "bg-white text-gray-900 rounded-bl-sm shadow-sm"
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                      </div>
                      <p
                        className={`text-xs text-gray-500 mt-1 ${
                          message.sender === "clinician" ? "text-right" : "text-left"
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
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSend();
                        }
                      }}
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
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-50">
              <p className="text-gray-500">Select a patient to view messages</p>
            </div>
          )}
        </div>
      </div>

      {/* Annotation */}
      <div className="bg-blue-50 border-t border-blue-200 p-3">
        <div className="max-w-7xl mx-auto text-xs">
          <p className="font-semibold text-[#0066CC] mb-1">FR12: Clinician Messages Hub</p>
          <p className="text-gray-700">
            Two-column interface: left shows conversation list with search/filters (All/Unread/Flagged), 
            right shows active chat with patient details, quick action buttons, and message input.
          </p>
        </div>
      </div>
    </div>
  );
}
