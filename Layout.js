
// Layout.js

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Shield, Database, Upload, Settings, Trash2, Heart } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        :root {
          --brutalist-black: #000000;
          --brutalist-white: #ffffff;
          --brutalist-red: #ff0000;
          --brutalist-blue: #0066ff;
          --brutalist-yellow: #ffff00;
          --brutalist-green: #00ff00;
          --brutalist-purple: #9900ff;
        }
      `}</style>
      
      {/* Header */}
      <header className="bg-black text-white border-b-4 border-black relative">
        <div className="max-w-7xl mx-auto p-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div className="flex flex-col">
              <h1 className="text-3xl md:text-4xl font-black tracking-tight transform -skew-x-1">
                ACM RESUME ATLAS
              </h1>
              <p className="text-lg font-bold text-yellow-400 transform skew-x-1">
                TECH-ONLY • PRIVACY-FIRST • ANONYMIZED
              </p>
            </div>
            
            {/* Sponsor Badges and Event */}
            <div className="flex flex-col items-end gap-2">
              <div className="flex flex-wrap gap-2 justify-end">
                <div className="bg-white text-black px-3 py-1 border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] transform rotate-1">
                  <span className="font-black text-xs">AMAZON</span>
                </div>
                <div className="bg-red-500 text-white px-3 py-1 border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] transform -rotate-1">
                  <span className="font-black text-xs">GENERAL DYNAMICS</span>
                </div>
                <div className="bg-blue-600 text-white px-3 py-1 border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] transform rotate-1">
                  <span className="font-black text-xs">STATE FARM</span>
                </div>
                <div className="bg-yellow-400 text-black px-3 py-1 border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] transform -rotate-2">
                  <span className="font-black text-xs">BASE44</span>
                </div>
                <div className="bg-red-600 text-white px-3 py-1 border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] transform rotate-2">
                  <span className="font-black text-xs">WELLS FARGO</span>
                </div>
                <div className="bg-blue-800 text-white px-3 py-1 border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] transform -rotate-1">
                  <span className="font-black text-xs">MLH</span>
                </div>
                <div className="bg-green-600 text-white px-3 py-1 border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] transform rotate-1">
                  <span className="font-black text-xs">PUREBUTTONS</span>
                </div>
              </div>
              <div className="bg-orange-500 text-white px-6 py-2 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform rotate-1">
                  <span className="font-black text-md">PRESENTED AT SUNHACKS 2025</span>
              </div>
            </div>
          </div>
        </div>

        {/* SunHacks Mascot - Positioned Lower */}
        <div className="absolute bottom-0 right-8 transform translate-y-[calc(85%+70px)] z-20 hidden lg:block">
          <img 
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68d83b3e45d1a8c804ddc615/9d0c3b5b3_ChatGPTImageSep27202507_39_45PM.png"
            alt="SunHacks Mascot"
            className="w-32 h-auto border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white rounded-lg transform hover:scale-105 transition-transform"
          />
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-yellow-400 border-b-4 border-black relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-0">
            <Link 
              to={createPageUrl("Dashboard")}
              className={`px-6 py-4 font-black text-lg border-r-4 border-black transition-colors ${
                location.pathname === createPageUrl("Dashboard") 
                  ? "bg-black text-yellow-400" 
                  : "text-black hover:bg-black hover:text-yellow-400"
              }`}
            >
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                DASHBOARD
              </div>
            </Link>
            <Link 
              to={createPageUrl("Admin")}
              className={`px-6 py-4 font-black text-lg border-r-4 border-black transition-colors ${
                location.pathname === createPageUrl("Admin") 
                  ? "bg-black text-yellow-400" 
                  : "text-black hover:bg-black hover:text-yellow-400"
              }`}
            >
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                ADMIN
              </div>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="bg-white">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black text-white border-t-4 border-black">
        <div className="max-w-7xl mx-auto p-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <Link to={createPageUrl("Purge")} className="flex items-center gap-2 text-sm font-black text-red-400 hover:text-white">
              <Trash2 className="w-4 h-4"/>
              PURGE MY DATA
            </Link>
            <div className="font-bold text-gray-400 flex items-center gap-2">
              Made with <Heart className="w-4 h-4 text-red-500 fill-current"/> by 
              <a href="https://www.linkedin.com/in/utkarshbyahut" target="_blank" rel="noopener noreferrer" className="font-black text-white hover:text-yellow-400 underline">
                Utkarsh Byahut
              </a>
            </div>
            <div className="bg-yellow-400 text-black px-4 py-2 border-4 border-white font-black transform -rotate-1">
              POWERED BY BASE44
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
