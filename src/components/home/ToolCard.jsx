import { categories } from '../../data/mockData'

export default function ToolCard({ tool }) {
  return (
    <div className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-[#107C41] hover:shadow-md transition-all flex flex-col h-full cursor-pointer font-noto">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            {categories.find(c => c.id === tool.category)?.name}
          </span>
          <button className="text-gray-400 hover:text-[#107C41] cursor-pointer">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          </button>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#107C41] transition-colors">{tool.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{tool.desc}</p>
      </div>
      <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-between items-center mt-auto">
        <span className="text-sm font-medium text-gray-500 group-hover:text-[#107C41] transition-colors">ลองใช้งานเลย</span>
        <svg className="w-4 h-4 text-gray-400 group-hover:text-[#107C41] transform group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
      </div>
    </div>
  )
}
