import { useState, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import { toolSections as excelSections, toolGroups as excelGroups, sheetSections, sheetGroups } from '../data/toolSections'
import { useMarkdownSection } from '../hooks/useMarkdownSection'
import MacCodeBlock from '../components/ui/MacCodeBlock'

// Platform toggle
const platforms = [
  { id: 'excel', label: '🟢 Excel', color: '#107C41', bg: 'bg-[#107C41]', text: 'text-[#107C41]' },
  { id: 'sheet', label: '🔵 Google Sheets', color: '#1A73E8', bg: 'bg-[#1A73E8]', text: 'text-[#1A73E8]' },
]

// เนื้อหาแต่ละ section จะ render ผ่าน sub-component นี้
function ContentPanel({ sectionId, platform }) {
  const markdown = useMarkdownSection(sectionId, platform)
  const isSheet = platform === 'sheet'

  // Custom renderer: แปลง ```lang\n...``` เป็น <MacCodeBlock>
  const markdownComponents = {
    pre({ children }) {
      // ดึง code text และ language จาก children
      const codeEl = children?.props
      const rawCode = codeEl?.children ?? ''
      const language = codeEl?.className?.replace('language-', '') ?? 'text'
      const code = typeof rawCode === 'string' ? rawCode.trimEnd() : ''
      return <MacCodeBlock code={code} language={language} platform={platform} />
    },
    // inline code → pill สไตล์
    code({ inline, children }) {
      if (inline) {
        return (
          <code className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded-md text-xs font-mono border border-gray-200">
            {children}
          </code>
        )
      }
      return <code>{children}</code>
    },
  }

  return (
    <div className={`prose prose-sm max-w-none font-noto
      prose-headings:font-bold prose-headings:text-gray-900
      prose-h1:text-2xl prose-h1:border-b prose-h1:border-gray-200 prose-h1:pb-3 prose-h1:mb-4
      prose-h2:text-lg ${isSheet ? 'prose-h2:text-[#1A73E8]' : 'prose-h2:text-[#107C41]'} prose-h2:mt-6 prose-h2:mb-2
      prose-h3:text-base prose-h3:text-gray-700
      prose-pre:!p-0 prose-pre:!m-0 prose-pre:!bg-transparent
      ${isSheet ? 'prose-blockquote:border-l-[#1A73E8] prose-blockquote:bg-blue-50' : 'prose-blockquote:border-l-[#107C41] prose-blockquote:bg-green-50'} 
      prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r-xl
      prose-li:text-gray-700 prose-p:text-gray-700 prose-p:leading-relaxed
    `}>
      <ReactMarkdown components={markdownComponents}>{markdown}</ReactMarkdown>
    </div>
  )
}

export default function ToolsPage() {
  const [activePlatform, setActivePlatform] = useState('excel')
  const [activeSection, setActiveSection] = useState('basic')
  const [searchQuery, setSearchQuery] = useState('')

  // เปลี่ยนชุดข้อมูลหมวดหมู่ตาม Platform
  const currentDataSections = activePlatform === 'sheet' ? sheetSections : excelSections
  const currentDataGroups = activePlatform === 'sheet' ? sheetGroups : excelGroups

  // เมื่อเปลี่ยน Platform ให้รีเซ็ตไปที่ section แรกของ Platform นั้นๆ
  useEffect(() => {
    setActiveSection(currentDataSections[0]?.id || '')
    setSearchQuery('') // Reset การค้นหาเมื่อเปลี่ยนแพลตฟอร์มด้วย
  }, [activePlatform])

  const currentSection = currentDataSections.find(s => s.id === activeSection)

  const filteredSections = currentDataSections.filter(s =>
    s.label.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const isSheet = activePlatform === 'sheet'
  const brandColor = isSheet ? '#1A73E8' : '#107C41'
  const brandBg = isSheet ? 'bg-[#1A73E8]' : 'bg-[#107C41]'
  const brandText = isSheet ? 'text-[#1A73E8]' : 'text-[#107C41]'
  const brandBgLight = isSheet ? 'bg-[#1A73E8]/10' : 'bg-[#107C41]/10'
  const brandBorder = isSheet ? 'border-[#1A73E8]' : 'border-[#107C41]'
  const brandHoverBg = isSheet ? 'hover:bg-[#1A73E8]/5 bg-blue-50' : 'hover:bg-green-50 bg-green-50'

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">

          {/* ── Sidebar ── */}
          <aside className="w-60 shrink-0 flex flex-col gap-3 sticky top-24 self-start">

            {/* Box 1: Search */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-7 h-7 rounded-lg ${brandBgLight} flex items-center justify-center transition-colors`}>
                  <svg className={`w-3.5 h-3.5 ${brandText}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-gray-700 font-noto">ค้นหาหมวดหมู่</span>
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="พิมพ์เพื่อค้นหา..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className={`w-full text-sm rounded-xl px-3 py-2 pl-9 bg-gray-50 border border-gray-200 outline-none focus:border-[${brandColor}] focus:ring-2 focus:ring-[${brandColor}]/10 transition-all font-noto text-gray-700 placeholder-gray-400`}
                />
                <svg className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Box 2: Categories */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-colors">
              <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
                <div className={`w-7 h-7 rounded-lg ${brandBg} flex items-center justify-center transition-colors`}>
                  <span className="text-white text-xs">📚</span>
                </div>
                <span className="text-sm font-semibold text-gray-800 font-noto">หมวดหมู่ทั้งหมด</span>
                <span className="ml-auto text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-noto">
                  {filteredSections.length}
                </span>
              </div>

              <div className="py-2 max-h-[calc(100vh-320px)] overflow-y-auto">
                {currentDataGroups.map(group => {
                  const items = filteredSections.filter(s => s.group === group)
                  if (items.length === 0) return null
                  return (
                    <div key={group} className="mb-1">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-4 pt-3 pb-1 font-noto">
                        {group}
                      </p>
                      {items.map(section => (
                        <button
                          key={section.id}
                          onClick={() => setActiveSection(section.id)}
                          className={`w-full text-left flex items-center gap-2.5 px-4 py-2 text-sm font-noto transition-all duration-150 ${
                            activeSection === section.id
                              ? `${brandHoverBg} ${brandText} font-semibold border-r-2 ${brandBorder}`
                              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                          }`}
                        >
                          <span className="text-base leading-none">{section.icon}</span>
                          <span className="leading-tight">{section.label}</span>
                        </button>
                      ))}
                    </div>
                  )
                })}
              </div>
            </div>
          </aside>

          {/* ── Main Content ── */}
          <div className="flex-1 min-w-0">

            {/* Top Bar: Title + Platform Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{currentSection?.icon}</span>
                  <h1 className="text-xl font-bold text-gray-900 font-noto">
                    {currentSection?.label}
                  </h1>
                </div>
                <p className="text-xs text-gray-400 mt-0.5 font-noto ml-9">
                  {isSheet ? 'Google Sheets Complete Reference — คู่มืออ้างอิงฉบับสมบูรณ์' : 'Excel Complete Reference — คู่มืออ้างอิงฉบับสมบูรณ์'}
                </p>
              </div>

              {/* Platform Toggle */}
              <div className="flex items-center gap-1 bg-white border border-gray-200 p-1 rounded-full shadow-sm font-noto">
                {platforms.map(p => (
                  <button
                    key={p.id}
                    onClick={() => setActivePlatform(p.id)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                      activePlatform === p.id
                        ? `${p.bg} text-white shadow-sm`
                        : 'text-gray-500 hover:text-gray-800'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content Card */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
              <ContentPanel key={`${activePlatform}-${activeSection}`} sectionId={activeSection} platform={activePlatform} />
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

