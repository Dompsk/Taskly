import { Link } from 'react-router-dom'
import Navbar from './Navbar'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="shrink-0 flex items-center hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-[#107C41] rounded flex items-center justify-center text-white font-bold text-xl mr-2">
              X
            </div>
            <span className="font-bold text-xl tracking-tight text-[#107C41]">
              Excel<span className="text-[#1A73E8]">Sheet.</span>
            </span>
          </Link>
          
          <div className="hidden md:flex flex-1 max-w-md mx-8 font-noto">
            <div className="w-full relative">
              <input 
                type="text" 
                placeholder="ค้นหาเครื่องมือ, สูตร, หรือบทความ..." 
                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:border-[#107C41] focus:ring-1 focus:ring-[#107C41] text-sm"
              />
              <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <Navbar />
          </div>
        </div>
      </div>
    </header>
  )
}
