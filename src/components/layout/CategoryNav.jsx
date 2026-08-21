export default function CategoryNav({ categories, activeTab, setActiveTab }) {
  return (
    <div className="bg-white border-b border-gray-200 sticky top-16 z-10 overflow-x-auto shadow-sm font-noto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8 h-12 items-center min-w-max">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`text-sm font-medium whitespace-nowrap px-1 py-3 border-b-2 transition-colors ${
                activeTab === cat.id 
                  ? 'border-[#107C41] text-[#107C41]' 
                  : 'border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
