import React from 'react'
import { Link } from 'react-router-dom'

export default function InfoPageLayout({ title, subtitle, children }) {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full">{children}</div>
    </section>
  )
}
