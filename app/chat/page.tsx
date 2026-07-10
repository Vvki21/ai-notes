"use client";

import { useState, useRef, useCallback, useEffect } from "react";

const PEN_COLORS = [
  { name: "Black", value: "#000000" },
  { name: "Gray", value: "#888888" },
  { name: "Red", value: "#e03e3e" },
  { name: "Orange", value: "#d9730d" },
  { name: "Green", value: "#0f7b6c" },
  { name: "Blue", value: "#0b6e99" },
  { name: "Purple", value: "#6940a5" },
];

type NotesMode = "float" | "right" | "bottom";

const AI_MESSAGES = [
  { id: "1", role: "assistant" as const, content: "Brand consistency is more than just using the same logo everywhere. It's about creating a cohesive experience that resonates with your audience across every touchpoint — from your website to your social media, from your packaging to your customer service interactions." },
  { id: "2", role: "assistant" as const, content: "When building a design system, start with your foundational tokens: colors, typography, spacing, and elevation. These atomic elements become the building blocks for every component in your library. Think of them as your brand's DNA." },
  { id: "3", role: "assistant" as const, content: "The key to effective visual hierarchy is contrast. Use size, weight, color, and whitespace strategically to guide the user's eye through your content. Remember: if everything is important, nothing is important." },
  { id: "4", role: "assistant" as const, content: "Color psychology plays a crucial role in brand perception. Warm tones like orange convey energy and enthusiasm, while cooler tones suggest trust and reliability. Your palette should align with the emotions you want your brand to evoke." },
  { id: "5", role: "assistant" as const, content: "Typography is the voice of your visual design. A well-chosen typeface communicates personality before a single word is read. Consider how your font choices reflect your brand's character — modern vs traditional, playful vs serious, approachable vs authoritative." },
];

const USER_MESSAGES = [
  { id: "u1", role: "user" as const, content: "Tell me about brand consistency" },
  { id: "u2", role: "user" as const, content: "How should I approach building a design system?" },
  { id: "u3", role: "user" as const, content: "What about visual hierarchy?" },
  { id: "u4", role: "user" as const, content: "How does color affect brand perception?" },
  { id: "u5", role: "user" as const, content: "What role does typography play?" },
];

function buildConversation() {
  const msgs: { id: string; role: "user" | "assistant"; content: string }[] = [];
  for (let i = 0; i < USER_MESSAGES.length; i++) {
    msgs.push(USER_MESSAGES[i]);
    msgs.push(AI_MESSAGES[i]);
  }
  return msgs;
}

function ModeIcon({ mode, active }: { mode: NotesMode; active: boolean }) {
  const color = active ? "rgba(0,0,0,0.7)" : "rgba(0,0,0,0.25)";
  if (mode === "float") return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="3" y="3" width="8" height="8" rx="2" stroke={color} strokeWidth="1.5" />
    </svg>
  );
  if (mode === "right") return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="1" y="1" width="12" height="12" rx="2" stroke={color} strokeWidth="1.5" />
      <line x1="8" y1="1" x2="8" y2="13" stroke={color} strokeWidth="1.5" />
    </svg>
  );
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="1" y="1" width="12" height="12" rx="2" stroke={color} strokeWidth="1.5" />
      <line x1="1" y1="9" x2="13" y2="9" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

export default function ChatPage() {
  const [notesOpen, setNotesOpen] = useState(false);
  const [notesMode, setNotesMode] = useState<NotesMode>("float");
  const [panelAnimKey, setPanelAnimKey] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [penColor, setPenColor] = useState("#000000");
  const [showColorPicker, setShowColorPicker] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);
  const [selectionPopup, setSelectionPopup] = useState<{
    text: string; x: number; y: number; selW: number; selH: number; selX: number; morphed: boolean;
  } | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatAreaRef = useRef<HTMLDivElement>(null);
  const morphTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [floatPos, setFloatPos] = useState({ x: 300, y: 80 });
  const [floatSize, setFloatSize] = useState({ w: 380, h: 480 });
  const [rightRatio, setRightRatio] = useState(0.38);
  const [bottomRatio, setBottomRatio] = useState(0.35);
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);
  const resizeRef = useRef<{ startX: number; startY: number; origW: number; origH: number } | null>(null);
  const dividerRef = useRef<{ start: number; origRatio: number } | null>(null);

  const conversation = buildConversation();

  useEffect(() => {
    const handleSelectionChange = () => {
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed || !selection.toString().trim()) return;
      const text = selection.toString().trim();
      const anchorNode = selection.anchorNode;
      if (!anchorNode) return;
      const bubble = (anchorNode.nodeType === Node.TEXT_NODE ? anchorNode.parentElement : anchorNode as HTMLElement)?.closest("[data-ai-bubble]");
      if (!bubble) return;
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      if (morphTimerRef.current) clearTimeout(morphTimerRef.current);
      setSelectionPopup({ text, x: rect.left + rect.width / 2, y: rect.top - 6, selW: rect.width, selH: rect.height, selX: rect.left, morphed: false });
      morphTimerRef.current = setTimeout(() => {
        setSelectionPopup((prev) => prev ? { ...prev, morphed: true } : null);
      }, 30);
    };
    document.addEventListener("mouseup", handleSelectionChange);
    document.addEventListener("touchend", handleSelectionChange);
    return () => { document.removeEventListener("mouseup", handleSelectionChange); document.removeEventListener("touchend", handleSelectionChange); };
  }, []);

  useEffect(() => {
    const dismiss = () => {
      setTimeout(() => {
        const selection = window.getSelection();
        if (!selection || selection.isCollapsed || !selection.toString().trim()) setSelectionPopup(null);
      }, 0);
    };
    document.addEventListener("selectionchange", dismiss);
    document.addEventListener("mousedown", dismiss);
    return () => { document.removeEventListener("selectionchange", dismiss); document.removeEventListener("mousedown", dismiss); };
  }, []);

  const addToNotes = (text: string) => {
    if (!notesOpen) { setNotesOpen(true); setPanelAnimKey((k) => k + 1); }
    setTimeout(() => {
      const editor = editorRef.current;
      if (!editor) return;
      const block = document.createElement("div");
      block.style.padding = "4px 0";
      block.style.margin = "4px 0";
      block.style.color = "#555";
      block.style.fontSize = "13px";
      block.style.lineHeight = "1.6";
      block.style.overflow = "hidden";
      const chars = text.split("");
      chars.forEach((ch, i) => {
        const span = document.createElement("span");
        span.textContent = ch;
        span.className = "note-char";
        span.style.animationDelay = `${i * 18}ms`;
        block.appendChild(span);
      });
      const spacer = document.createElement("div");
      spacer.innerHTML = "<br>";
      editor.appendChild(block);
      editor.appendChild(spacer);
      editor.scrollTop = editor.scrollHeight;
    }, 50);
    setSelectionPopup(null);
    window.getSelection()?.removeAllRanges();
  };

  const applyColor = (color: string) => {
    setPenColor(color);
    setShowColorPicker(false);
    editorRef.current?.focus();
  };

  const handleDragStart = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    dragRef.current = { startX: e.clientX, startY: e.clientY, origX: floatPos.x, origY: floatPos.y };
    const move = (ev: MouseEvent) => { if (!dragRef.current) return; setFloatPos({ x: dragRef.current.origX + (ev.clientX - dragRef.current.startX), y: dragRef.current.origY + (ev.clientY - dragRef.current.startY) }); };
    const up = () => { dragRef.current = null; window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  }, [floatPos]);

  const handleResizeStart = useCallback((e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    resizeRef.current = { startX: e.clientX, startY: e.clientY, origW: floatSize.w, origH: floatSize.h };
    const move = (ev: MouseEvent) => { if (!resizeRef.current) return; setFloatSize({ w: Math.max(280, resizeRef.current.origW + (ev.clientX - resizeRef.current.startX)), h: Math.max(300, resizeRef.current.origH + (ev.clientY - resizeRef.current.startY)) }); };
    const up = () => { resizeRef.current = null; window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  }, [floatSize]);

  const handleDividerDrag = useCallback((e: React.MouseEvent, direction: "right" | "bottom") => {
    e.preventDefault();
    const startVal = direction === "right" ? e.clientX : e.clientY;
    const origRatio = direction === "right" ? rightRatio : bottomRatio;
    const move = (ev: MouseEvent) => {
      if (direction === "right") {
        const containerWidth = window.innerWidth - 240;
        const delta = (startVal - ev.clientX) / containerWidth;
        setRightRatio(Math.min(0.7, Math.max(0.2, origRatio + delta)));
      } else {
        const containerHeight = window.innerHeight;
        const delta = (startVal - ev.clientY) / containerHeight;
        setBottomRatio(Math.min(0.7, Math.max(0.15, origRatio + delta)));
      }
    };
    const up = () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); document.body.style.cursor = ""; document.body.style.userSelect = ""; };
    document.body.style.cursor = direction === "right" ? "col-resize" : "row-resize";
    document.body.style.userSelect = "none";
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  }, [rightRatio, bottomRatio]);

  const notesTitleBar = (
    <div style={{ ...S.floatTitleBar, cursor: notesMode === "float" ? "grab" : "default" }} onMouseDown={notesMode === "float" ? handleDragStart : undefined}>
      <span style={S.floatTitle}>Notes</span>
      <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
        {(["float", "right", "bottom"] as NotesMode[]).map((m) => (
          <button key={m} title={m} onClick={() => { if (m !== notesMode) { setNotesMode(m); setPanelAnimKey((k) => k + 1); } }} style={{ ...S.modeBtn, background: notesMode === m ? "rgba(0,0,0,0.08)" : "transparent" }}>
            <ModeIcon mode={m} active={notesMode === m} />
          </button>
        ))}
        <div style={{ width: 1, height: 16, background: "rgba(0,0,0,0.08)", margin: "0 4px" }} />
        <button style={{ ...S.modeBtn, background: showColorPicker ? "rgba(0,0,0,0.08)" : "transparent" }} onClick={() => setShowColorPicker(!showColorPicker)} title="Pen color">
          <div style={{ width: 12, height: 12, borderRadius: 50, background: penColor, border: "2px solid #fff", boxShadow: "0 0 0 1px rgba(0,0,0,0.1)" }} />
        </button>
        <button style={S.modeBtn} onClick={() => setNotesOpen(false)}>✕</button>
      </div>
    </div>
  );

  const notesColorBar = showColorPicker ? (
    <div style={S.colorPickerBar}>
      {PEN_COLORS.map((c) => (
        <button key={c.value} title={c.name} onClick={() => applyColor(c.value)} style={{
          width: 20, height: 20, borderRadius: 50, border: penColor === c.value ? "2px solid #000" : "2px solid transparent",
          background: c.value, cursor: "pointer", padding: 0, outline: penColor === c.value ? "2px solid #fff" : "none", outlineOffset: -3,
        }} />
      ))}
    </div>
  ) : null;

  const notesEditor = (
    <div ref={editorRef} contentEditable suppressContentEditableWarning
      style={{ ...S.editorArea, color: penColor, caretColor: penColor }}
      data-placeholder="Start writing..."
      onKeyDown={(e) => { if (e.key === "Tab") { e.preventDefault(); document.execCommand("insertText", false, "    "); } }}
    />
  );

  const notesPanel = (
    <>
      {notesTitleBar}
      {notesColorBar}
      {notesEditor}
    </>
  );

  const isDockedRight = notesOpen && notesMode === "right";
  const isDockedBottom = notesOpen && notesMode === "bottom";
  const isFloat = notesOpen && notesMode === "float";

  const handleOpenNotes = useCallback(() => {
    setNotesOpen((prev) => {
      if (!prev) setPanelAnimKey((k) => k + 1);
      return !prev;
    });
  }, []);

  const mainContent = (
    <>
      {/* Chat area */}
      <div style={{ ...S.chatArea, ...(isDockedBottom ? { flex: 1, minHeight: 0 } : {}) }} ref={chatAreaRef}>
        <div style={S.chatMessages}>
          {conversation.map((msg) => (
            <div key={msg.id} style={{ ...S.messageRow, justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
              <div style={msg.role === "user" ? S.userBubble : S.aiBubble} {...(msg.role === "assistant" ? { "data-ai-bubble": true } : {})}>
                {msg.content}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>
      </div>

      {/* Input bar */}
      <div style={{ ...S.inputBar, ...(isDockedRight || isDockedBottom ? { position: "absolute" as const, left: 0, right: 0 } : {}) }}>
        <div style={S.inputContainer}>
          <button style={S.inputInlineBtn} onClick={handleOpenNotes} title="Notes">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          </button>
          <button style={S.inputInlineBtn} title="Add">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
          <input type="text" placeholder="Ask anything..." value={userInput} onChange={(e) => setUserInput(e.target.value)} style={S.input} />
          <button style={S.sendBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );

  return (
    <div style={S.page}>
      {/* Sidebar */}
      <div style={S.sidebar}>
        <div style={S.sidebarTop}>
          <div style={S.sidebarNewChat}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            New chat
          </div>
          <div style={S.sidebarItem}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            Search
          </div>
        </div>
        <div style={S.sidebarNav}>
          <div style={S.sidebarNavItem}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
            Chat
          </div>
          <div style={S.sidebarNavItem} onClick={handleOpenNotes}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
            Notes
          </div>
          <div style={S.sidebarNavItem}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" /></svg>
            Projects
          </div>
          <div style={S.sidebarNavItem}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>
            Library
          </div>
          <div style={S.sidebarNavItem}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
            Settings
          </div>
        </div>
        <div style={S.sidebarSection}>
          <div style={S.sidebarLabel}>Recents</div>
          <div style={S.sidebarChat}>Brand Guidelines Analysis</div>
          <div style={S.sidebarChat}>Design System Planning</div>
          <div style={S.sidebarChat}>UI Component Library</div>
          <div style={S.sidebarChat}>Color Palette Generator</div>
          <div style={S.sidebarChat}>Typography Best Practices</div>
          <div style={S.sidebarChat}>Visual Hierarchy Tips</div>
          <div style={S.sidebarChat}>Logo Design Feedback</div>
        </div>
        <div style={S.sidebarBottom}>
          <div style={S.sidebarUser}><div style={S.sidebarAvatar}>V</div><span>Vicky</span></div>
        </div>
      </div>

      {/* Main area — layout depends on notes mode */}
      {isDockedRight ? (
        <div style={{ flex: 1, display: "flex", flexDirection: "row" as const, height: "100vh", overflow: "hidden", position: "relative" as const }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column" as const, minWidth: 0, overflow: "hidden", position: "relative" as const }}>
            {mainContent}
          </div>
          {/* Divider */}
          <div style={S.dividerV} onMouseDown={(e) => handleDividerDrag(e, "right")} />
          {/* Notes panel */}
          <div key={`right-${panelAnimKey}`} className="panel-enter-right" style={{ width: `${rightRatio * 100}%`, ...S.dockedPanel, borderLeft: "1px solid rgba(0,0,0,0.06)" }}>
            {notesPanel}
          </div>
        </div>
      ) : isDockedBottom ? (
        <div style={{ flex: 1, display: "flex", flexDirection: "column" as const, height: "100vh", overflow: "hidden", position: "relative" as const }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column" as const, minHeight: 0, overflow: "hidden", position: "relative" as const }}>
            {mainContent}
          </div>
          {/* Divider */}
          <div style={S.dividerH} onMouseDown={(e) => handleDividerDrag(e, "bottom")} />
          {/* Notes panel */}
          <div key={`bottom-${panelAnimKey}`} className="panel-enter-bottom" style={{ height: `${bottomRatio * 100}%`, ...S.dockedPanel, borderTop: "1px solid rgba(0,0,0,0.06)" }}>
            {notesPanel}
          </div>
        </div>
      ) : (
        <div style={{ flex: 1, display: "flex", flexDirection: "column" as const, height: "100vh", overflow: "hidden", position: "relative" as const }}>
          {mainContent}
        </div>
      )}

      {/* Selection popup */}
      {selectionPopup && (
        <div style={{
          position: "fixed" as const, zIndex: 50, pointerEvents: selectionPopup.morphed ? "auto" : "none",
          left: selectionPopup.x, top: selectionPopup.y,
          width: selectionPopup.morphed ? 110 : selectionPopup.selW,
          height: selectionPopup.morphed ? 28 : selectionPopup.selH + 2,
          transform: selectionPopup.morphed ? "translate(-50%, -100%)" : "translate(-50%, 0)",
          background: selectionPopup.morphed ? "rgba(0,0,0,0.85)" : "rgba(0,0,0,0.08)",
          backdropFilter: "blur(40px) saturate(1.8)", WebkitBackdropFilter: "blur(40px) saturate(1.8)",
          borderRadius: 50, transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
          display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden",
          boxShadow: selectionPopup.morphed ? "0 8px 32px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.1)" : "none",
        }} onMouseDown={(e) => e.stopPropagation()}>
          <button style={{
            display: "flex", alignItems: "center", gap: 6, border: "none", background: "transparent",
            color: "#fff", fontSize: 10, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" as const,
            fontFamily: "inherit", padding: "4px 10px", opacity: selectionPopup.morphed ? 1 : 0, transition: "opacity 0.25s ease 0.2s",
          }} onClick={() => addToNotes(selectionPopup.text)}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Create Note
          </button>
        </div>
      )}

      {/* Floating Notes */}
      {isFloat && (
        <div key={`float-${panelAnimKey}`} className="panel-enter-float" style={{ ...S.floatingWindow, left: floatPos.x, top: floatPos.y, width: floatSize.w, height: floatSize.h }}>
          {notesPanel}
          <div style={S.resizeHandle} onMouseDown={handleResizeStart}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M10 2L2 10M10 6L6 10M10 10L10 10" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" strokeLinecap="round" /></svg>
          </div>
        </div>
      )}
    </div>
  );
}

const S: Record<string, React.CSSProperties> = {
  page: { minHeight: "100vh", background: "linear-gradient(180deg, #f0ecf5 0%, #f5f0f0 40%, #f5f2ed 100%)", display: "flex", flexDirection: "row", position: "relative", overflow: "hidden", fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro', 'Helvetica Neue', sans-serif" },
  sidebar: { width: 240, height: "100vh", display: "flex", flexDirection: "column" as const, borderRight: "1px solid rgba(0,0,0,0.06)", background: "rgba(255,255,255,0.5)", flexShrink: 0, padding: "12px 8px", position: "sticky" as const, top: 0 },
  sidebarTop: { display: "flex", flexDirection: "column" as const, gap: 2, marginBottom: 20 },
  sidebarNewChat: { display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 50, fontSize: 13, fontWeight: 500, color: "rgba(0,0,0,0.8)", cursor: "default" },
  sidebarItem: { display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 50, fontSize: 13, fontWeight: 400, color: "rgba(0,0,0,0.5)", cursor: "default" },
  sidebarNav: { display: "flex", flexDirection: "column" as const, gap: 2, marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid rgba(0,0,0,0.06)" },
  sidebarNavItem: { display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 8, fontSize: 13, fontWeight: 400, color: "rgba(0,0,0,0.6)", cursor: "pointer", transition: "background 0.15s ease" },
  sidebarSection: { marginBottom: 16 },
  sidebarLabel: { fontSize: 11, fontWeight: 600, color: "rgba(0,0,0,0.35)", textTransform: "uppercase" as const, letterSpacing: "0.05em", padding: "8px 12px 4px" },
  sidebarChat: { padding: "8px 12px", borderRadius: 50, fontSize: 13, color: "rgba(0,0,0,0.55)", cursor: "default", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const },
  sidebarBottom: { marginTop: "auto", borderTop: "1px solid rgba(0,0,0,0.06)", paddingTop: 12 },
  sidebarUser: { display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", fontSize: 13, fontWeight: 500, color: "rgba(0,0,0,0.7)", cursor: "default" },
  sidebarAvatar: { width: 28, height: 28, borderRadius: 50, background: "rgba(0,0,0,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, color: "rgba(0,0,0,0.5)" },

  chatArea: { flex: 1, overflow: "auto", padding: "24px 16px 100px", position: "relative" as const, zIndex: 1, display: "flex", flexDirection: "column" as const },
  chatMessages: { maxWidth: 720, margin: "0 auto", display: "flex", flexDirection: "column" as const, gap: 12, width: "100%" },
  messageRow: { display: "flex" },
  userBubble: { background: "#000", border: "none", borderRadius: 50, padding: "14px 24px", maxWidth: "70%", fontSize: 14, lineHeight: 1.6, color: "#fff", boxShadow: "none" },
  aiBubble: { background: "transparent", border: "none", borderRadius: 0, padding: "12px 24px", maxWidth: "80%", fontSize: 14, lineHeight: 1.7, color: "rgba(0,0,0,0.8)", cursor: "default", boxShadow: "none" },

  inputBar: { position: "fixed" as const, bottom: 0, left: 240, right: 0, padding: "16px", zIndex: 10 },
  inputContainer: { maxWidth: 720, margin: "0 auto", borderRadius: 50, display: "flex", alignItems: "center", padding: "6px 6px 6px 8px", gap: 4, background: "#f5f5f5", border: "1px solid #eee" },
  input: { flex: 1, border: "none", background: "transparent", fontSize: 14, color: "rgba(0,0,0,0.8)", outline: "none", fontFamily: "inherit" },
  inputInlineBtn: { width: 32, height: 32, borderRadius: 50, border: "none", background: "transparent", color: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, transition: "all 0.15s ease", fontFamily: "inherit", position: "relative" as const },
  sendBtn: { width: 40, height: 40, borderRadius: 50, border: "none", background: "#000", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, transition: "transform 0.15s ease" },

  floatingWindow: { position: "fixed" as const, zIndex: 100, background: "rgba(255,255,255,0.35)", backdropFilter: "blur(50px) saturate(1.8)", WebkitBackdropFilter: "blur(50px) saturate(1.8)", border: "1px solid rgba(255,255,255,0.5)", borderRadius: 30, display: "flex", flexDirection: "column" as const, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.08), 0 8px 32px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -1px 0 rgba(255,255,255,0.3)" },
  dockedPanel: { display: "flex", flexDirection: "column" as const, background: "rgba(255,255,255,0.35)", backdropFilter: "blur(50px) saturate(1.8)", WebkitBackdropFilter: "blur(50px) saturate(1.8)", overflow: "hidden", flexShrink: 0 },

  floatTitleBar: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px 10px 16px", borderBottom: "1px solid rgba(0,0,0,0.06)", background: "rgba(255,255,255,0.25)", userSelect: "none" as const, flexShrink: 0 },
  floatTitle: { fontSize: 13, fontWeight: 600, color: "rgba(0,0,0,0.6)" },
  modeBtn: { width: 26, height: 26, borderRadius: 6, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "rgba(0,0,0,0.4)", fontFamily: "inherit", transition: "background 0.15s ease" },

  colorPickerBar: { display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderBottom: "1px solid rgba(0,0,0,0.04)", background: "rgba(255,255,255,0.15)", flexShrink: 0 },
  editorArea: { flex: 1, overflow: "auto", padding: "20px 24px", fontSize: 14, lineHeight: 1.8, outline: "none", fontFamily: "inherit", minHeight: 0, whiteSpace: "pre-wrap" as const, wordBreak: "break-word" as const, background: "transparent" },

  resizeHandle: { position: "absolute" as const, bottom: 8, right: 8, width: 24, height: 24, cursor: "nwse-resize", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.6, borderRadius: 50, background: "rgba(0,0,0,0.04)" },

  dividerV: { width: 6, cursor: "col-resize", background: "transparent", flexShrink: 0, position: "relative" as const, zIndex: 10, transition: "background 0.15s ease" },
  dividerH: { height: 6, cursor: "row-resize", background: "transparent", flexShrink: 0, position: "relative" as const, zIndex: 10, transition: "background 0.15s ease" },
};
