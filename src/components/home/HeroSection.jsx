export default function HeroSection() {
  return (
    <div className="text-center py-16 md:py-24 max-w-3xl mx-auto">
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
        ยกระดับการทำงานบน <span className="text-[#107C41]">Excel</span> ของคุณ
      </h1>
      <p className="text-lg md:text-xl text-gray-600 mb-10">
        ค้นหาเครื่องมือ เรียนรู้วิธีใช้ และทดลองทำได้ในที่เดียว เพื่อให้การจัดการข้อมูลของคุณง่ายและรวดเร็วขึ้น
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4 font-noto">
        <button className="bg-[#107C41] text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-green-700 transition-colors shadow-sm cursor-pointer">
          เริ่มสำรวจเครื่องมือ
        </button>
        <button className="bg-white text-gray-900 border border-gray-300 px-8 py-3 rounded-lg text-lg font-medium hover:bg-gray-50 transition-colors shadow-sm cursor-pointer">
          ดูบทเรียนล่าสุด
        </button>
      </div>
    </div>
  )
}
