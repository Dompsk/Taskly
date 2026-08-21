import ToolCard from './ToolCard'

export default function PopularToolsSection({ filteredTools }) {
  return (
    <div className="font-noto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">เครื่องมือที่ได้รับความนิยม</h2>
          <p className="text-gray-600">เครื่องมือที่ผู้ใช้งานเรียกใช้บ่อยที่สุด</p>
        </div>
        <a href="#" className="hidden sm:block text-[#107C41] font-medium hover:underline">ดูทั้งหมด &rarr;</a>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
      
      {filteredTools.length === 0 && (
         <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
           <p className="text-gray-500">ไม่พบเครื่องมือในหมวดหมู่นี้</p>
         </div>
      )}
    </div>
  )
}
