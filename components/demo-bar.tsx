"use client"

import React, { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"
import ScenarioPanel from "@/components/scenario-panel"

const SCENARIOS_KEY = "hb-demo-scenarios"

interface DemoBarProps {
  className?: string
}



/*
 * On the other demos the scenario panel lies over the top of the page. Here the top of the page
 * is the fiction disclosure and the site's own navigation, so the page moves down by the panel's
 * height instead: nothing a visitor must see is ever underneath it.
 */
function PanelSpace({ open }: { open: boolean }) {
  useEffect(() => {
    const root = document.documentElement
    const panel = document.getElementById("hb-demo-scenarios")
    if (!open || !panel) {
      root.style.setProperty("--hb-panel-h", "0px")
      return
    }
    const set = () => root.style.setProperty("--hb-panel-h", `${panel.offsetHeight}px`)
    set()
    const watch = new ResizeObserver(set)
    watch.observe(panel)
    return () => {
      watch.disconnect()
      root.style.setProperty("--hb-panel-h", "0px")
    }
  }, [open])
  return null
}

export default function DemoBar({ className = "" }: DemoBarProps) {
  const [hubUrl, setHubUrl] = useState<string>('https://demo.hoverbot.ai')
  // The scenario panel is open by default and remembers, for this tab, if the visitor closed it.
  const [showScenarios, setShowScenarios] = useState(true)
  useEffect(() => {
    let hidden = false
    try { hidden = sessionStorage.getItem(SCENARIOS_KEY) === 'hidden' } catch {}
    if (hidden) setShowScenarios(false)
  }, [])
  const toggleScenarios = (next: boolean) => {
    setShowScenarios(next)
    setReopened(next)
    try { sessionStorage.setItem(SCENARIOS_KEY, next ? 'shown' : 'hidden') } catch {}
  }
  // Below lg the fixed panel covers a third of the screen, so it folds away on the first real
  // scroll. Not remembered: the next page opens it again. Reopening it from the bar keeps it open.
  const [reopened, setReopened] = useState(false)
  useEffect(() => {
    if (!showScenarios || reopened) return
    const onScroll = () => {
      if (window.innerWidth < 1024 && window.scrollY > 160) setShowScenarios(false)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [showScenarios, reopened])

  useEffect(() => {
    // Get return URL from query params or localStorage
    const urlParams = new URLSearchParams(window.location.search)
    const returnUrl = urlParams.get('return')
    const storedHub = localStorage.getItem('hb_demo_hub')
    
    const finalHubUrl = returnUrl 
      ? decodeURIComponent(returnUrl)
      : storedHub 
      ? storedHub 
      : 'https://demo.hoverbot.ai'
    
    // Store the hub URL in localStorage for future reference
    localStorage.setItem('hb_demo_hub', finalHubUrl)
    setHubUrl(finalHubUrl)
  }, [])

  const handleBackToDemos = () => {
    window.open(hubUrl, '_self')
  }

  return (
    <>
      {/* Demo Bar */}
      <div 
        id="hb-demo-bar" 
        className={`fixed top-0 left-0 right-0 h-11 bg-[#171310] text-[#f4efe8] border-b border-white/10 flex items-center gap-2 sm:gap-3 px-2 sm:px-4 z-[99999] text-sm ${className}`}
        style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
      >
        {/* HoverBot Logo */}
        <div className="flex items-center gap-2 sm:mr-4 flex-shrink-0">
          <span className="text-sm font-bold whitespace-nowrap">
            <span className="text-[#c2954f]">Hover</span>
            <span className="text-[#f4efe8]">Bot</span>
            <span className="ml-1.5 hidden text-[10px] font-normal uppercase tracking-[0.14em] text-[#a89c8a] sm:inline">Demo</span>
          </span>
        </div>
        
        <div className="hidden h-4 w-px bg-white/15 mr-1 flex-shrink-0 sm:block" />
        
        <button 
          onClick={handleBackToDemos}
          className="text-[#cfc4b4] hover:text-[#f4efe8] transition-colors cursor-pointer bg-none border-0 flex-shrink-0"
        >
          <span className="hidden sm:inline truncate">← Back to Demos</span>
          <span className="sm:hidden truncate">← Back</span>
        </button>
        
        <span className="hidden text-white/25 flex-shrink-0 sm:inline" aria-hidden="true">•</span>
        
        <button
          onClick={() => toggleScenarios(!showScenarios)}
          aria-expanded={showScenarios}
          aria-controls="hb-demo-scenarios"
          className={`flex flex-shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[13px] transition-colors ${showScenarios ? 'border-[#c2954f]/60 bg-[#c2954f]/15 text-[#f4efe8]' : 'border-white/15 text-[#d4b378] hover:border-[#c2954f]/60 hover:text-[#f4efe8]'}`}
          type="button"
        >
          {!showScenarios && (
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d4b378] opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#d4b378]" />
            </span>
          )}
          <span className="hidden sm:inline truncate">Try a scenario</span>
          <span className="sm:hidden truncate">Scenarios</span>
          <ChevronDown aria-hidden="true" className={`h-3.5 w-3.5 transition-transform ${showScenarios ? 'rotate-180' : ''}`} />
        </button>
        
        <div className="flex-1 min-w-0" />
        
        <button 
          onClick={() => {
            window.open('https://www.hoverbot.ai/request-demo?utm_source=demo13&utm_medium=demo&utm_campaign=design_partner', '_blank')
          }}
          className="rounded-full bg-[#f4efe8] px-3 py-1 text-xs font-semibold text-[#211a13] transition-colors hover:bg-white cursor-pointer border-0 flex-shrink-0"
          type="button"
        >
          <span className="hidden sm:inline truncate">Want same chatbot? Contact us</span>
          <span className="sm:hidden truncate">Contact us</span>
        </button>
      </div>

      <ScenarioPanel open={showScenarios} onClose={() => toggleScenarios(false)} />
      <PanelSpace open={showScenarios} />
    </>
  )
}
