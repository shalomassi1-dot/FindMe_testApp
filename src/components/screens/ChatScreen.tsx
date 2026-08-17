import React, { useState, useRef, useEffect } from 'react';
import { 
  ArrowLeft, 
  MoreVertical, 
  Plus, 
  Mic, 
  Send, 
  FileText, 
  CheckCircle2, 
  Image as ImageIcon,
  Paperclip,
  Download,
  CheckCheck,
  Search,
  MessageSquare,
  ChevronRight,
  Phone,
  Check
} from 'lucide-react';
import { ScreenId, ChatMessage, Provider, Conversation } from '../../types';
import { INITIAL_CHAT_MESSAGES, INITIAL_CONVERSATIONS, INITIAL_PROVIDERS } from '../../data/mockData';

interface ChatScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onBack?: () => void;
  provider?: Provider;
  initialConversationId?: string;
}

export const ChatScreen: React.FC<ChatScreenProps> = ({
  onNavigate,
  onBack,
  provider = INITIAL_PROVIDERS[0],
  initialConversationId
}) => {
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(
    initialConversationId || 'conv-mamadou'
  );
  const [showInboxList, setShowInboxList] = useState<boolean>(!initialConversationId && false);
  const [inboxSearch, setInboxSearch] = useState('');
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuoteAcceptedToast, setShowQuoteAcceptedToast] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConv = conversations.find(c => c.id === activeConversationId) || conversations[0];
  const currentProvider = activeConv ? activeConv.provider : provider;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeConv?.messages, isTyping]);

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || !activeConv) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: 'user',
      text: inputText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...activeConv.messages, newMsg];
    setConversations(prev => prev.map(c => 
      c.id === activeConv.id 
        ? { ...c, messages: updatedMessages, lastMessage: newMsg.text || '', lastMessageTime: 'À l\'instant' }
        : c
    ));
    setInputText('');

    // Simulate smart auto-reply
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const replies = [
        "Bien reçu ! J'apporte tout le matériel et les pièces de rechange nécessaires.",
        "Parfait, je serai chez vous à l'heure convenue avec mon équipement.",
        "C'est bien noté, j'ai réservé le créneau sur mon planning d'intervention.",
        "Merci pour ces précisions, je m'occupe de régler le problème efficacement !"
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];
      const replyMsg: ChatMessage = {
        id: `msg-reply-${Date.now()}`,
        senderId: 'provider',
        text: randomReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setConversations(prev => prev.map(c => 
        c.id === activeConv.id 
          ? { ...c, messages: [...c.messages, replyMsg], lastMessage: randomReply, lastMessageTime: 'À l\'instant' }
          : c
      ));
    }, 1400);
  };

  const handleAttachPhoto = () => {
    if (!activeConv) return;
    const photoMsg: ChatMessage = {
      id: `msg-photo-${Date.now()}`,
      senderId: 'user',
      image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=600&auto=format&fit=crop&q=80',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setConversations(prev => prev.map(c => 
      c.id === activeConv.id 
        ? { ...c, messages: [...c.messages, photoMsg], lastMessage: '📷 Photo envoyée', lastMessageTime: 'À l\'instant' }
        : c
    ));
  };

  const handleAcceptQuote = () => {
    setShowQuoteAcceptedToast(true);
    setTimeout(() => {
      setShowQuoteAcceptedToast(false);
    }, 3000);
  };

  const filteredConversations = conversations.filter(c => 
    c.provider.name.toLowerCase().includes(inboxSearch.toLowerCase()) ||
    c.provider.category.toLowerCase().includes(inboxSearch.toLowerCase()) ||
    c.lastMessage.toLowerCase().includes(inboxSearch.toLowerCase())
  );

  // If showing inbox list mode
  if (showInboxList) {
    return (
      <div className="min-h-full bg-[#F4F6F4] pb-10">
        {/* Inbox Header */}
        <header className="px-4 py-3.5 bg-white border-b border-slate-200/80 sticky top-0 z-20 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3">
            <button
              id="inbox-back-btn"
              type="button"
              onClick={() => onBack ? onBack() : onNavigate('home')}
              aria-label="Retour"
              className="w-9 h-9 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-100 active:scale-95 transition-all"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
            </button>
            <h1 className="text-[18px] font-extrabold text-[#066746] font-heading">
              Messages
            </h1>
          </div>
          <span className="text-[12px] font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
            {conversations.length} discussions
          </span>
        </header>

        {/* Search inside messages */}
        <div className="p-4">
          <div className="relative mb-3">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={inboxSearch}
              onChange={(e) => setInboxSearch(e.target.value)}
              placeholder="Rechercher une conversation..."
              className="w-full bg-white border border-slate-200/80 rounded-2xl pl-10 pr-4 py-2.5 text-[14px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#066746] shadow-2xs transition-all"
            />
          </div>

          {/* Conversations list */}
          <div className="space-y-2.5">
            {filteredConversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => {
                  setActiveConversationId(conv.id);
                  setShowInboxList(false);
                }}
                className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-2xs hover:shadow-xs cursor-pointer transition-all flex items-center gap-3.5"
              >
                <div className="relative flex-shrink-0">
                  <img
                    src={conv.provider.avatar}
                    alt={conv.provider.name}
                    className="w-13 h-13 rounded-full object-cover border border-slate-200"
                  />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-white"></span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-[15px] font-bold text-slate-900 truncate">
                      {conv.provider.name}
                    </h3>
                    <span className="text-[11px] font-medium text-slate-400">
                      {conv.lastMessageTime}
                    </span>
                  </div>

                  <p className="text-[12px] text-[#066746] font-semibold mb-0.5">
                    {conv.provider.category}
                  </p>

                  <p className="text-[13px] text-slate-600 truncate">
                    {conv.lastMessage}
                  </p>
                </div>

                {conv.unreadCount > 0 && (
                  <span className="w-5 h-5 bg-[#066746] text-white text-[11px] font-bold rounded-full flex items-center justify-center">
                    {conv.unreadCount}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Single Chat Thread View
  return (
    <div className="min-h-full bg-[#F4F6F4] flex flex-col justify-between">
      {/* Chat Top Header */}
      <header className="px-4 py-3 bg-white border-b border-slate-200/80 flex items-center justify-between sticky top-0 z-20 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            id="chat-back-btn"
            type="button"
            onClick={() => {
              if (onBack) {
                onBack();
              } else {
                setShowInboxList(true);
              }
            }}
            aria-label="Retour"
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-100 active:scale-95 transition-all"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
          </button>

          <div 
            onClick={() => onNavigate('provider_profile')}
            className="flex items-center gap-2.5 cursor-pointer hover:opacity-90 transition-opacity"
          >
            <div className="relative">
              <img
                src={currentProvider.avatar}
                alt={currentProvider.name}
                className="w-10 h-10 rounded-full object-cover border border-slate-200"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white"></span>
            </div>

            <div>
              <h2 className="text-[15px] font-bold text-slate-900 leading-tight">
                {currentProvider.name}
              </h2>
              <p className="text-[12px] text-[#066746] font-semibold flex items-center gap-1">
                <span>{currentProvider.category}</span>
                <span>•</span>
                <span>En ligne</span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowInboxList(true)}
            aria-label="Toutes les discussions"
            className="text-[12px] font-bold text-[#066746] px-2.5 py-1 rounded-full bg-[#E8F5EE] hover:bg-emerald-100 transition-colors"
          >
            Discussions
          </button>
        </div>
      </header>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 space-y-3.5 overflow-y-auto">
        {/* Date Chip */}
        <div className="flex justify-center my-2">
          <span className="px-3.5 py-1 bg-[#E7EBE7] text-slate-600 text-[12px] font-bold rounded-full">
            Aujourd'hui
          </span>
        </div>

        {activeConv?.messages.map((msg) => {
          if (msg.isStatusBanner) {
            return (
              <div
                key={msg.id}
                className="my-3 p-3.5 bg-[#E8F0E4] border border-[#d2e5ca] rounded-2xl flex items-center justify-between gap-3 text-slate-800 shadow-2xs"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-[#066746] text-white flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <p className="text-[13px] font-semibold leading-tight">
                    {msg.text}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleAcceptQuote}
                  className="px-3 py-1 bg-[#066746] hover:bg-[#05573b] text-white text-[12px] font-bold rounded-xl whitespace-nowrap shadow-xs"
                >
                  Confirmer
                </button>
              </div>
            );
          }

          const isMe = msg.senderId === 'user';

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} max-w-[88%] ${isMe ? 'ml-auto' : 'mr-auto'}`}
            >
              {/* Text Message Bubble */}
              {msg.text && (
                <div
                  className={`p-3.5 rounded-2xl text-[14px] leading-relaxed shadow-2xs ${
                    isMe
                      ? 'bg-[#00A86B] text-white rounded-tr-xs'
                      : 'bg-white text-slate-900 border border-slate-100 rounded-tl-xs'
                  }`}
                >
                  <p>{msg.text}</p>
                </div>
              )}

              {/* Image Bubble */}
              {msg.image && (
                <div className="mt-1 rounded-2xl overflow-hidden border-2 border-white shadow-sm max-w-[260px]">
                  <img
                    src={msg.image}
                    alt="Photo du problème"
                    className="w-full h-44 object-cover"
                  />
                </div>
              )}

              {/* Document / PDF Attachment Bubble */}
              {msg.attachment && (
                <div className="p-3 bg-white rounded-2xl border border-slate-200/90 shadow-2xs flex items-center gap-3 min-w-[220px]">
                  <div className="w-10 h-10 rounded-xl bg-[#FEF4EB] text-[#E57A34] flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-bold text-slate-900 truncate">
                      {msg.attachment.name}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {msg.attachment.size} • {msg.attachment.type}
                    </p>
                  </div>
                  <button 
                    type="button" 
                    aria-label="Télécharger"
                    onClick={handleAcceptQuote}
                    className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Timestamp */}
              <div className="flex items-center gap-1 mt-1 px-1">
                <span className="text-[11px] text-slate-400 font-medium">
                  {msg.timestamp}
                </span>
                {isMe && <CheckCheck className="w-3.5 h-3.5 text-[#00A86B]" />}
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-2xl border border-slate-200 w-fit text-slate-400">
            <span className="text-xs font-semibold text-slate-500">{currentProvider.name.split(' ')[0]} écrit...</span>
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quote Accepted Toast */}
      {showQuoteAcceptedToast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#066746] text-white px-5 py-3 rounded-full text-xs font-bold shadow-xl flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
          <span>Devis validé ! Mission confirmée.</span>
        </div>
      )}

      {/* Bottom Composer Footer */}
      <div className="p-3 bg-white border-t border-slate-200/80 sticky bottom-0 z-20">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          {/* Plus icon for attachments */}
          <button
            id="chat-plus-btn"
            type="button"
            onClick={handleAttachPhoto}
            aria-label="Ajouter une photo"
            className="w-10 h-10 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-100 active:scale-95 transition-all flex-shrink-0"
            title="Joindre une photo"
          >
            <Plus className="w-6 h-6 stroke-[2.2]" />
          </button>

          {/* Input field */}
          <div className="relative flex-1">
            <input
              id="chat-input-field"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Écrire un message..."
              className="w-full bg-[#F3F5F3] text-slate-900 text-[14px] px-4 py-2.5 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#066746] focus:bg-white transition-all pr-9"
            />
            <button
              type="button"
              aria-label="Enregistrer un message vocal"
              onClick={() => {
                setInputText("🎤 [Note vocale 0:14]");
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
            >
              <Mic className="w-4 h-4" />
            </button>
          </div>

          {/* Green Send Circle Button */}
          <button
            id="chat-send-btn"
            type="submit"
            aria-label="Envoyer"
            className="w-10 h-10 rounded-full bg-[#066746] hover:bg-[#05573b] active:scale-95 text-white flex items-center justify-center shadow-xs transition-all flex-shrink-0"
          >
            <Send className="w-4 h-4 fill-white -rotate-12 translate-x-0.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
