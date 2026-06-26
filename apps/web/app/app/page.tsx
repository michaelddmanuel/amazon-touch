import type { Metadata } from "next";
import { Nav } from "@/components/Chrome";
import { DeviceFrame } from "@/components/DeviceFrame";

export const metadata: Metadata = {
  title: "Amazon Touch — Live app preview",
  description: "The real Expo app, running live in your browser inside a phone. No install required.",
};

export default function AppPreviewPage() {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:8081";

  return (
    <>
      <Nav />
      <section
        style={{
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          padding: "40px 16px 56px",
          gap: 28,
          background: "radial-gradient(1000px 420px at 50% -8%, rgba(255,153,0,0.10), transparent 60%)",
        }}
      >
        <div style={{ textAlign: "center", maxWidth: 580 }}>
          <span className="eyebrow">Live preview</span>
          <h1 className="h1" style={{ marginTop: 12 }}>
            The real app, running in your browser.
          </h1>
          <p className="lead" style={{ marginTop: 10 }}>
            This is the actual Expo build embedded in a phone — tap around just like on a device.
            No install, no app store, works on any phone or laptop.
          </p>
        </div>

        <DeviceFrame appUrl={appUrl} />
      </section>
    </>
  );
}
