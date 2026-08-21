export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center">
          <div className="w-6 h-6 bg-[#107C41] rounded flex items-center justify-center text-white font-bold text-xs mr-2">
            X
          </div>
          <span className="font-bold text-gray-900">
            Excel<span className="text-[#1A73E8]">Sheet.</span>
          </span>
        </div>
        <p className="text-gray-500 text-sm">© 2026 ExcelSheet. All rights reserved.</p>
        <div className="flex space-x-6">
          <a href="#" className="text-gray-400 hover:text-gray-900">##########</a>
          <a href="#" className="text-gray-400 hover:text-gray-900">##########</a>
        </div>
      </div>
    </footer>
  )
}
