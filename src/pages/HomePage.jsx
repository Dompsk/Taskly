import { useState } from 'react'
import { categories, tools } from '../data/mockData'
import CategoryNav from '../components/layout/CategoryNav'
import HeroSection from '../components/home/HeroSection'
import FeaturesSection from '../components/home/FeaturesSection'
import PopularToolsSection from '../components/home/PopularToolsSection'

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('all')
  const filteredTools = activeTab === 'all' ? tools : tools.filter(t => t.category === activeTab)

  return (
    <>
      <CategoryNav categories={categories} activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <HeroSection />
        <FeaturesSection />
        <PopularToolsSection filteredTools={filteredTools} />
      </main>
    </>
  )
}
