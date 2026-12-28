"use client";

import { useState } from "react";
import { Bus, GraduationCap, House, Package, PhoneCall, Truck, type LucideIcon } from "lucide-react";
import { TRAY_APPS } from "@/content/projects";
import { StoreLinks } from "@/components/projects/StoreLinks";

const ICONS: Record<string, LucideIcon> = {
  "edmento-resolve": GraduationCap,
  easypack: Package,
  "edmento-bus": Bus,
  "frosty-business": Truck,
  "every-home": House,
  "sales-lead-tracker": PhoneCall,
};

export function AppTray() {
  const [openId, setOpenId] = useState(TRAY_APPS[0].id);
  const app = TRAY_APPS.find((a) => a.id === openId) ?? TRAY_APPS[0];

  return (
    <div className="tray-scene">
      <div className="tray" role="group" aria-label="Apps I have worked on">
        {TRAY_APPS.map((a, i) => {
          const Icon = ICONS[a.id];
          return (
            <button
              key={a.id}
              type="button"
              className={`cell tint-${a.tint}`}
              style={{ "--i": i } as React.CSSProperties}
              aria-pressed={a.id === app.id}
              aria-label={a.title}
              onClick={() => setOpenId(a.id)}
            >
              <span className="cell__well">
                <Icon size={32} strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="cell__lid" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <div className="label" aria-live="polite">
        <div className="label__in" key={app.id}>
          <p className="label__title">{app.title}</p>
          <p className="label__line">{app.summary}</p>
          <p className="stamp">{app.status}</p>
          <StoreLinks {...app} />
        </div>
      </div>
      <p className="tray__hint">Press a compartment to read its label.</p>
    </div>
  );
}
