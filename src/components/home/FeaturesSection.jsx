export default function FeaturesSection() {
  return (
    <div className="grid md:grid-cols-3 gap-8 py-12 mb-12 border-t border-gray-200 font-noto">
      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="w-12 h-12 bg-green-50 text-[#107C41] rounded-lg flex items-center justify-center mb-6">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
        <h3 className="text-xl font-bold mb-3">หาเครื่องมือที่เหมาะสม</h3>
        <p className="text-gray-600">ค้นหาเครื่องมือและสูตรที่ตรงกับปัญหาที่คุณกำลังเผชิญ เพื่อประหยัดเวลาทำงาน</p>
      </div>
      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="w-12 h-12 bg-gray-50 text-gray-900 rounded-lg flex items-center justify-center mb-6">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
        </div>
        <h3 className="text-xl font-bold mb-3">เรียนรู้วิธีใช้งาน</h3>
        <p className="text-gray-600">บทความและวิดีโอสอนแบบ Step-by-step เข้าใจง่าย นำไปใช้ได้จริงทันที</p>
      </div>
      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="w-12 h-12 bg-gray-900 text-white rounded-lg flex items-center justify-center mb-6">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </div>
        <h3 className="text-xl font-bold mb-3">ทดลองใช้งาน</h3>
        <p className="text-gray-600">มี Playground ให้ทดลองสูตรและเครื่องมือต่างๆ บนเว็บก่อนนำไปใช้กับงานจริง</p>
      </div>
    </div>
  )
}
