"use client";

import { useState, useRef, useEffect, useCallback, type ChangeEvent } from "react";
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
  ChevronLeft,
  Zap,
  ShieldCheck,
  DollarSign,
  X,
  FileIcon,
  Download,
  Bot,
  Loader2,
  Sparkles,
  AlertTriangle,
  FileText,
  User,
  BellOff,
  Bell,
  Trash2,
  Flag,
  Ban
} from "lucide-react";
import OfferModal from "@/components/dashboard/OfferModal";
import ProposalModal from "@/components/dashboard/ProposalModal";
import FloatingDeliveryTimer from "@/components/dashboard/FloatingDeliveryTimer";
import CallModal, { type CallEndReason } from "@/components/dashboard/CallModal";
import { io as ClientIO } from "socket.io-client";
import { detectDisintermediation } from "@/lib/messages/disintermediation";
import { formatFileSize, getOfferDeliverables, parseDeliveryDeadlineMs } from "@/lib/messages/delivery";
import type { EngagementAttachment } from "@/lib/messages/engagementAttachment";
import EngagementFileModal from "@/components/dashboard/EngagementFileModal";
import { useProfileRouter, type UserWorkspaceRole } from "@/hooks/useProfileRouter";
import { useWorkspaceContext } from "@/context/WorkspaceContext";
import {
  AI_CONV_ID,
  createInitialChatByRole,
  type RoleChatData,
  type Role,
} from "@/lib/messages/roleChatSeed";
import type { ChatSnapshot } from "@/lib/messages/chatStore";
import { emptyMutedByRole, useChatPersistence } from "@/lib/messages/useChatPersistence";

type Message = {
  id: string;
  sender: "me" | "them" | "system";
  text: string;
  time: string;
  status: "sent" | "delivered" | "read";
  type?: "text" | "offer" | "proposal" | "file";
  fileData?: {
    name: string;
    size: string;
    type: string;
  };
  proposalData?: {
    scope: string;
    timeline: string;
    budget: string;
    attachmentFile?: EngagementAttachment;
  };
  offerData?: {
    price: string;
    terms: string;
    isAccepted?: boolean;
    isRejected?: boolean;
    acceptedAt?: number;
    deliveryDeadlineMs?: number;
    attachmentFile?: EngagementAttachment;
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
  profileId?: string;
  profileRole?: UserWorkspaceRole;
};

export default function MessagesPage() {
  const { navigateToProfile } = useProfileRouter();
  const { activeRole } = useWorkspaceContext();
  const canSendFormalOffer = activeRole === 'employer' || activeRole === 'organization';
  const canSendProposal = activeRole === 'professional' || activeRole === 'researcher';
  const iAmEmployer = canSendFormalOffer;
  const iAmProfessional = canSendProposal;

  const [chatByRole, setChatByRole] = useState(createInitialChatByRole);
  const [chatHydrated, setChatHydrated] = useState(false);
  const roleChat = chatByRole[activeRole];
  const conversations = roleChat.conversations;
  const allMessages = roleChat.messages;
  const activeConvId = roleChat.activeConvId;

  const updateRoleChat = (updater: (data: RoleChatData) => RoleChatData) => {
    setChatByRole((prev) => ({
      ...prev,
      [activeRole]: updater(prev[activeRole]),
    }));
  };

  const patchMessages = (
    updater: (messages: Record<string, Message[]>) => Record<string, Message[]>
  ) => {
    updateRoleChat((data) => ({
      ...data,
      messages: updater(data.messages),
    }));
  };

  const patchConversations = (updater: (convs: Conversation[]) => Conversation[]) => {
    updateRoleChat((data) => ({
      ...data,
      conversations: updater(data.conversations),
    }));
  };

  const [isAiTyping, setIsAiTyping] = useState(false);
  const [aiChatHistoryByRole, setAiChatHistoryByRole] = useState<
    Record<Role, Array<{ role: 'user' | 'model'; text: string }>>
  >({
    professional: [],
    researcher: [],
    employer: [],
    organization: [],
  });
  const aiChatHistory = aiChatHistoryByRole[activeRole];
  const activeRoleRef = useRef(activeRole);
  useEffect(() => {
    activeRoleRef.current = activeRole;
  }, [activeRole]);

  // --- AI Escrow and Disintermediation States ---
  const [disintermediationWarning, setDisintermediationWarning] = useState<string | null>(null);
  const [isSafetyChecking, setIsSafetyChecking] = useState(false);
  const [disputeLoading, setDisputeLoading] = useState(false);
  const [submittedDeliverablesByRole, setSubmittedDeliverablesByRole] = useState<
    Record<Role, Record<string, Array<{ name: string; size: string }>>>
  >({
    professional: {},
    researcher: {},
    employer: {
      'offer-emp-marcus': [{ name: 'marcus_brand_final.zip', size: '18.2 MB' }],
    },
    organization: {},
  });
  const submittedDeliverables = submittedDeliverablesByRole[activeRole];
  const patchDeliverables = (
    updater: (
      current: Record<string, Array<{ name: string; size: string }>>
    ) => Record<string, Array<{ name: string; size: string }>>
  ) => {
    setSubmittedDeliverablesByRole((prev) => ({
      ...prev,
      [activeRole]: updater(prev[activeRole]),
    }));
  };
  const [disputedOffers, setDisputedOffers] = useState<Record<string, 'pending' | 'resolved_released' | 'resolved_refunded'>>({});
  const [disputes, setDisputes] = useState<Array<{
    id: string;
    convId: string;
    partyName: string;
    contractTerms: string;
    contractPrice: string;
    submittedFiles: Array<{ name: string; size: string }>;
    messages: Array<{ sender: 'me' | 'them' | 'system'; text: string; time: string }>;
    aiVerdict: { verdict: 'RELEASE_FUNDS' | 'REFUND_EMPLOYER'; reasoning: string[]; confidence: number } | null;
    status: 'pending' | 'resolved_released' | 'resolved_refunded';
  }>>([]);
  const syncedResolutionIds = useRef<Set<string>>(new Set());

  const [mobileShowChat, setMobileShowChat] = useState(false);
  const resolvedConvId = conversations.some((c) => c.id === activeConvId)
    ? activeConvId
    : (conversations.find((c) => c.id === AI_CONV_ID)?.id ?? conversations[0]?.id ?? '');
  const activeConv = conversations.find((c) => c.id === resolvedConvId) ?? conversations[0];
  const activeMessages = activeConv ? (allMessages[activeConv.id] || []) : [];

  const selectConversation = (id: string) => {
    updateRoleChat((data) => ({
      ...data,
      activeConvId: id,
      conversations: data.conversations.map((c) =>
        c.id === id ? { ...c, unread: 0 } : c
      ),
    }));
    setMobileShowChat(true);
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
        setChatByRole((prev) => {
          const role = activeRoleRef.current;
          const data = prev[role];
          const conversationMessages = data.messages[msg.conversationId] || [];
          if (conversationMessages.some((m) => m.id === msg.id)) return prev;
          return {
            ...prev,
            [role]: {
              ...data,
              messages: {
                ...data.messages,
                [msg.conversationId]: [...conversationMessages, msg],
              },
            },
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
  const [isProposalModalOpen, setIsProposalModalOpen] = useState(false);
  const [pendingDeliverableOfferId, setPendingDeliverableOfferId] = useState<string | null>(null);
  const [openAttachment, setOpenAttachment] = useState<EngagementAttachment | null>(null);
  const deliverableInputRef = useRef<HTMLInputElement>(null);
  const [activeCallType, setActiveCallType] = useState<"audio" | "video" | null>(null);

  const handleCallEnded = (reason: CallEndReason) => {
    if (!activeCallType || activeConvId === AI_CONV_ID) return;

    const callLabel = activeCallType === 'video' ? 'Video call' : 'Audio call';
    const statusText =
      reason === 'completed' ? `${callLabel} ended`
      : reason === 'cancelled' ? `${callLabel} cancelled`
      : reason === 'declined' ? `${callLabel} declined`
      : `${callLabel} — no answer`;

    const systemMsg: Message = {
      id: Math.random().toString(36).substr(2, 9),
      sender: 'system',
      text: statusText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'read',
      type: 'text',
    };

    patchMessages((prev) => ({
      ...prev,
      [activeConvId]: [...(prev[activeConvId] || []), systemMsg],
    }));
  };
  const [blockedByRole, setBlockedByRole] = useState(emptyMutedByRole);
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [isChatMenuOpen, setIsChatMenuOpen] = useState(false);
  const [mutedByRole, setMutedByRole] = useState(emptyMutedByRole);
  const chatMenuRef = useRef<HTMLDivElement>(null);

  const isBlocked = blockedByRole[activeRole].includes(activeConvId);
  const isMuted = mutedByRole[activeRole].includes(activeConvId);

  const handleChatHydrate = useCallback((snapshot: ChatSnapshot) => {
    setChatByRole(snapshot.chatByRole);
    setMutedByRole(snapshot.mutedByRole ?? emptyMutedByRole());
    setBlockedByRole(snapshot.blockedByRole ?? emptyMutedByRole());
    if (snapshot.submittedDeliverablesByRole) {
      setSubmittedDeliverablesByRole(snapshot.submittedDeliverablesByRole);
    }
    if (snapshot.disputedOffers) {
      setDisputedOffers(snapshot.disputedOffers);
    }
    if (snapshot.aiChatHistoryByRole) {
      setAiChatHistoryByRole(snapshot.aiChatHistoryByRole);
    }
  }, []);

  const { logAction } = useChatPersistence(
    {
      chatByRole,
      mutedByRole,
      blockedByRole,
      submittedDeliverablesByRole,
      disputedOffers,
      aiChatHistoryByRole,
      reports: [],
      updatedAt: new Date().toISOString(),
    },
    chatHydrated,
    setChatHydrated,
    handleChatHydrate
  );

  useEffect(() => {
    setIsChatMenuOpen(false);
  }, [activeConvId]);

  useEffect(() => {
    setMobileShowChat(false);
    setIsChatMenuOpen(false);
  }, [activeRole]);

  useEffect(() => {
    if (!isChatMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (chatMenuRef.current && !chatMenuRef.current.contains(event.target as Node)) {
        setIsChatMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isChatMenuOpen]);

  const openUserProfile = (conv: Conversation = activeConv) => {
    if (!conv.profileId || !conv.profileRole || conv.id === AI_CONV_ID) return;
    navigateToProfile(conv.profileId, conv.profileRole);
  };

  const handleSearchInChat = () => {
    setIsChatMenuOpen(false);
    const query = prompt(`Search in conversation with ${activeConv.name}:`);
    if (query?.trim()) {
      const matches = activeMessages.filter((m) =>
        m.text.toLowerCase().includes(query.trim().toLowerCase())
      );
      alert(matches.length
        ? `Found ${matches.length} message(s) matching "${query.trim()}".`
        : `No messages found matching "${query.trim()}".`);
    }
  };

  const handleClearChat = () => {
    setIsChatMenuOpen(false);
    if (!activeConv || activeConvId === AI_CONV_ID) return;
    if (!confirm(`Clear chat history with ${activeConv.name}? The conversation will stay in your list.`)) return;
    patchMessages((prev) => ({ ...prev, [activeConvId]: [] }));
    patchConversations((prev) =>
      prev.map((c) =>
        c.id === activeConvId
          ? { ...c, lastMessage: 'No messages yet', unread: 0, time: 'Now' }
          : c
      )
    );
    void logAction('clear_chat', { role: activeRole, convId: activeConvId });
  };

  const handleDeleteConversation = () => {
    setIsChatMenuOpen(false);
    if (!activeConv || activeConvId === AI_CONV_ID) return;
    if (
      !confirm(
        `Delete conversation with ${activeConv.name}? It will be removed from your messages list. This cannot be undone.`
      )
    ) {
      return;
    }

    const deletingId = activeConvId;
    const msgsToDelete = allMessages[deletingId] || [];
    const offerIds = msgsToDelete.filter((m) => m.type === 'offer').map((m) => m.id);

    patchDeliverables((prev) => {
      const next = { ...prev };
      for (const id of offerIds) delete next[id];
      return next;
    });

    setDisputedOffers((prev) => {
      const next = { ...prev };
      for (const id of offerIds) delete next[id];
      return next;
    });

    setMutedByRole((prev) => ({
      ...prev,
      [activeRole]: prev[activeRole].filter((id) => id !== deletingId),
    }));
    setBlockedByRole((prev) => ({
      ...prev,
      [activeRole]: prev[activeRole].filter((id) => id !== deletingId),
    }));
    setActiveCallType(null);
    setOpenAttachment(null);

    updateRoleChat((data) => {
      const remaining = data.conversations.filter((c) => c.id !== deletingId);
      const nextMessages = { ...data.messages };
      delete nextMessages[deletingId];

      const nextActiveId =
        remaining.find((c) => c.id === AI_CONV_ID)?.id ??
        remaining[0]?.id ??
        AI_CONV_ID;

      return {
        conversations: remaining,
        messages: nextMessages,
        activeConvId: nextActiveId,
      };
    });

    setMobileShowChat(false);
    void logAction('delete_conversation', { role: activeRole, convId: deletingId, partyName: activeConv.name });
  };

  const handleToggleMute = () => {
    setIsChatMenuOpen(false);
    setMutedByRole((prev) => ({
      ...prev,
      [activeRole]: prev[activeRole].includes(activeConvId)
        ? prev[activeRole].filter((id) => id !== activeConvId)
        : [...prev[activeRole], activeConvId],
    }));
    void logAction('toggle_mute', { role: activeRole, convId: activeConvId, partyName: activeConv.name });
  };

  const handleReportUser = () => {
    setIsChatMenuOpen(false);
    void logAction('report_user', {
      role: activeRole,
      convId: activeConvId,
      partyName: activeConv.name,
    });
    alert(`Report submitted for ${activeConv.name}. Our trust & safety team will review this conversation.`);
  };

  const confirmBlockUser = () => {
    setBlockedByRole((prev) => ({
      ...prev,
      [activeRole]: [...prev[activeRole], activeConvId],
    }));
    setIsBlockModalOpen(false);
    void logAction('block_user', { role: activeRole, convId: activeConvId, partyName: activeConv.name });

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
    setIsChatMenuOpen(false);
    if (isBlocked) {
      setBlockedByRole((prev) => ({
        ...prev,
        [activeRole]: prev[activeRole].filter((id) => id !== activeConvId),
      }));
      void logAction('unblock_user', { role: activeRole, convId: activeConvId, partyName: activeConv.name });
    } else {
      setIsBlockModalOpen(true);
    }
  };

  // --- AI chatbot handler linked directly to your /api/chat backend ---
  const handleAiMessage = async (text: string) => {
    const userMsg: Message = {
      id: Math.random().toString(36).substr(2, 9),
      sender: "me",
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: "sent",
    };
    patchMessages((prev) => ({ ...prev, [AI_CONV_ID]: [...(prev[AI_CONV_ID] || []), userMsg] }));
    setNewMessage("");

    const updatedHistory = [...aiChatHistory, { role: 'user' as const, text }];
    setAiChatHistoryByRole((prev) => ({ ...prev, [activeRole]: updatedHistory }));
    setIsAiTyping(true);

    try {
      const res = await fetch('/api/chat/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedHistory }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'WorkSphere AI request failed');
      }
      const aiText = data.text || 'Sorry, something went wrong.';

      const aiMsg: Message = {
        id: Math.random().toString(36).substr(2, 9),
        sender: "them",
        text: aiText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: "read",
      };
      patchMessages((prev) => ({ ...prev, [AI_CONV_ID]: [...(prev[AI_CONV_ID] || []), aiMsg] }));
      setAiChatHistoryByRole((prev) => ({
        ...prev,
        [activeRole]: [...prev[activeRole], { role: 'model' as const, text: aiText }],
      }));
      patchConversations((prev) =>
        prev.map((c) =>
          c.id === AI_CONV_ID ? { ...c, lastMessage: `${aiText.slice(0, 50)}...`, time: 'Now' } : c
        )
      );
    } catch (err) {
      const errMsg: Message = {
        id: Math.random().toString(36).substr(2, 9),
        sender: "them",
        text: err instanceof Error && err.message
          ? `⚠ ${err.message}`
          : "⚠ Could not reach WorkSphere AI. Please try again.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: "read",
      };
      patchMessages((prev) => ({ ...prev, [AI_CONV_ID]: [...(prev[AI_CONV_ID] || []), errMsg] }));
    } finally {
      setIsAiTyping(false);
    }
  };

  const dispatchMessage = (
    text: string,
    type: "text" | "offer" | "proposal" | "file" = "text",
    offerData?: Message["offerData"],
    fileData?: Message["fileData"],
    proposalData?: Message["proposalData"]
  ) => {
    const newMsg: Message & { conversationId: string } = {
      id: Math.random().toString(36).substr(2, 9),
      sender: "me",
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: "sent",
      type,
      offerData,
      fileData,
      proposalData,
      conversationId: activeConvId
    };

    patchMessages((prev) => ({
      ...prev,
      [activeConvId]: [...(prev[activeConvId] || []), newMsg],
    }));
    patchConversations((prev) =>
      prev.map((c) =>
        c.id === activeConvId
          ? { ...c, lastMessage: text.slice(0, 48) + (text.length > 48 ? '...' : ''), time: 'Now' }
          : c
      )
    );

    if (socket) {
      const simulatedMsgForOthers = { ...newMsg, sender: "them" };
      socket.emit('send-message', simulatedMsgForOthers);
    }

    setNewMessage("");
    if (type === "offer") setIsOfferModalOpen(false);
    if (type === "proposal") setIsProposalModalOpen(false);
  };

  const runSemanticSafetyCheck = async (text: string) => {
    const recentContext = activeMessages
      .slice(-6)
      .map((m) => `${m.sender}: ${m.text}`)
      .join('\n');

    try {
      const res = await fetch('/api/chat/safety-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, conversationContext: recentContext }),
      });
      const data = await res.json();
      if (data.violation) {
        return {
          blocked: true,
          warning: data.warning || data.reason || 'Message blocked by WorkSphere AI safety policy.',
        };
      }
    } catch {
      // Fail open if semantic scan unavailable — local checks already ran
    }
    return { blocked: false, warning: null };
  };

  const handleSendMessage = async (
    textOverride?: string,
    type: "text" | "offer" | "proposal" | "file" = "text",
    offerData?: Message["offerData"],
    fileData?: Message["fileData"],
    proposalData?: Message["proposalData"]
  ) => {
    if (isBlocked && activeConvId !== AI_CONV_ID) return;
    const text = textOverride || newMessage;
    if (!text.trim() && type === "text") return;

    if (activeConvId === AI_CONV_ID && type === "text") {
      handleAiMessage(text);
      return;
    }

    if (activeConvHasPendingDispute && type === "text") {
      setDisintermediationWarning("This conversation is locked while an escrow dispute is under AI review.");
      setTimeout(() => setDisintermediationWarning(null), 6000);
      return;
    }

    if (activeConvId !== AI_CONV_ID && type === "text") {
      const localCheck = detectDisintermediation(text);
      if (localCheck.blocked && localCheck.warning) {
        setDisintermediationWarning(localCheck.warning);
        setTimeout(() => setDisintermediationWarning(null), 8000);
        return;
      }

      setIsSafetyChecking(true);
      const semanticCheck = await runSemanticSafetyCheck(text);
      setIsSafetyChecking(false);

      if (semanticCheck.blocked && semanticCheck.warning) {
        setDisintermediationWarning(semanticCheck.warning);
        setTimeout(() => setDisintermediationWarning(null), 8000);
        return;
      }
    }

    dispatchMessage(text, type, offerData, fileData, proposalData);
  };

  const finalizeOffer = (price: string, terms: string) => {
    if (!canSendFormalOffer) return;
    handleSendMessage(`FORMAL OFFER: $${price}`, "offer", { price: `$${price}`, terms });
  };

  const finalizeProposal = (scope: string, timeline: string, budget: string) => {
    if (!canSendProposal) return;
    handleSendMessage(`PROPOSAL: $${budget}`, "proposal", undefined, undefined, {
      scope,
      timeline,
      budget: `$${budget}`,
    });
  };

  const handleAcceptOffer = (msgId: string) => {
    const offerMsg = activeMessages.find((m) => m.id === msgId);
    if (!offerMsg || offerMsg.sender === 'me') return;

    patchMessages((prev) => ({
      ...prev,
      [activeConvId]: (prev[activeConvId] || []).map((m) => {
        if (m.id === msgId && m.offerData) {
          return {
            ...m,
            offerData: {
              ...m.offerData,
              isAccepted: true,
              acceptedAt: Date.now(),
              deliveryDeadlineMs: parseDeliveryDeadlineMs(m.offerData.terms),
            },
          };
        }
        return m;
      }),
    }));
    void logAction('accept_offer', { role: activeRole, convId: activeConvId, msgId });
  };

  const handleRejectOffer = (msgId: string) => {
    const offerMsg = activeMessages.find((m) => m.id === msgId);
    if (!offerMsg || offerMsg.sender === 'me') return;

    patchMessages((prev) => ({
      ...prev,
      [activeConvId]: (prev[activeConvId] || []).map((m) => {
        if (m.id === msgId && m.offerData) {
          return { ...m, offerData: { ...m.offerData, isRejected: true } };
        }
        return m;
      }),
    }));
    void logAction('reject_offer', { role: activeRole, convId: activeConvId, msgId });
  };

  const promptDeliverableUpload = (offerId: string) => {
    if (!iAmProfessional) return;
    setPendingDeliverableOfferId(offerId);
    deliverableInputRef.current?.click();
  };

  const submitDeliverableZip = (msgId: string, file: File) => {
    if (!iAmProfessional) return;

    const fileMeta = { name: file.name, size: formatFileSize(file.size) };
    patchDeliverables((prev) => ({
      ...prev,
      [msgId]: [...(prev[msgId] || []), fileMeta],
    }));

    const fileMsg: Message = {
      id: Math.random().toString(36).substr(2, 9),
      sender: "me",
      text: `Submitted deliverables: ${file.name} (${fileMeta.size})`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: "sent",
      type: "file",
      fileData: {
        name: file.name,
        size: fileMeta.size,
        type: "application/zip",
      },
    };

    patchMessages((prev) => ({
      ...prev,
      [activeConvId]: [...(prev[activeConvId] || []), fileMsg],
    }));
    void logAction('submit_deliverable', { role: activeRole, convId: activeConvId, msgId });
  };

  const handleDeliverableZipUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const offerId = pendingDeliverableOfferId;
    if (!file || !offerId) return;

    if (!file.name.toLowerCase().endsWith('.zip')) {
      alert('Deliverables must be uploaded as a .zip file.');
      e.target.value = '';
      return;
    }

    submitDeliverableZip(offerId, file);
    setPendingDeliverableOfferId(null);
    e.target.value = '';
  };

  const handleRaiseDispute = async (msgId: string, offerPrice: string, offerTerms: string) => {
    if (!iAmEmployer) return;

    const files = getOfferDeliverables(msgId, activeMessages, submittedDeliverables);
    if (files.length === 0) return;
    const chatLogs = activeMessages.map(m => ({
      sender: m.sender,
      text: m.text,
      time: m.time
    }));

    const sysMsg: Message = {
      id: Math.random().toString(36).substr(2, 9),
      sender: "system",
      text: "⚠ Dispute Raised: Escrow funds have been locked. WorkSphere AI is running an audit on conversation logs and submitted files...",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: "read"
    };

    patchMessages((prev) => ({
      ...prev,
      [activeConvId]: [...(prev[activeConvId] || []), sysMsg],
    }));

    setDisputedOffers(prev => ({
      ...prev,
      [msgId]: 'pending'
    }));

    setDisputeLoading(true);

    try {
      const res = await fetch('/api/chat/dispute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contractTerms: offerTerms,
          contractPrice: offerPrice,
          messages: chatLogs,
          files
        })
      });
      const data = await res.json();

      const newDispute = {
        id: msgId,
        convId: activeConvId,
        partyName: activeConv.name,
        contractTerms: offerTerms,
        contractPrice: offerPrice,
        submittedFiles: files,
        messages: chatLogs,
        aiVerdict: {
          verdict: data.verdict || 'RELEASE_FUNDS',
          reasoning: data.reasoning || ['AI verified original terms and conversation files.'],
          confidence: data.confidence || 90
        },
        status: 'pending' as const
      };

      setDisputes(prev => [newDispute, ...prev.filter(d => d.id !== msgId)]);

      await fetch('/api/disputes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newDispute, createdAt: new Date().toISOString() }),
      });
      void logAction('raise_dispute', { role: activeRole, convId: activeConvId, msgId });
      
      const doneMsg: Message = {
        id: Math.random().toString(36).substr(2, 9),
        sender: "them",
        text: "🤖 AI Audit Complete: Verdict sent to WorkSphere platform admin for review. You will be notified once an admin endorses the decision.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: "read"
      };
      
      patchMessages((prev) => ({
        ...prev,
        [activeConvId]: [...(prev[activeConvId] || []), doneMsg],
      }));
    } catch (err) {
      console.error("Dispute evaluation failed:", err);
    } finally {
      setDisputeLoading(false);
    }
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
    
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeMessages, activeConvId]);

  const syncDisputesFromServer = () => {
    fetch('/api/disputes')
      .then((res) => res.json())
      .then((data) => {
        if (!data.disputes?.length) return;

        setDisputes(data.disputes);
        const offerStatuses: Record<string, 'pending' | 'resolved_released' | 'resolved_refunded'> = {};
        for (const d of data.disputes) {
          offerStatuses[d.id] = d.status;

          if (
            d.status !== 'pending' &&
            d.aiVerdict &&
            !syncedResolutionIds.current.has(d.id)
          ) {
            syncedResolutionIds.current.add(d.id);
            const resolutionText = d.aiVerdict.verdict === 'RELEASE_FUNDS'
              ? `✅ Dispute Resolved: Platform admin endorsed the AI verdict. Escrow funds of ${d.contractPrice} have been released to the professional.`
              : `❌ Dispute Resolved: Platform admin endorsed the AI verdict. Escrow funds of ${d.contractPrice} have been refunded to the employer.`;

            const resMsg: Message = {
              id: `dispute-resolved-${d.id}`,
              sender: 'system',
              text: resolutionText,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              status: 'read',
            };

            setChatByRole((prev) => {
              let changed = false;
              const next = { ...prev };
              (Object.keys(next) as Role[]).forEach((role) => {
                const thread = next[role].messages[d.convId];
                if (!thread || thread.some((m) => m.id === resMsg.id)) return;
                changed = true;
                next[role] = {
                  ...next[role],
                  messages: {
                    ...next[role].messages,
                    [d.convId]: [...thread, resMsg],
                  },
                };
              });
              return changed ? next : prev;
            });
          }
        }
        setDisputedOffers(offerStatuses);
      })
      .catch(() => {});
  };

  useEffect(() => {
    syncDisputesFromServer();
    const interval = setInterval(syncDisputesFromServer, 5000);
    return () => clearInterval(interval);
  }, []);

  const activeConvHasPendingDispute = Object.entries(disputedOffers).some(
    ([msgId, status]) => status === 'pending' && activeMessages.some((m) => m.id === msgId)
  );

  const activeDeliveryOffer = activeMessages.find(
    (m) =>
      m.type === 'offer' &&
      m.offerData?.isAccepted &&
      !disputedOffers[m.id] &&
      !getOfferDeliverables(m.id, activeMessages, submittedDeliverables).length
  );

  const deliveryTotalMs = activeDeliveryOffer?.offerData?.deliveryDeadlineMs ?? 0;
  const deliveryRemainingMs =
    activeDeliveryOffer?.offerData?.acceptedAt && deliveryTotalMs
      ? Math.max(0, activeDeliveryOffer.offerData.acceptedAt + deliveryTotalMs - Date.now())
      : 0;

  const showFloatingTimer =
    activeConvId !== AI_CONV_ID &&
    iAmProfessional &&
    !!activeDeliveryOffer &&
    deliveryTotalMs > 0;

  const disputeableOffer = activeMessages.find(
    (m) =>
      m.type === 'offer' &&
      m.offerData?.isAccepted &&
      !disputedOffers[m.id] &&
      iAmEmployer &&
      getOfferDeliverables(m.id, activeMessages, submittedDeliverables).length > 0
  );

  const renderAttachmentButton = (attachment?: EngagementAttachment) => {
    if (!attachment) return null;
    return (
      <button
        type="button"
        className="engagement-attachment-btn"
        onClick={() => setOpenAttachment(attachment)}
      >
        <FileIcon size={16} />
        <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {attachment.name}
        </span>
        <span style={{ fontSize: '11px', color: '#64748b', flexShrink: 0 }}>{attachment.size}</span>
      </button>
    );
  };

  return (
    <div className="messages-page-root">
    <div className={`messages-layout${mobileShowChat ? " show-chat" : ""}`}>
      {/* Sidebar - Conversations List */}
      <div className="messages-conv-list">
        <div className="messages-conv-list-header">
          <div>
            <h3 className="messages-conv-list-title">Messages</h3>
            <span className="messages-workspace-label">
              {activeRole} workspace
            </span>
          </div>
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
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: c.id === AI_CONV_ID ? "linear-gradient(135deg, #6366f1, #8b5cf6)" : (c.id === activeConvId ? "var(--primary)" : "#64748b"), color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, transition: "background 0.3s" }}>
                  {c.id === AI_CONV_ID ? <Bot size={22} /> : c.avatar}
                </div>
                {c.online && (
                  <div style={{ position: "absolute", bottom: "2px", right: "2px", width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "var(--accent)", border: "2px solid white" }}></div>
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="messages-conv-meta-row">
                  <span className="messages-conv-name" style={{ fontWeight: 600, fontSize: "14px", color: c.id === AI_CONV_ID ? '#7c3aed' : (c.id === activeConvId ? "var(--primary)" : "var(--text-primary)") }}>
                    {c.name}{c.id === AI_CONV_ID && <Sparkles size={12} style={{ display: 'inline', marginLeft: '4px', color: '#a78bfa' }} />}
                  </span>
                  <span className="messages-conv-time">{c.time}</span>
                </div>
                <div className="messages-conv-preview-row">
                  <p className={`messages-conv-preview-text${c.unread > 0 ? ' unread' : ''}`} title={c.lastMessage}>
                    {c.lastMessage}
                  </p>
                  {c.unread > 0 && <span className="messages-conv-unread-badge">{c.unread}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Window */}
      <div className="messages-chat-panel">
        {/* Chat Header */}
        <div className="messages-chat-header">
          <div className="messages-chat-header-left">
            <button
              type="button"
              className="show-mobile-only"
              onClick={() => setMobileShowChat(false)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-secondary)", padding: 0, flexShrink: 0 }}
              aria-label="Back to conversations"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              className="chat-header-profile-btn"
              onClick={() => openUserProfile()}
              disabled={activeConvId === AI_CONV_ID || !activeConv.profileId}
              title={activeConv.profileId ? `View ${activeConv.name}'s profile` : activeConv.name}
            >
              <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: activeConvId === AI_CONV_ID ? "linear-gradient(135deg, #6366f1, #8b5cf6)" : "var(--primary)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, flexShrink: 0 }}>
                {activeConvId === AI_CONV_ID ? <Bot size={20} /> : activeConv.avatar}
              </div>
              <div className="chat-header-profile-info">
                <div className="chat-header-profile-name">
                  <span className="chat-header-profile-name-text">{activeConv.name}</span>
                  {activeConvId === AI_CONV_ID && <span style={{ fontSize: "10px", backgroundColor: "#ede9fe", color: "#7c3aed", padding: "2px 8px", borderRadius: "10px", fontWeight: 700, flexShrink: 0 }}>AI</span>}
                  {isMuted && activeConvId !== AI_CONV_ID && (
                    <BellOff size={12} style={{ color: "var(--text-secondary)", flexShrink: 0 }} aria-label="Notifications muted" />
                  )}
                </div>
                <div className="chat-header-profile-status" style={{ color: activeConvId === AI_CONV_ID ? "#8b5cf6" : (activeConv.online ? "var(--accent)" : "var(--text-secondary)") }}>
                  {activeConvId === AI_CONV_ID ? "Gemini • Online" : (activeConv.online ? "Online" : "Away")}
                </div>
              </div>
            </button>
          </div>
          {activeConvId !== AI_CONV_ID && (
            <div className="messages-chat-header-actions">
              {disputeableOffer?.offerData && (
                <button
                  type="button"
                  className="chat-dispute-header-btn hide-mobile"
                  onClick={() =>
                    handleRaiseDispute(
                      disputeableOffer.id,
                      disputeableOffer.offerData!.price,
                      disputeableOffer.offerData!.terms
                    )
                  }
                  disabled={disputeLoading}
                >
                  <AlertTriangle size={14} />
                  {disputeLoading ? 'Submitting…' : 'Raise Dispute'}
                </button>
              )}
              <button
                type="button"
                className="chat-header-icon-btn"
                title="Start audio call"
                onClick={(e) => { e.stopPropagation(); setActiveCallType("audio"); }}
              >
                <Phone size={20} />
              </button>
              <button
                type="button"
                className="chat-header-icon-btn"
                title="Start video call"
                onClick={(e) => { e.stopPropagation(); setActiveCallType("video"); }}
              >
                <Video size={20} />
              </button>
              <div ref={chatMenuRef} style={{ position: "relative" }}>
                <button
                  type="button"
                  className="chat-header-icon-btn"
                  title="Chat options"
                  onClick={(e) => { e.stopPropagation(); setIsChatMenuOpen((open) => !open); }}
                  aria-expanded={isChatMenuOpen}
                  aria-haspopup="menu"
                >
                  <MoreVertical size={20} />
                </button>

                {isChatMenuOpen && (
                  <div className="chat-options-menu" role="menu">
                    <button type="button" className="chat-options-menu-item" role="menuitem" onClick={() => { setIsChatMenuOpen(false); openUserProfile(); }}>
                      <User size={16} /> View Profile
                    </button>
                    <button type="button" className="chat-options-menu-item" role="menuitem" onClick={handleToggleMute}>
                      {isMuted ? <Bell size={16} /> : <BellOff size={16} />}
                      {isMuted ? "Unmute Notifications" : "Mute Notifications"}
                    </button>
                    <button type="button" className="chat-options-menu-item" role="menuitem" onClick={handleSearchInChat}>
                      <Search size={16} /> Search in Conversation
                    </button>
                    <button type="button" className="chat-options-menu-item" role="menuitem" onClick={handleClearChat}>
                      <Trash2 size={16} /> Clear Chat History
                    </button>
                    {activeConvId !== AI_CONV_ID && (
                      <button type="button" className="chat-options-menu-item danger" role="menuitem" onClick={handleDeleteConversation}>
                        <Trash2 size={16} /> Delete Conversation
                      </button>
                    )}
                    <div className="chat-options-menu-divider" />
                    <button type="button" className={`chat-options-menu-item${isBlocked ? "" : " danger"}`} role="menuitem" onClick={handleBlockUser}>
                      <Ban size={16} /> {isBlocked ? "Unblock User" : "Block User"}
                    </button>
                    <button type="button" className="chat-options-menu-item danger" role="menuitem" onClick={handleReportUser}>
                      <Flag size={16} /> Report User
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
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
              {m.type === "proposal" ? (
                <div style={{
                  backgroundColor: 'white',
                  border: '1px solid #bbf7d0',
                  borderRadius: '20px',
                  padding: '1.25rem',
                  width: 'min(320px, 100%)',
                  maxWidth: '100%',
                  boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)',
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  <div style={{ backgroundColor: '#059669', color: 'white', fontSize: '10px', fontWeight: 900, padding: '4px 12px', position: 'absolute', top: 0, right: 0, borderBottomLeftRadius: '12px', textTransform: 'uppercase' }}>
                    Proposal
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#059669', marginBottom: '8px' }}>
                    <FileText size={22} />
                    <span style={{ fontSize: '22px', fontWeight: 900 }}>{m.proposalData?.budget}</span>
                  </div>
                  <p style={{ fontSize: '13px', color: '#334155', margin: '0 0 8px 0', lineHeight: 1.45 }}>
                    {m.proposalData?.scope}
                  </p>
                  <p style={{ fontSize: '12px', color: '#64748b', margin: '0 0 4px', fontWeight: 600 }}>
                    Timeline: {m.proposalData?.timeline}
                  </p>
                  {renderAttachmentButton(m.proposalData?.attachmentFile)}
                  {m.sender === 'me' ? (
                    <div style={{ marginTop: '10px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', color: '#166534', padding: '8px', borderRadius: '10px', fontSize: '12px', fontWeight: 600, textAlign: 'center' }}>
                      Proposal sent — awaiting formal offer from employer
                    </div>
                  ) : (
                    <div style={{ marginTop: '10px', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', color: '#1d4ed8', padding: '8px', borderRadius: '10px', fontSize: '12px', fontWeight: 600, textAlign: 'center' }}>
                      Review proposal — send a Formal Offer to lock escrow
                    </div>
                  )}
                </div>
              ) : m.type === "offer" ? (
                <div style={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '20px', 
                  padding: '1.25rem', 
                  width: 'min(320px, 100%)',
                  maxWidth: '100%',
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
                  <p style={{ fontSize: '13px', color: '#64748b', margin: '0 0 0.75rem 0', fontStyle: 'italic', lineHeight: 1.4 }}>
                    "{m.offerData?.terms}"
                  </p>
                  {renderAttachmentButton(m.offerData?.attachmentFile)}

                  {m.offerData?.isAccepted ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', color: '#166534', padding: '10px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 700 }}>
                        <ShieldCheck size={18} /> Escrow Secured & Locked
                      </div>

                      {disputedOffers[m.id] ? (
                        <div style={{
                          backgroundColor: disputedOffers[m.id] === 'pending' ? '#fffbeb' : '#ecfdf5',
                          border: '1px solid',
                          borderColor: disputedOffers[m.id] === 'pending' ? '#fef3c7' : '#d1fae5',
                          color: disputedOffers[m.id] === 'pending' ? '#d97706' : '#065f46',
                          padding: '8px 12px',
                          borderRadius: '10px',
                          fontSize: '12px',
                          fontWeight: 600,
                          textAlign: 'center'
                        }}>
                          {disputedOffers[m.id] === 'pending'
                            ? '⚠ Disputed — awaiting platform admin endorsement'
                            : '✅ Dispute resolved by platform admin'}
                        </div>
                      ) : iAmProfessional ? (
                        getOfferDeliverables(m.id, activeMessages, submittedDeliverables).length ? (
                          <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', color: '#475569', padding: '8px 12px', borderRadius: '10px', fontSize: '12px', fontWeight: 600, textAlign: 'center' }}>
                            ✓ Deliverables submitted — awaiting {activeConv.name}&apos;s review
                          </div>
                        ) : (
                          <div style={{ backgroundColor: '#faf5ff', border: '1px solid #e9d5ff', color: '#6d28d9', padding: '8px 12px', borderRadius: '10px', fontSize: '12px', fontWeight: 600, textAlign: 'center' }}>
                            Use the floating delivery timer to upload your .zip file
                          </div>
                        )
                      ) : iAmEmployer ? (
                        getOfferDeliverables(m.id, activeMessages, submittedDeliverables).length ? (
                          <button
                            type="button"
                            onClick={() => m.offerData && handleRaiseDispute(m.id, m.offerData.price, m.offerData.terms)}
                            disabled={disputeLoading}
                            style={{
                              width: '100%',
                              backgroundColor: '#fef2f2',
                              color: '#ef4444',
                              border: '1px solid #fecaca',
                              padding: '10px 8px',
                              borderRadius: '8px',
                              fontSize: '12px',
                              fontWeight: 700,
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '6px',
                            }}
                          >
                            <AlertTriangle size={14} />
                            {disputeLoading ? 'Submitting Dispute…' : 'Raise Dispute'}
                          </button>
                        ) : (
                          <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', color: '#475569', padding: '8px 12px', borderRadius: '10px', fontSize: '12px', fontWeight: 600, textAlign: 'center' }}>
                            Awaiting deliverables from {activeConv.name}
                          </div>
                        )
                      ) : null}
                    </div>
                  ) : m.offerData?.isRejected ? (
                    <div style={{ backgroundColor: '#fef2f2', color: '#991b1b', padding: '8px', borderRadius: '12px', fontSize: '13px', fontWeight: 600, textAlign: 'center' }}>
                      Offer Declined
                    </div>
                  ) : m.sender === 'me' ? (
                    <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', color: '#475569', padding: '10px', borderRadius: '12px', fontSize: '13px', fontWeight: 600, textAlign: 'center' }}>
                      Awaiting {activeConv.name}&apos;s response
                    </div>
                  ) : (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => handleAcceptOffer(m.id)} style={{ flex: 1, backgroundColor: '#10b981', color: 'white', border: 'none', padding: '8px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>Accept</button>
                      <button onClick={() => handleRejectOffer(m.id)} style={{ flex: 1, backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '8px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}>Decline</button>
                    </div>
                  )}
                </div>
              ) : m.type === "file" && m.fileData ? (
                <button
                  type="button"
                  className="engagement-attachment-btn chat-bubble-card"
                  style={{ backgroundColor: m.sender === 'me' ? '#eff6ff' : 'white' }}
                  onClick={() =>
                    setOpenAttachment({
                      name: m.fileData!.name,
                      size: m.fileData!.size,
                      type: m.fileData!.type,
                      title: `Deliverables — ${m.fileData!.name}`,
                      sections: [
                        {
                          heading: 'Package Contents',
                          body: 'Exported final assets, editable source files, and a readme with delivery notes.',
                        },
                        {
                          heading: 'Escrow Review',
                          body: 'Employer can inspect this package, approve release, or raise a dispute if scope was not met.',
                        },
                      ],
                    })
                  }
                >
                  <FileIcon size={18} />
                  <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {m.fileData.name}
                  </span>
                  <span style={{ fontSize: '11px', color: '#64748b' }}>{m.fileData.size}</span>
                </button>
              ) : (
                <div style={{
                  backgroundColor: m.sender === "me" ? "var(--primary)" : (m.sender === "system" ? "#f1f5f9" : "white"),
                  color: m.sender === "me" ? "white" : (m.sender === "system" ? "#475569" : "var(--text-primary)"),
                  padding: "10px 14px",
                  borderRadius: m.sender === "me" ? "18px 18px 2px 18px" : "18px 18px 18px 2px",
                  fontSize: "14px",
                  boxShadow: m.sender === "system" ? "none" : "0 1px 2px rgba(0,0,0,0.05)",
                  border: m.sender === "system" ? "1px solid #e2e8f0" : (m.sender === "me" ? "none" : "1px solid #e2e8f0"),
                  whiteSpace: "pre-wrap",
                  textAlign: m.sender === "system" ? "center" : "left",
                  width: m.sender === "system" ? "100%" : "auto"
                }}>
                  {m.text}
                </div>
              )}
              <span style={{ fontSize: "10px", color: "var(--text-secondary)", marginTop: "4px", display: "flex", alignItems: "center", gap: "2px" }}>
                {m.time}
                {m.sender === "me" && (
                  m.status === "read" ? <CheckCheck size={12} style={{ color: "var(--accent)" }} /> : <Check size={12} />
                )}
              </span>
            </div>
          ))}
          {isAiTyping && (
            <div style={{ alignSelf: "flex-start", display: "flex", alignItems: "center", gap: "8px", backgroundColor: "white", padding: "10px 14px", borderRadius: "18px 18px 18px 2px", border: "1px solid #e2e8f0" }}>
              <Loader2 size={16} className="animate-spin" style={{ color: "#7c3aed" }} />
              <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>WorkSphere AI is thinking...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {showFloatingTimer && activeDeliveryOffer?.offerData && (
          <FloatingDeliveryTimer
            offerPrice={activeDeliveryOffer.offerData.price}
            remainingMs={deliveryRemainingMs}
            totalMs={deliveryTotalMs}
            onUploadClick={() => promptDeliverableUpload(activeDeliveryOffer.id)}
          />
        )}

        <input
          type="file"
          ref={deliverableInputRef}
          accept=".zip,application/zip"
          onChange={handleDeliverableZipUpload}
          style={{ display: 'none' }}
        />

        {/* Warnings Banner System */}
        {disintermediationWarning && (
          <div className="disintermediation-banner">
            <AlertTriangle size={18} style={{ flexShrink: 0 }} />
            <div>
              <strong style={{ display: 'block', marginBottom: '2px' }}>Message blocked — WorkSphere Safety Policy</strong>
              <p style={{ margin: 0 }}>{disintermediationWarning}</p>
            </div>
            <button type="button" onClick={() => setDisintermediationWarning(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#991b1b', marginLeft: 'auto' }}>
              <X size={16} />
            </button>
          </div>
        )}

        {isSafetyChecking && (
          <div style={{ backgroundColor: '#f5f3ff', borderTop: '1px solid #ddd6fe', padding: '8px 16px', fontSize: '12px', color: '#5b21b6', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Loader2 size={14} className="animate-spin" />
            WorkSphere AI is scanning your message for off-platform contact or payment attempts...
          </div>
        )}

        {activeConvHasPendingDispute && (
          <div style={{ backgroundColor: '#fffbeb', borderTop: '1px solid #fde68a', padding: '8px 16px', fontSize: '12px', color: '#92400e', fontWeight: 600 }}>
            🔒 Escrow dispute in progress — messaging locked until a platform admin endorses the AI verdict at Admin → Disputes.
          </div>
        )}

        {/* Input Footer Area */}
        <div style={{ padding: "var(--space-3)", borderTop: "1px solid var(--border)", display: "flex", gap: "var(--space-2)", alignItems: "center", backgroundColor: "white", flexShrink: 0 }}>
          <input type="file" ref={fileInputRef} onChange={handleFileUpload} style={{ display: "none" }} />
          <button type="button" onClick={() => fileInputRef.current?.click()} style={{ background: "none", border: "none", padding: "6px", color: "var(--text-secondary)", cursor: "pointer" }}><Paperclip size={20} /></button>
          {activeConvId !== AI_CONV_ID && canSendFormalOffer && (
            <button type="button" onClick={() => setIsOfferModalOpen(true)} style={{ background: "none", border: "none", padding: "6px", color: "var(--accent)", cursor: "pointer" }} title="Send Formal Offer">
              <DollarSign size={20} />
            </button>
          )}
          {activeConvId !== AI_CONV_ID && canSendProposal && (
            <button type="button" onClick={() => setIsProposalModalOpen(true)} style={{ background: "none", border: "none", padding: "6px", color: "#059669", cursor: "pointer" }} title="Send Proposal">
              <FileText size={20} />
            </button>
          )}
          
          <input 
            type="text" 
            placeholder={
              activeConvHasPendingDispute
                ? "Conversation locked — dispute under review"
                : isBlocked
                  ? "You have blocked this conversation"
                  : "Type a message..."
            }
            value={newMessage}
            disabled={(isBlocked && activeConvId !== AI_CONV_ID) || activeConvHasPendingDispute || isSafetyChecking}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !isSafetyChecking && handleSendMessage()}
            style={{ flex: 1, height: "40px", backgroundColor: "var(--background)", borderRadius: "20px", padding: "0 16px" }}
          />
          <button 
            type="button" 
            onClick={() => handleSendMessage()} 
            disabled={(isBlocked && activeConvId !== AI_CONV_ID) || !newMessage.trim() || isSafetyChecking}
            style={{ width: "40px", height: "40px", borderRadius: "50%", backgroundColor: newMessage.trim() ? "var(--primary)" : "#cbd5e1", color: "white", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: newMessage.trim() ? "pointer" : "default", transition: "background 0.2s" }}
          >
            <Send size={18} style={{ marginLeft: "2px" }} />
          </button>
        </div>
      </div>

      {isBlockModalOpen && (
        <div style={{
          position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10000, padding: '1rem'
        }}>
          <div style={{
            backgroundColor: 'white', borderRadius: '16px', padding: '1.5rem',
            maxWidth: '400px', width: '100%', boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
          }}>
            <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 700 }}>Block {activeConv.name}?</h3>
            <p style={{ margin: '0 0 1.25rem', fontSize: '14px', color: '#64748b', lineHeight: 1.5 }}>
              They won&apos;t be able to send you messages. You can unblock them anytime from this menu.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => setIsBlockModalOpen(false)}
                style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white', cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmBlockUser}
                style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: '#dc2626', color: 'white', cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}
              >
                Block User
              </button>
            </div>
          </div>
        </div>
      )}

      {isOfferModalOpen && canSendFormalOffer && (
        <OfferModal
          onClose={() => setIsOfferModalOpen(false)}
          onSend={finalizeOffer}
          recipientName={activeConv.name}
        />
      )}
      {isProposalModalOpen && canSendProposal && (
        <ProposalModal
          onClose={() => setIsProposalModalOpen(false)}
          onSend={finalizeProposal}
          recipientName={activeConv.name}
        />
      )}
      {activeCallType && (
        <CallModal
          type={activeCallType}
          recipientName={activeConv.name}
          recipientAvatar={activeConv.avatar}
          recipientOnline={activeConv.online}
          onEndCall={() => setActiveCallType(null)}
          onCallEnded={handleCallEnded}
        />
      )}
      {openAttachment && (
        <EngagementFileModal attachment={openAttachment} onClose={() => setOpenAttachment(null)} />
      )}
    </div>
    </div>
  );
}