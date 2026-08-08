"use client";

import { useState } from "react";
import { navigation } from "../../content/navigation";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="topbar">
        <div className="shell">
          <span>Admissions enquiries welcome · School details subject to office confirmation</span>
          <span>Faith · Knowledge · Character</span>
        </div>
      </div>
      <header className={`nav ${open ? "open" : ""}`}>
        <div className="shell navin">
          <a className="brand" href="/" aria-label="Blessed Alphonsa Convent High School home">
            <span className="crest" aria-hidden="true">BA</span>
            <span><strong>Blessed Alphonsa</strong><small>Convent High School</small></span>
          </a>
          <nav className="links" aria-label="Main navigation">
            {navigation.map((group) => group.items ? (
              <div className="drop" key={group.name}>
                <button type="button" aria-haspopup="true">{group.name} <span aria-hidden="true">⌄</span></button>
                <div className="dropmenu">
                  {group.items.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
                </div>
              </div>
            ) : <a href={group.href} key={group.name}>{group.name}</a>)}
            <a className="primary" href="/admissions">Apply for admission</a>
          </nav>
          <button className="mobile" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        </div>
      </header>
    </>
  );
}
