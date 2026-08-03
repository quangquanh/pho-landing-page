"use client";

import { useState, type ReactNode } from "react";
import { IconClose, IconMenu } from "./thoi-bao-icons";

export default function MobileNavToggle({
  labelOpen,
  labelClose,
  actions,
  children,
}: {
  labelOpen: string;
  labelClose: string;
  actions: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className={open ? "tb-nav-links is-open" : "tb-nav-links"}>{children}</div>
      <div className="tb-navbar-actions">
        {actions}
        <button
          type="button"
          className="tb-nav-toggle"
          aria-expanded={open}
          aria-label={open ? labelClose : labelOpen}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <IconClose size={22} /> : <IconMenu size={22} />}
        </button>
      </div>
    </>
  );
}
