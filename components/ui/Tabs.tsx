'use client'

import React, { useState } from 'react'

interface TabItem {
  key: string
  title: string
  content: React.ReactNode
}

export default function Tabs({ items }: { items: TabItem[] }) {
  const [active, setActive] = useState(items[0].key)

  const handleSelect = (key: string) => {
    setActive(key)
    window.dispatchEvent(new Event('totem:layout-change'))
  }

  return (
    <div className="tab-container">
      <ul className="tab-btn-list" role="tablist">
        {items.map((it) => (
          <li className="tab-btn-item" key={it.key} role="presentation">
            <button
              type="button"
              role="tab"
              aria-selected={active === it.key}
              className={`tab-btn title h6 ${active === it.key ? 'active' : ''}`}
              onClick={() => handleSelect(it.key)}
            >
              {it.title}
            </button>
          </li>
        ))}
      </ul>

      {items.map((it) => (
        <div
          key={it.key}
          role="tabpanel"
          className={`tab-content ${active === it.key ? 'active' : ''}`}
          data-tab-content={it.key}
        >
          {it.content}
        </div>
      ))}
    </div>
  )
}
