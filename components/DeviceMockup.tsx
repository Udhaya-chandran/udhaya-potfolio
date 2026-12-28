import {
  MapPin,
  ShieldCheck,
  Navigation,
  BatteryCharging,
  Bluetooth,
  Route,
  FileText,
  Globe,
  BookOpen,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface DeviceMockupProps {
  variant: ProjectItem["mockupVariant"];
  compact?: boolean;
}

function PhoneFrame({
  title,
  badge,
  children,
  className = "",
}: {
  title: string;
  badge: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`w-[210px] sm:w-[228px] rounded-[28px] border-[5px] border-slate-900 bg-white shadow-md overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-center pt-2 pb-1.5 bg-slate-50 border-b border-slate-100">
        <div className="h-1.5 w-12 rounded-full bg-slate-300" />
      </div>
      <div className="px-3.5 py-2.5 bg-slate-50/70 border-b border-slate-100 flex items-center justify-between">
        <span className="text-[11px] font-semibold text-slate-900 truncate">
          {title}
        </span>
        <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[9px] font-medium text-blue-700">
          {badge}
        </span>
      </div>
      <div className="p-3 space-y-2.5 bg-white">{children}</div>
    </div>
  );
}

export function DeviceMockup({ variant, compact = false }: DeviceMockupProps) {
  if (variant === "idtr") {
    return (
      <div className="relative flex items-center justify-center py-4">
        <PhoneFrame title="IDTR Kerala" badge="Flutter">
          <div className="rounded-xl bg-slate-900 p-3 text-white">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-slate-300">Driver Training</span>
              <FileText className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            </div>
            <p className="mt-1.5 text-xs font-semibold">Course &amp; Slot Booking</p>
            <div className="mt-2 h-1.5 w-3/4 rounded-full bg-slate-700" />
          </div>
          <div className="space-y-2">
            <div className="rounded-xl border border-slate-200 p-2.5 flex items-center justify-between">
              <div>
                <div className="h-2 w-24 rounded bg-slate-800" />
                <div className="mt-1.5 h-1.5 w-28 rounded bg-slate-200" />
              </div>
              <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[9px] font-mono text-blue-700">
                QR
              </span>
            </div>
            <div className="rounded-xl border border-slate-200 p-2.5 flex items-center justify-between">
              <div>
                <div className="h-2 w-20 rounded bg-slate-800" />
                <div className="mt-1.5 h-1.5 w-24 rounded bg-slate-200" />
              </div>
              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-mono text-slate-600">
                PDF
              </span>
            </div>
          </div>
          <div className="pt-1 flex items-center justify-between text-[9px] font-mono text-slate-400">
            <span>REST API</span>
            <span>Payments · Certs</span>
          </div>
        </PhoneFrame>
      </div>
    );
  }

  if (variant === "tricetrack") {
    return (
      <div className="relative flex items-center justify-center py-4">
        <PhoneFrame title="TriceTrack" badge="GPS">
          <div className="relative h-20 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden p-2">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
            />
            <div className="relative flex h-full items-center justify-center">
              <div className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 shadow-xs border border-slate-200">
                <Route className="h-3 w-3 text-blue-600" aria-hidden="true" />
                <span className="text-[9px] font-medium text-slate-800">
                  Route Logging
                </span>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-2.5 flex items-center justify-between">
            <div>
              <div className="h-2 w-20 rounded bg-slate-800" />
              <div className="mt-1 h-1.5 w-24 rounded bg-slate-200" />
            </div>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-medium text-emerald-700">
              Checked In
            </span>
          </div>
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-400">
            <span>JWT Auth</span>
            <span>FCM · Maps</span>
          </div>
        </PhoneFrame>
      </div>
    );
  }

  if (variant === "dam") {
    return (
      <div className="relative flex items-center justify-center py-4">
        <PhoneFrame title="DAM Portal" badge="Secure">
          <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-blue-900">
                Confidential Report
              </span>
              <ShieldCheck className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
            </div>
            <p className="mt-1 text-[10px] text-blue-800/80">
              Anonymous submission flow
            </p>
          </div>
          <div className="space-y-2">
            <div className="rounded-xl border border-slate-200 p-2.5">
              <div className="h-2 w-24 rounded bg-slate-800" />
              <div className="mt-1.5 h-1.5 w-full rounded bg-slate-100" />
              <div className="mt-1 h-1.5 w-4/5 rounded bg-slate-100" />
            </div>
            <div className="rounded-lg bg-slate-900 py-1.5 text-center text-[10px] font-medium text-white">
              Submit Anonymously
            </div>
          </div>
        </PhoneFrame>
      </div>
    );
  }

  if (variant === "bnc-consumer") {
    return (
      <div className="relative flex items-center justify-center py-4">
        <PhoneFrame title="BNC Consumer" badge="EV">
          <div className="rounded-xl bg-slate-900 p-3 text-white">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-slate-300">Vehicle Status</span>
              <BatteryCharging className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            </div>
            <p className="mt-1.5 text-xs font-semibold">Live Tracking &amp; Trips</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-slate-200 p-2">
              <div className="h-1.5 w-12 rounded bg-slate-300" />
              <div className="mt-1.5 h-2 w-14 rounded bg-slate-800" />
            </div>
            <div className="rounded-xl border border-slate-200 p-2">
              <div className="h-1.5 w-12 rounded bg-slate-300" />
              <div className="mt-1.5 h-2 w-14 rounded bg-blue-600" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-400">
            <span>Razorpay</span>
            <span>Battery Swap</span>
          </div>
        </PhoneFrame>
      </div>
    );
  }

  if (variant === "bnc-support") {
    return (
      <div className="relative flex items-center justify-center py-4">
        <PhoneFrame title="BNC Support" badge="BLE">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-slate-900">
                EV Diagnostics
              </span>
              <Bluetooth className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
            </div>
            <p className="mt-1 text-[10px] text-slate-500">
              Device config &amp; mode toggle
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="rounded-xl border border-slate-200 p-2.5 flex items-center justify-between">
              <div className="h-2 w-20 rounded bg-slate-800" />
              <span className="h-3 w-6 rounded-full bg-blue-600" />
            </div>
            <div className="rounded-xl border border-slate-200 p-2.5 flex items-center justify-between">
              <div className="h-2 w-24 rounded bg-slate-700" />
              <span className="text-[9px] font-mono text-amber-600">Alert</span>
            </div>
          </div>
        </PhoneFrame>
      </div>
    );
  }

  if (variant === "geetha" || variant === "kms") {
    const isGeetha = variant === "geetha";
    return (
      <div className="relative flex items-center justify-center py-4">
        <div className="w-[260px] sm:w-[290px] rounded-2xl border border-slate-300 bg-white shadow-md overflow-hidden">
          <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 border-b border-slate-200">
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="ml-2 flex-1 truncate rounded bg-white px-2 py-0.5 text-[9px] font-mono text-slate-500 border border-slate-200">
              {isGeetha ? "geethasystems.co.in" : "kmsinnovtech.com"}
            </span>
          </div>
          <div className="p-3.5 space-y-2.5">
            <div className="rounded-xl bg-slate-900 p-3 text-white">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-300">
                  {isGeetha ? "ISO 9001:2015 · OEM" : "EdTech Platform"}
                </span>
                {isGeetha ? (
                  <Globe className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                ) : (
                  <BookOpen className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                )}
              </div>
              <p className="mt-1.5 text-xs font-semibold">
                {isGeetha ? "Geetha Systems" : "KMS Innovtech"}
              </p>
              <div className="mt-2 h-1.5 w-3/4 rounded-full bg-slate-700" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-slate-200 p-2">
                <div className="h-1.5 w-12 rounded bg-slate-700" />
                <div className="mt-1 h-1.5 w-16 rounded bg-slate-200" />
              </div>
              <div className="rounded-lg border border-slate-200 p-2">
                <div className="h-1.5 w-10 rounded bg-blue-600" />
                <div className="mt-1 h-1.5 w-14 rounded bg-slate-200" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // RoadBuddy dual-app preview
  return (
    <div
      className={`relative flex items-center justify-center py-4 ${
        compact ? "gap-2.5" : "gap-3 sm:gap-4"
      }`}
    >
      <PhoneFrame
        title="RoadBuddy"
        badge="Maps"
        className={compact ? "w-[152px] sm:w-[170px]" : "w-[155px] sm:w-[185px]"}
      >
        <div className="relative h-24 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden p-2">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          />
          <div className="relative flex h-full items-center justify-center">
            <div className="flex items-center gap-1 rounded-full bg-white px-2 py-1 shadow-xs border border-slate-200">
              <MapPin className="h-3 w-3 text-blue-600" aria-hidden="true" />
              <span className="text-[9px] font-medium text-slate-800">GPS</span>
            </div>
          </div>
        </div>
        <div className="rounded-lg bg-blue-600 py-1.5 text-center text-[10px] font-medium text-white">
          Marketplace Flow
        </div>
      </PhoneFrame>

      <PhoneFrame
        title="RB Partner"
        badge="Live"
        className={compact ? "w-[152px] sm:w-[170px]" : "w-[155px] sm:w-[185px]"}
      >
        <div className="rounded-xl bg-slate-900 p-2.5 text-white">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-slate-300">Partner App</span>
            <Navigation className="h-3 w-3 text-blue-400" aria-hidden="true" />
          </div>
          <div className="mt-1.5 h-2 w-20 rounded bg-slate-700" />
        </div>
        <div className="space-y-1.5">
          <div className="rounded-lg border border-slate-200 p-2">
            <div className="h-1.5 w-16 rounded bg-slate-800" />
            <div className="mt-1 h-1.5 w-24 rounded bg-slate-200" />
          </div>
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 pt-0.5">
            <span>Node.js</span>
            <span>MySQL</span>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}
