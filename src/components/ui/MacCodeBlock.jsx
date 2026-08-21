import { useState, useEffect, useRef } from 'react'

// ภาษาที่ถือว่าเป็น "สูตร" → มี drawer แก้ไขได้
const FORMULA_LANGS = ['excel', 'dax', 'sql', 'javascript', 'js', 'vba']

// ─── Description Box (text/plain) — ไม่มี Drawer ───
function DescriptionBox({ code }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  // Parse บรรทัดให้รู้จัก Keyboard Shortcuts และ Symbols
  const parseLine = (line) => {
    const trimmed = line.trimStart()
    
    // Pattern 1: Keyboard shortcuts (e.g., "Ctrl + S Save", "Alt + = Auto Sum")
    const shortcutMatch = trimmed.match(/^((?:(?:Ctrl|Alt|Shift|Cmd|Mac|Win)\s*\+\s*)+(?:[a-zA-Z0-9]|F\d{1,2}|Enter|Space|Tab|Esc|Arrow|Up|Down|Left|Right|PgUp|PgDn|Page Up|Page Down|Home|End|Click|[^a-zA-Z0-9\s]+))\s+(.*)/i)
    
    if (shortcutMatch) {
      return { key: shortcutMatch[1].trim(), desc: shortcutMatch[2].trim(), type: 'shortcut' }
    }
    
    // Pattern 2: Single keys or Symbols (e.g., "F4 Repeat", "+ บวก")
    const spaceIdx = trimmed.search(/\s/)
    if (spaceIdx > -1) {
      const firstWord = trimmed.slice(0, spaceIdx)
      const isShortcutWord = /^(?:Ctrl|Alt|Shift|Cmd|Mac|Win|F\d{1,2}|Enter|Esc|Space|Tab)$/i.test(firstWord)
      if (isShortcutWord || firstWord.length <= 10) {
        return { 
          key: firstWord, 
          desc: trimmed.slice(spaceIdx).trim(), 
          type: isShortcutWord ? 'shortcut' : 'symbol' 
        }
      }
    }
    
    return { key: trimmed, desc: '', type: 'text' }
  }

  const lines = code
    .split('\n')
    .map(l => l.trimEnd())
    .filter(l => l.length > 0)

  const parsedLines = lines.map(parseLine)

  // ตรวจว่าทุกบรรทัดเป็น pattern shortcut หรือ symbol
  const isTableLike = parsedLines.length > 1 && parsedLines.every(p => p.type !== 'text' && p.desc.length > 0)

  return (
    <div className="rounded-2xl my-4 bg-white border border-gray-200 overflow-hidden shadow-sm">

      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-[0.12em] font-noto">
            คำอธิบาย
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-[11px] text-gray-400 hover:text-gray-600 transition-colors px-2 py-1 rounded-lg hover:bg-gray-100"
        >
          {copied ? (
            <><svg className="w-3.5 h-3.5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg><span className="text-green-600">Copied</span></>
          ) : (
            <><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg><span>Copy</span></>
          )}
        </button>
      </div>

      {/* Content */}
      {isTableLike ? (
        // ── Table layout สำหรับ key-value (Shortcuts & Symbols) ──
        <div className="divide-y divide-gray-50">
          {parsedLines.map((p, i) => (
            <div
              key={i}
              className="flex items-start gap-4 px-5 py-3 hover:bg-gray-50/80 transition-colors"
            >
              {/* Key Column */}
              <div className="shrink-0 min-w-[5rem] max-w-[14rem] flex flex-wrap items-center gap-1.5 pt-0.5">
                {p.type === 'shortcut' ? (
                  // แยกด้วย + และ render เป็นปุ่มคีย์บอร์ด
                  p.key.split('+').map((k, idx, arr) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <span className="inline-flex items-center justify-center min-w-[2rem] px-2 py-1
                        bg-white text-gray-700 text-[11px] font-bold font-sans rounded-md
                        border border-gray-300 shadow-[0_2px_0_rgba(0,0,0,0.06)] leading-none uppercase">
                        {k.trim()}
                      </span>
                      {idx < arr.length - 1 && <span className="text-gray-400 text-[10px] font-bold">+</span>}
                    </div>
                  ))
                ) : (
                  // Symbol ปกติ
                  <div className="flex justify-start">
                    <span className="shrink-0 inline-flex items-center justify-center min-w-[2rem] px-2 py-1
                      bg-[#107C41]/8 text-[#107C41] text-[13px] font-bold font-mono rounded-lg
                      border border-[#107C41]/15 leading-none whitespace-nowrap">
                      {p.key}
                    </span>
                  </div>
                )}
              </div>
              {/* Divider dot */}
              <div className="w-1 h-1 rounded-full bg-gray-200 shrink-0 mt-2.5" />
              {/* Description */}
              <span className="text-sm text-gray-700 font-noto leading-relaxed">
                {p.desc}
              </span>
            </div>
          ))}
        </div>
      ) : (
        // ── Plain text layout ──
        <div className="px-5 py-4">
          {lines.map((line, i) => (
            <p
              key={i}
              className={`text-sm text-gray-700 font-noto leading-[1.9] ${
                line.startsWith('#') || line.startsWith('**')
                  ? 'font-semibold text-gray-800 mt-2'
                  : ''
              }`}
            >
              {line}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}

/**
 * MacCodeBlock — macOS-style code window
 * - language = excel/dax/sql/vba → interactive + edit drawer
 * - language = text/plain → DescriptionBox เรียบๆ ไม่มี drawer
 */
export default function MacCodeBlock({ code = '', language = 'excel', title, platform = 'excel' }) {
  const isFormula = FORMULA_LANGS.includes(language?.toLowerCase())

  // ── Hooks ทั้งหมดต้องอยู่ก่อน conditional render ──
  const [copied, setCopied]         = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editCode, setEditCode]     = useState(code)
  const [editCopied, setEditCopied] = useState(false)
  const textareaRef = useRef(null)

  useEffect(() => {
    if (drawerOpen && textareaRef.current) {
      textareaRef.current.focus()
      const len = textareaRef.current.value.length
      textareaRef.current.setSelectionRange(len, len)
    }
  }, [drawerOpen])

  useEffect(() => { setEditCode(code) }, [code])

  // ── Handlers ──
  const handleCopy = (e) => {
    e.stopPropagation()
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }
  const handleEditCopy = () => {
    navigator.clipboard.writeText(editCode).then(() => {
      setEditCopied(true)
      setTimeout(() => setEditCopied(false), 2000)
    })
  }
  const handleReset = () => setEditCode(code)

  // ── ถ้าไม่ใช่สูตร → render Description Box เรียบๆ ──
  if (!isFormula) {
    return <DescriptionBox code={code} />
  }

  const isSheet = platform === 'sheet'

  // Map language → label + color
  const langLabel = {
    excel:      { 
      text: isSheet ? 'Google Sheets' : 'Excel',      
      color: isSheet ? 'bg-[#1A73E8]/20 text-[#1A73E8]' : 'bg-[#107C41]/20 text-[#107C41]' 
    },
    text:       { text: 'Text',       color: 'bg-gray-500/20 text-gray-300'   },
    javascript: { text: 'JavaScript', color: 'bg-yellow-500/20 text-yellow-300' },
    dax:        { text: 'DAX',        color: 'bg-purple-500/20 text-purple-300' },
    sql:        { text: 'SQL',        color: 'bg-blue-500/20 text-blue-300'   },
  }
  const lang = langLabel[language?.toLowerCase()] ?? langLabel.text

  return (
    <>
      {/* ── Code Block ── */}
      <div
        onClick={() => setDrawerOpen(true)}
        title="คลิกเพื่อแก้ไขสูตร"
        className={`group rounded-2xl overflow-hidden shadow-lg my-4 bg-[#0d1117] border border-white/10
          cursor-pointer transition-all duration-200
          ${isSheet 
            ? 'hover:border-[#1A73E8]/60 hover:shadow-[0_0_0_2px_rgba(26,115,232,0.25)]' 
            : 'hover:border-[#107C41]/60 hover:shadow-[0_0_0_2px_rgba(16,124,65,0.25)]'}`}
      >
        {/* Title Bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-[#161b22] border-b border-white/10">
          <div className="flex items-center gap-1.5 mr-2">
            <div className="w-3 h-3 rounded-full bg-[#FF5F56] shadow-sm shadow-red-900/50" />
            <div className="w-3 h-3 rounded-full bg-[#FFBD2E] shadow-sm shadow-yellow-900/50" />
            <div className="w-3 h-3 rounded-full bg-[#27C93F] shadow-sm shadow-green-900/50" />
          </div>
          <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md ${lang.color}`}>
            {lang.text}
          </span>
          {title && <span className="text-[11px] text-gray-500 truncate">{title}</span>}

          <div className="ml-auto flex items-center gap-2">
            {/* Edit hint */}
            <span className="text-[10px] text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              แก้ไข
            </span>
            {/* Copy button */}
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-gray-200 transition-colors px-2 py-1 rounded-lg hover:bg-white/10"
            >
              {copied ? (
                <><svg className="w-3.5 h-3.5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg><span className="text-green-400">Copied!</span></>
              ) : (
                <><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg><span>Copy</span></>
              )}
            </button>
          </div>
        </div>

        {/* Code Body */}
        <div className="px-5 py-4 overflow-x-auto">
          <pre className="!m-0 !p-0 !bg-transparent !text-[13px] !leading-relaxed font-mono">
            <code className="text-gray-100 whitespace-pre">{code}</code>
          </pre>
        </div>
      </div>

      {/* ── Edit Drawer (Slide from Right) ── */}
      {/* Backdrop */}
      <div
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 bg-black/30 z-40 transition-opacity duration-300 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#0f1117] z-50
          flex flex-col transition-transform duration-300 ease-out ${
          drawerOpen
            ? 'translate-x-0 shadow-[-8px_0_40px_rgba(0,0,0,0.6)] border-l border-white/[0.08]'
            : 'translate-x-full'
        }`}
        style={{ WebkitFontSmoothing: 'antialiased', MozOsxFontSmoothing: 'grayscale' }}
      >
        {/* Drawer Header */}
        <div className="flex items-center gap-3 px-5 py-3.5 bg-[#13161d] border-b border-white/[0.08] shrink-0">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#FF5F56] cursor-pointer hover:brightness-125 transition-all" onClick={() => setDrawerOpen(false)} title="ปิด" />
            <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
            <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
          </div>
          <span className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg ${lang.color}`}>
            {lang.text}
          </span>
          <span className="text-sm font-semibold text-gray-200 font-noto tracking-tight">แก้ไขสูตร</span>
          <button
            onClick={() => setDrawerOpen(false)}
            className="ml-auto text-gray-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/10"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 flex flex-col p-5 gap-4 overflow-auto bg-[#0f1117]">
          {/* Label */}
          <p className="text-xs font-medium text-gray-400 font-noto">
            ✏️ แก้ไขสูตรตามต้องการ แล้วกด Copy เพื่อนำไปใช้งาน
          </p>

          {/* Editable Code Area */}
          <div className="flex-1 rounded-xl bg-[#13161d] border border-white/[0.1] overflow-hidden flex flex-col">
            <div className="px-4 py-2 border-b border-white/[0.08] flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#107C41]" />
              <span className="text-xs font-semibold text-gray-400 font-noto tracking-wide">สูตรที่แก้ไขได้</span>
            </div>
            <textarea
              ref={textareaRef}
              value={editCode}
              onChange={e => setEditCode(e.target.value)}
              spellCheck={false}
              className="flex-1 bg-transparent text-[#7ee787] font-mono text-[15px] p-4 resize-none
                outline-none border-none leading-[1.8] min-h-[220px]
                placeholder-gray-700 selection:bg-[#107C41]/30"
              placeholder="พิมพ์สูตรของคุณที่นี่..."
            />
          </div>

          {/* Live Preview */}
          {editCode !== code && (
            <div className="rounded-xl bg-[#1c1f28] border border-amber-400/20 p-4">
              <p className="text-xs font-semibold text-amber-400/80 mb-2.5 font-noto">⚡ สูตรที่แก้ไขแล้ว</p>
              <pre className="text-amber-200 font-mono text-[14px] whitespace-pre-wrap break-all leading-relaxed">
                {editCode}
              </pre>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="px-5 py-4 bg-[#13161d] border-t border-white/[0.08] shrink-0 flex items-center gap-3 font-noto">
          <button
            onClick={handleReset}
            disabled={editCode === code}
            className="px-4 py-2.5 rounded-xl text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10
              transition-all disabled:opacity-25 disabled:cursor-not-allowed border border-white/[0.12]"
          >
            รีเซ็ต
          </button>
          <button
            onClick={handleEditCopy}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-[15px] font-semibold
              transition-all duration-200 tracking-tight ${
              editCopied
                ? 'bg-green-500 text-white'
                : 'bg-[#107C41] hover:bg-[#0e6b37] text-white'
            }`}
          >
            {editCopied ? (
              <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>คัดลอกแล้ว!</>
            ) : (
              <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>Copy สูตรใหม่</>
            )}
          </button>
        </div>
      </div>
    </>
  )
}

