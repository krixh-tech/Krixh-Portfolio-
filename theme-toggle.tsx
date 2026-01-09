"use client"

import { useState, useEffect } from "react"
import "./theme-toggle.css"

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add("dark")
      root.classList.remove("light")
    } else {
      root.classList.remove("dark")
      root.classList.add("light")
    }
  }, [isDark])

  return (
    <label className="theme-switch">
      <input type="checkbox" className="theme-switch__checkbox" checked={isDark} onChange={() => setIsDark(!isDark)} />
      <div className="theme-switch__container">
        <div className="theme-switch__clouds">
          <div className="theme-switch__clouds-inner"></div>
        </div>
        <div className="theme-switch__stars-container">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 55" fill="none">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M135.831 3.00688C135.055 3.85027 134.111 4.29946 133 4.35447C134.111 4.40947 135.055 4.85867 135.831 5.71123C136.607 6.55462 136.996 7.56303 136.996 8.72727C136.996 7.95722 137.172 7.25134 137.525 6.59129C137.## 5.## 138.426 5.## 139.073 5.##C139.77 4.85867 140.335 4.35447 140.769 3.63461C141.207 2.91476 141.425 2.1089 141.425 1.22727C141.425 2.03345 141.207 2.75815 140.769 3.43853C140.335 4.11977 139.77 4.## 139.073 4.68485C138.426 5.## 137.## 5.## 137.525 6.##C137.172 6.63637 136.996 7.34226 136.996 8.11231C136.996 6.94807 136.607 5.94882 135.831 5.11459C135.055 4.27119 134.111 3.85027 133 3.75444C134.111 3.## 135.055 3.00688 135.831 3.00688Z"
              fill="currentColor"
            ></path>
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M31 22.3545C32.111 22.2987 33.055 21.8507 33.831 21.0069C34.607 21.8507 34.996 22.8595 34.996 24.0227C34.996 22.8595 35.385 21.8507 36.161 21.0069C36.937 20.1627 37.88 19.7149 39 19.6597C37.88 19.6049 36.937 19.1557 36.161 18.3123C35.385 17.4689 34.996 16.4595 34.996 15.3C34.996 16.4595 34.607 17.4689 33.831 18.3123C33.055 19.1557 32.111 19.6049 31 19.6597C32.111 19.7149 33.055 20.1627 33.831 21.0069Z"
              fill="currentColor"
            ></path>
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M114 36.3545C115.111 36.2987 116.055 35.8507 116.831 35.0069C117.607 35.8507 117.996 36.8595 117.996 38.0227C117.996 36.8595 118.385 35.8507 119.161 35.0069C119.937 34.1627 120.88 33.7149 122 33.6597C120.88 33.6049 119.937 33.1557 119.161 32.3123C118.385 31.4689 117.996 30.4595 117.996 29.3C117.996 30.4595 117.607 31.4689 116.831 32.3123C116.055 33.1557 115.111 33.6049 114 33.6597C115.111 33.7149 116.055 34.1627 116.831 35.0069Z"
              fill="currentColor"
            ></path>
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M73 2.35449C74.1108 2.29868 75.055 1.85071 75.8306 1.00684C76.6068 1.85071 76.9956 2.85952 76.9956 4.02273C76.9956 2.85952 77.3852 1.85071 78.1614 1.00684C78.9376 0.162972 79.8808 -0.285057 79.992 -0.340057C79.8808 -0.395057 78.9376 -0.842972 78.1614 0.00684C77.3852 0.850711 76.9956 1.85952 76.9956 3.02273C76.9956 1.85952 76.6068 0.850711 75.8306 0.00684C75.055 -0.836913 74.1108 -0.285057 73 -0.340057C74.1108 -0.395057 75.055 0.163028 75.8306 1.00684Z"
              fill="currentColor"
            ></path>
            <path
              d="M16.5 12.5C16.5 10.567 17.067 8.5 18.5 8.5C19.933 8.5 20.5 10.567 20.5 12.5C20.5 14.433 19.933 16.5 18.5 16.5C17.067 16.5 16.5 14.433 16.5 12.5Z"
              fill="currentColor"
            ></path>
            <path
              d="M90 43C90 41.067 90.567 39 92 39C93.433 39 94 41.067 94 43C94 44.933 93.433 47 92 47C90.567 47 90 44.933 90 43Z"
              fill="currentColor"
            ></path>
            <path
              d="M60 50C60 48.067 60.567 46 62 46C63.433 46 64 48.067 64 50C64 51.933 63.433 54 62 54C60.567 54 60 51.933 60 50Z"
              fill="currentColor"
            ></path>
          </svg>
        </div>
        <div className="theme-switch__circle-container">
          <div className="theme-switch__sun-moon-container">
            <div className="theme-switch__moon">
              <div className="theme-switch__spot"></div>
              <div className="theme-switch__spot"></div>
              <div className="theme-switch__spot"></div>
            </div>
          </div>
        </div>
      </div>
    </label>
  )
}
