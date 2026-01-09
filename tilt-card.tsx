"use client"

import type { ReactNode } from "react"
import "./tilt-card.css"

interface TiltCardProps {
  children: ReactNode
  className?: string
  hoverText?: string
}

export function TiltCard({ children, className = "", hoverText = "" }: TiltCardProps) {
  return (
    <div className={`tilt-container noselect ${className}`}>
      <div className="tilt-canvas">
        <div className="tr-1"></div>
        <div className="tr-2"></div>
        <div className="tr-3"></div>
        <div className="tr-4"></div>
        <div className="tr-5"></div>
        <div className="tr-6"></div>
        <div className="tr-7"></div>
        <div className="tr-8"></div>
        <div className="tr-9"></div>
        <div className="tr-10"></div>
        <div className="tr-11"></div>
        <div className="tr-12"></div>
        <div className="tr-13"></div>
        <div className="tr-14"></div>
        <div className="tr-15"></div>
        <div className="tr-16"></div>
        <div className="tr-17"></div>
        <div className="tr-18"></div>
        <div className="tr-19"></div>
        <div className="tr-20"></div>
        <div className="tr-21"></div>
        <div className="tr-22"></div>
        <div className="tr-23"></div>
        <div className="tr-24"></div>
        <div className="tr-25"></div>
      </div>
      <div className="tilt-tracker"></div>
      <div className="tilt-card" data-hover-text={hoverText}>
        <div className="tilt-card-glow"></div>
        {children}
      </div>
    </div>
  )
}
