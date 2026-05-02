"use client";

import React, { useMemo } from "react";
import type { UIMessage } from "@ai-sdk/react";
import { User } from "lucide-react";

interface ChatBubbleProps {
  message: UIMessage;
}

export default function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === "user";

  // Extract text content from parts (AI SDK v6 format)
  const rawContent = useMemo(() => {
    if (message.parts) {
      return message.parts
        .filter((part): part is { type: "text"; text: string } => part.type === "text")
        .map((part) => part.text)
        .join("");
    }
    return "";
  }, [message.parts]);

  // Remove excitement tag for display
  const displayContent = useMemo(() => {
    return rawContent.replace(/\[EXCITEMENT:\s*\d+\/10\]/gi, "").trim();
  }, [rawContent]);

  // Rich markdown formatting for AI responses
  const formattedContent = useMemo(() => {
    if (isUser) {
      // User messages: simple escape, no formatting needed
      return displayContent
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\n/g, "<br />");
    }

    let html = displayContent;
    // Escape existing HTML
    html = html.replace(/</g, "&lt;").replace(/>/g, "&gt;");

    // Headers (## and ###)
    html = html.replace(
      /^### (.+)$/gm,
      '<h4 class="text-white font-bold text-xs uppercase tracking-wider mt-3 mb-1 flex items-center gap-1.5">$1</h4>'
    );
    html = html.replace(
      /^## (.+)$/gm,
      '<h3 class="text-white font-bold text-sm mt-3 mb-1.5">$1</h3>'
    );

    // Bold
    html = html.replace(
      /\*\*(.*?)\*\*/g,
      '<strong class="text-white font-semibold">$1</strong>'
    );

    // Inline code
    html = html.replace(
      /`([^`]+)`/g,
      '<code class="px-1.5 py-0.5 rounded bg-white/[0.06] text-emerald-300 text-[11px] font-mono">$1</code>'
    );

    // Numbered lists
    html = html.replace(
      /^(\d+)\. (.+)$/gm,
      '<div class="flex gap-2 items-start my-0.5"><span class="text-emerald-400/70 font-bold text-[11px] mt-0.5 min-w-[16px]">$1.</span><span>$2</span></div>'
    );

    // Bullet points
    html = html.replace(
      /^- (.+)$/gm,
      '<div class="flex gap-2 items-start my-0.5"><span class="text-emerald-400 mt-1 text-[8px]">●</span><span>$1</span></div>'
    );

    // Horizontal separators
    html = html.replace(/^---$/gm, '<hr class="border-white/[0.06] my-2" />');

    // Double newlines → paragraph breaks
    html = html.replace(/\n\n/g, '<div class="h-2.5"></div>');

    // Single newlines → line breaks
    html = html.replace(/\n/g, "<br />");

    return html;
  }, [displayContent, isUser]);

  // Stable timestamp derived from message id (avoids hydration mismatch)
  const timestamp = useMemo(() => {
    // Message IDs in AI SDK often contain timestamps; fallback gracefully
    try {
      const idNum = parseInt(message.id.replace(/\D/g, "").slice(-10));
      if (idNum) {
        const date = new Date(idNum);
        if (!isNaN(date.getTime())) {
          const hours = date.getHours();
          const mins = date.getMinutes().toString().padStart(2, "0");
          const ampm = hours >= 12 ? "pm" : "am";
          const h12 = hours % 12 || 12;
          return `${h12}:${mins} ${ampm}`;
        }
      }
    } catch { /* ignore */ }
    return "";
  }, [message.id]);

  return (
    <div
      className={`flex gap-3 py-2 px-2 rounded-2xl transition-all duration-300 ${
        isUser ? "flex-row-reverse" : ""
      } group hover:bg-white/[0.015] animate-message-in`}
      suppressHydrationWarning
    >
      {/* Avatar */}
      <div className="flex-shrink-0 mt-0.5">
        {isUser ? (
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 ring-2 ring-blue-500/10">
            <User size={14} className="text-white" />
          </div>
        ) : (
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-base shadow-lg shadow-emerald-500/20 ring-2 ring-emerald-500/10">
            🏏
          </div>
        )}
      </div>

      {/* Message Content */}
      <div className={`max-w-[85%] md:max-w-[75%] ${isUser ? "text-right" : ""}`}>
        <div className={`flex items-center gap-2 mb-1 ${isUser ? "justify-end" : ""}`}>
          <p
            className={`text-[10px] font-bold uppercase tracking-wider ${
              isUser ? "text-blue-400/50" : "text-emerald-400/50"
            }`}
          >
            {isUser ? "You" : "ChatIPL"}
          </p>
          <span
            className="text-[9px] text-white/15 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            suppressHydrationWarning
          >
            {timestamp}
          </span>
        </div>
        <div
          className={`inline-block px-4 py-3 text-sm leading-relaxed transition-all duration-200 ${
            isUser
              ? "bg-gradient-to-br from-blue-500/20 to-indigo-500/15 border border-blue-500/15 text-white/90 rounded-2xl rounded-tr-md shadow-lg shadow-blue-500/5"
              : "bg-white/[0.04] border border-white/[0.06] text-white/80 rounded-2xl rounded-tl-md hover:bg-white/[0.05] hover:border-white/[0.08] shadow-lg shadow-black/10"
          }`}
          dangerouslySetInnerHTML={{ __html: formattedContent }}
        />
      </div>
    </div>
  );
}
