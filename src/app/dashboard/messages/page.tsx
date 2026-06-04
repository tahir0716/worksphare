"use client";

import { useState, useRef, useEffect } from "react";
import { 
  Search, 
  Send, 
  Paperclip, 
  Image as ImageIcon, 
  MoreVertical, 
  Phone, 
  Video,
  Check,
  CheckCheck,
  Zap,
  ShieldCheck,
  DollarSign,
  X,
  FileIcon,
  Download
} from "lucide-react";
import OfferModal from "@/components/dashboard/OfferModal";
import CallModal from "@/components/dashboard/CallModal";
import { io as ClientIO } from "socket.io-client";

type Message = {
  id: string;
  sender: "me" | "them" | "system";
  text: string;
  time: string;
  status: "sent" | "delivered" | "read";
  type?: "text" | "offer" | "file";
  fileData?: {
    name: string;
    size: string;
    type: string;
  };
  offerData?: {
    price: string;
    terms: string;
    isAccepted?: boolean;
    isRejected?: boolean;
  };
};

type Conversation = {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
};

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([
    { id: "1", name: "Sarah Miller", avatar: "SM", lastMessage: "The project looks great! Let's discuss...", time: "10:30 AM", unread: 2, online: true },
    { id: "2", name: "David Chen", avatar: "DC", lastMessage: "Can you send over the final invoice?", time: "Yesterday", unread: 0, online: false },
    { id: "3", name: "Alex Thompson", avatar: "AT", lastMessage: "Thanks for the update.", time: "Monday", unread: 0, online: true },
  ]);

  const [activeConvId, setActiveConvId] = useState("1");
  const activeConv = conversations.find(c => c.id === activeConvId) || conversations[0];

  const [allMessages, setAllMessages] = useState<Record<string, Message[]>>({
    "1": [
      { id: "1", sender: "them", text: "Hi John, I saw your proposal for the UX design project.", time: "10:15 AM", status: "read" },
      { id: "2", sender: "me", text: "Hi Sarah! Thanks for reaching out. I'm excited about the possibility of working together.", time: "10:20 AM", status: "read" },
      { id: "3", sender: "them", text: "Your portfolio is impressive. Do you have experience with FinTech apps specifically?", time: "10:25 AM", status: "read" },
      { id: "5", sender: "them", text: "The project looks great! Let's discuss the timeline in a quick call tomorrow?", time: "10:30 AM", status: "read" },
    ],
    "2": [
      { id: "1", sender: "them", text: "Hello! Is the final invoice ready for the branding project?", time: "Yesterday", status: "read" },
      { id: "2", sender: "me", text: "Almost! I'm just double-checking the hours logged for the last phase.", time: "Yesterday", status: "read" },
    ],
    "3": [
      { id: "1", sender: "them", text: "Thanks for the update on the research documentation.", time: "Monday", status: "read" },
      { id: "2", sender: "me", text: "You're welcome! Let me know if you need any adjustments to the methodology section.", time: "Monday", status: "read" },
    ]
  });

  const activeMessages = allMessages[activeConvId] || [];

  const selectConversation = (id: string) => {
    setActiveConvId(id);
    setConversations(conversations.map(c => 
      c.id === id ? { ...c, unread: 0 } : c
    ));
  };

  const [searchQuery, setSearchQuery] = useState("");
  const handleSearch = () => {
    if (searchQuery.trim()) alert("Searching messages for: " + searchQuery);
  };

  const [socket, setSocket] = useState<any>(null);

  useEffect(() => {
    let socketInstance: any;

    const initSocket = async () => {
      await fetch('/api/socket');
      
      socketInstance = ClientIO({
        path: '/api/socket',
      });

      socketInstance.on('connect', () => {
        console.log('Connected to WebSocket server');
        socketInstance.emit('join-conversation', activeConvId);
      });

      socketInstance.on('receive-message', (msg: Message & { conversationId: string }) => {
        setAllMessages(prev => {
          const conversationMessages = prev[msg.conversationId] || [];
          if (conversationMessages.some(m => m.id === msg.id)) return prev;
          
          return {
            ...prev,
            [msg.conversationId]: [...conversationMessages, msg]
          };
        });
      });

      setSocket(socketInstance);
    };

    initSocket();

    return () => {
      if (socketInstance) {
        socketInstance.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    if (socket) {
      socket.emit('join-conversation', activeConvId);
    }
  }, [activeConvId, socket]);

  const [newMessage, setNewMessage] = useState("");
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [activeCallType, setActiveCallType] = useState<"audio" | "video" | null>(null);
  const [blockedConversations, setBlockedConversations] = useState<string[]>([]);
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);

  const isBlocked = blockedConversations.includes(activeConvId);

  const confirmBlockUser = () => {
    setBlockedConversations(prev => [...prev, activeConvId]);
    setIsBlockModalOpen(false);
    
    if (socket) {
      const systemMsg: Message & { conversationId: string } = {
        id: Math.random().toString(36).substr(2, 9),
        sender: "system",
        text: "You have been blocked by this user. You are unable to send messages.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: "sent",
        type: "text",
        conversationId: activeConvId
      };
      socket.emit('send-message', systemMsg);
    }
  };

  const handleBlockUser = () => {
    if (isBlocked) {
      setBlockedConversations(prev => prev.filter(id => id !== activeConvId));
    } else {
      setIsBlockModalOpen(true);
    }
  };

  const handleSendMessage = (textOverride?: string, type: "text" | "offer" | "file" = "text", offerData?: any, fileData?: any) => {
    if (isBlocked) return;
    const text = textOverride || newMessage;
    if (!text.trim() && type === "text") return;
    
    const newMsg: Message & { conversationId: string } = {
      id: Math.random().toString(36).substr(2, 9),
      sender: "me",
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: "sent",
      type,
      offerData,
      fileData,
      conversationId: activeConvId
    };

    setAllMessages(prev => ({
      ...prev,
      [activeConvId]: [...(prev[activeConvId] || []), newMsg]
    }));

    if (socket) {
      const simulatedMsgForOthers = { ...newMsg, sender: "them" };
      socket.emit('send-message', simulatedMsgForOthers);
    }

    setNewMessage("");
    if (type === "offer") setIsOfferModalOpen(false);
  };

  const finalizeOffer = (price: string, terms: string) => {
    handleSendMessage(`FORMAL OFFER: $${price}`, "offer", { price, terms });
  };

  const handleAcceptOffer = (msgId: string) => {
    setAllMessages({
      ...allMessages,
      [activeConvId]: activeMessages.map(m => {
        if (m.id === msgId && m.offerData) {
          console.log("WORKSphere ADMIN NOTIFIED: Contract Accepted. Escrow Locked.");
          return { ...m, offerData: { ...m.offerData, isAccepted: true } };
        }
        return m;
      })
    });
  };

  const handleRejectOffer = (msgId: string) => {
    setAllMessages({
      ...allMessages,
      [activeConvId]: activeMessages.map(m => {
        if (m.id === msgId && m.offerData) {
          return { ...m, offerData: { ...m.offerData, isRejected: true } };
        }
        return m;
      })
    });
  };

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    handleSendMessage(`Sent a file: ${file.name}`, "file", undefined, {
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + " MB",
      type: file.type || "application/zip"
    });
    
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeMessages, activeConvId]);

  return (
    <div style={{ 
      display: "grid", 
      gridTemplateColumns: "350px 1fr", 
      height: "calc(100vh - 128px)", 
      backgroundColor: "var(--surface)", 
      border: "1px solid var(--border)",
      borderRadius: "var(--radius)",
      overflow: "hidden"
    }}>
      {/* Sidebar - Conversations List */}
      <div style={{ borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column", height: "100%" }}>
        <div style={{ padding: "var(--space-3)", borderBottom: "1px solid var(--border)" }}>
          <h3 style={{ marginBottom: "var(--space-2)" }}>Messages</h3>
          <div style={{ position: "relative" }}>
            <Search size={16} style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: "var(--text-secondary)", cursor: "pointer", zIndex: 2 }} onClick={handleSearch} />
            <input 
              type="text" 
              placeholder="Search messages..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              style={{ paddingLeft: "34px", backgroundColor: "var(--background)", height: "38px" }}
            />
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", minHeight: 0 }}>
          {conversations.map((c) => (
            <div 
              key={c.id} 
              onClick={() => selectConversation(c.id)}
              style={{ 
                padding: "var(--space-3)", 
                display: "flex", 
                gap: "var(--space-2)", 
                cursor: "pointer", 
                backgroundColor: c.id === activeConvId ? "rgba(13, 76, 122, 0.08)" : "transparent",
                borderBottom: "1px solid rgba(0,0,0,0.02)",
                transition: "background 0.2s"
              }}
              onMouseEnter={(e) => { if (c.id !== activeConvId) e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.02)"; }}
              onMouseLeave={(e) => { if (c.id !== activeConvId) e.currentTarget.style.backgroundColor = "transparent"; }}
            >
              <div style={{ position: "relative" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: c.id === activeConvId ? "var(--primary)" : "#64748b", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, transition: "background 0.3s" }}>
                  {c.avatar}
                </div>
                {c.online && (
                  <div style={{ position: "absolute", bottom: "2px", right: "2px", width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "var(--accent)", border: "2px solid white" }}></div>
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                  <span style={{ fontWeight: 600, fontSize: "14px", color: c.id === activeConvId ? "var(--primary)" : "var(--text-primary)" }}>{c.name}</span>
                  <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{c.time}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <p style={{ 
                    fontSize: "13px", 
                    color: c.unread > 0 ? "var(--text-primary)" : "var(--text-secondary)", 
                    fontWeight: c.unread > 0 ? 600 : 400,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis"
                  }}>
                    {c.lastMessage}
                  </p>
                  {c.unread > 0 && (
                    <span style={{ backgroundColor: "var(--primary)", color: "white", fontSize: "10px", padding: "2px 6px", borderRadius: "10px", fontWeight: 700 }}>
                      {c.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Window */}
      <div style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 0 }}>
        {/* Chat Header */}
        <div style={{ padding: "var(--space-3)", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
            <div style={{ width: "40px", height: "40px", borderRadius: "50%", backgroundColor: "var(--primary)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600 }}>
              {activeConv.avatar}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: "15px" }}>{activeConv.name}</div>
              <div style={{ fontSize: "12px", color: activeConv.online ? "var(--accent)" : "var(--text-secondary)" }}>
                {activeConv.online ? "Online" : "Away"}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "var(--space-3)", color: "var(--text-secondary)" }}>
            <Phone size={20} style={{ cursor: "pointer" }} onClick={() => setActiveCallType("audio")} />
            <Video size={20} style={{ cursor: "pointer" }} onClick={() => setActiveCallType("video")} />
            <span title={isBlocked ? "Unblock User" : "Block User"} style={{ display: 'flex' }}>
              <MoreVertical 
                size={20} 
                style={{ cursor: "pointer", color: isBlocked ? "var(--error)" : "inherit" }} 
                onClick={handleBlockUser}
              />
            </span>
          </div>
        </div>

        {/* Messages List */}
        <div style={{ 
          flex: 1, 
          padding: "var(--space-4)", 
          overflowY: "auto", 
          display: "flex", 
          flexDirection: "column", 
          gap: "var(--space-3)", 
          backgroundColor: "rgba(0,0,0,0.01)",
          minHeight: 0
        }}>
          {activeMessages.map((m) => (
            <div 
              key={m.id} 
              style={{ 
                alignSelf: m.sender === "me" ? "flex-end" : "flex-start",
                maxWidth: "70%",
                display: "flex",
                flexDirection: "column",
                alignItems: m.sender === "me" ? "flex-end" : "flex-start"
              }}
            >
              {m.type === "offer" ? (
                <div style={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '20px', 
                  padding: '1.25rem', 
                  width: '320px',
                  boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{ backgroundColor: '#0D4C7A', color: 'white', fontSize: '10px', fontWeight: 900, padding: '4px 12px', position: 'absolute', top: 0, right: 0, borderBottomLeftRadius: '12px', textTransform: 'uppercase' }}>
                    Formal Engagement
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', marginBottom: '8px' }}>
                    <DollarSign size={24} />
                    <span style={{ fontSize: '24px', fontWeight: 900 }}>{m.offerData?.price}</span>
                  </div>
                  <p style={{ fontSize: '13px', color: '#64748b', margin: '0 0 1rem 0', fontStyle: 'italic', lineHeight: 1.4 }}>
                    "{m.offerData?.terms}"
                  </p>
                  
                  {m.offerData?.isAccepted ? (
                    <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', color: '#166534', padding: '10px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 700 }}>
                      <ShieldCheck size={18} /> Escrow Secured & Locked
                    </div>
                  ) : m.offerData?.isRejected ? (
                    <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#991b1b', padding: '10px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 700 }}>
                      <X size={18} /> Offer Rejected
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <button 
                        onClick={() => handleAcceptOffer(m.id)}
                        style={{ 
                          width: '100%', 
                          backgroundColor: '#0D4C7A', 
                          color: 'white', 
                          border: 'none', 
                          padding: '10px', 
                          borderRadius: '10px', 
                          fontWeight: 700, 
                          cursor: 'pointer',
                          fontSize: '13px'
                        }}
                      >
                        Accept Offer & Initiate Escrow
                      </button>
                      <button 
                        onClick={() => handleRejectOffer(m.id)}
                        style={{ 
                          width: '100%', 
                          backgroundColor: 'white', 
                          color: '#ef4444', 
                          border: '1px solid #ef4444', 
                          padding: '10px', 
                          borderRadius: '10px', 
                          fontWeight: 700, 
                          cursor: 'pointer',
                          fontSize: '13px'
                        }}
                      >
                        Decline Offer
                      </button>
                    </div>
                  )}
                </div>
              ) : m.type === "file" ? (
                <div style={{ 
                  backgroundColor: m.sender === "me" ? "var(--primary)" : "white", 
                  color: m.sender === "me" ? "white" : "var(--text-primary)", 
                  padding: "12px 16px", 
                  borderRadius: "16px", 
                  border: m.sender === "me" ? "none" : "1px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  width: "280px"
                }}>
                  <div style={{ backgroundColor: "rgba(255,255,255,0.1)", padding: "10px", borderRadius: "10px" }}>
                    <FileIcon size={24} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: "14px", fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {m.fileData?.name}
                    </div>
                    <div style={{ fontSize: "11px", opacity: 0.8 }}>{m.fileData?.size}</div>
                  </div>
                  <Download size={18} style={{ cursor: "pointer" }} />
                </div>
              ) : m.sender === "system" ? (
                <div style={{ 
                  padding: "6px 12px", 
                  borderRadius: "12px", 
                  backgroundColor: "#fee2e2",
                  color: "#991b1b",
                  fontSize: "12px",
                  fontWeight: 600,
                  alignSelf: "center",
                  margin: "8px 0"
                }}>
                  {m.text}
                </div>
              ) : (
                <div style={{ 
                  padding: "var(--space-2) var(--space-3)", 
                  borderRadius: "var(--radius)", 
                  backgroundColor: m.sender === "me" ? "var(--primary)" : "var(--surface)",
                  color: m.sender === "me" ? "white" : "var(--text-primary)",
                  boxShadow: "var(--shadow-sm)",
                  fontSize: "14px",
                  lineHeight: "1.5",
                  border: m.sender === "me" ? "none" : "1px solid var(--border)"
                }}>
                  {m.text}
                </div>
              )}
              {m.sender !== "system" && (
                <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "4px", fontSize: "11px", color: "var(--text-secondary)" }}>
                  {m.time}
                  {m.sender === "me" && (
                    m.status === "read" ? <CheckCheck size={14} color="var(--accent)" /> : <Check size={14} />
                  )}
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div style={{ padding: "var(--space-3)", borderTop: "1px solid var(--border)" }}>
          <input 
            type="file" 
            ref={fileInputRef} 
            style={{ display: "none" }} 
            onChange={handleFileUpload} 
            accept="image/*,.zip,.pdf,.doc,.docx"
          />
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "var(--space-2)", 
            backgroundColor: "var(--background)", 
            padding: "8px 16px", 
            borderRadius: "24px" 
          }}>
            <Paperclip 
              size={20} 
              style={{ cursor: "pointer", color: "var(--text-secondary)" }} 
              onClick={() => fileInputRef.current?.click()}
            />
            <ImageIcon 
              size={20} 
              style={{ cursor: "pointer", color: "var(--text-secondary)" }} 
              onClick={() => {
                if (fileInputRef.current) {
                  fileInputRef.current.accept = "image/*";
                  fileInputRef.current.click();
                }
              }}
            />
            <input 
              type="text" 
              placeholder={isBlocked ? "You have blocked this user." : "Type a message..."} 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !isBlocked && handleSendMessage()}
              style={{ flex: 1, border: "none", background: "transparent", outline: "none", height: "32px", cursor: isBlocked ? 'not-allowed' : 'text' }}
              disabled={isBlocked}
            />
            <button 
              onClick={() => setIsOfferModalOpen(true)}
              style={{ 
                backgroundColor: "transparent", 
                color: "var(--accent)", 
                border: "1px solid var(--accent)", 
                padding: "6px 12px", 
                borderRadius: "16px", 
                fontSize: "11px", 
                fontWeight: 700, 
                cursor: isBlocked ? 'not-allowed' : 'pointer',
                display: "flex",
                alignItems: "center",
                gap: "4px",
                whiteSpace: "nowrap",
                opacity: isBlocked ? 0.5 : 1
              }}
              disabled={isBlocked}
            >
              <Zap size={14} fill="var(--accent)" /> Offer/Proposal
            </button>
            <button 
              onClick={() => handleSendMessage()}
              style={{ 
                backgroundColor: "var(--accent)", 
                color: "white", 
                border: "none", 
                width: "36px", 
                height: "36px", 
                borderRadius: "50%", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center",
                cursor: isBlocked ? 'not-allowed' : 'pointer',
                opacity: (!newMessage.trim() || isBlocked) ? 0.5 : 1
              }}
              disabled={!newMessage.trim() || isBlocked}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      {isOfferModalOpen && (
        <OfferModal 
          onClose={() => setIsOfferModalOpen(false)}
          onSend={finalizeOffer}
          recipientName={activeConv.name}
        />
      )}

      {activeCallType && (
        <CallModal 
          type={activeCallType}
          recipientName={activeConv.name}
          recipientAvatar={activeConv.avatar}
          onEndCall={() => setActiveCallType(null)}
        />
      )}

      {isBlockModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }}>
          <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '20px', width: '400px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
            <h3 style={{ marginTop: 0, marginBottom: '16px', fontSize: '20px', color: '#0f172a', fontWeight: 800 }}>Block {activeConv.name}?</h3>
            <div style={{ padding: '16px', backgroundColor: '#fef2f2', borderRadius: '12px', border: '1px dashed #fecaca', marginBottom: '24px' }}>
              <p style={{ color: '#991b1b', margin: 0, fontSize: '15px', lineHeight: 1.5, fontWeight: 600 }}>
                You will be unable to contact this person!
              </p>
              <p style={{ color: '#ef4444', margin: '8px 0 0 0', fontSize: '13px' }}>
                They will also be notified that they can no longer send you messages.
              </p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button 
                onClick={() => setIsBlockModalOpen(false)}
                style={{ padding: '10px 20px', borderRadius: '10px', border: '1px solid #e2e8f0', backgroundColor: 'white', color: '#64748b', fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
              >
                Cancel
              </button>
              <button 
                onClick={confirmBlockUser}
                style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', backgroundColor: '#ef4444', color: 'white', fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 6px -1px rgba(239, 68, 68, 0.2)' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#dc2626'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ef4444'}
              >
                Confirm Block
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
