import { supabaseUrl } from "./supabaseClient.js";

// Build-time markers (VERIFY.md V2):
// - VITE_APPCLOUD_MARKER is set with is_buildtime=true and must appear in the bundle.
// - VITE_APPCLOUD_RUNTIME_ONLY is set with is_buildtime=false and must NOT appear in the bundle.
const buildMarker = import.meta.env.VITE_APPCLOUD_MARKER || "no-build-marker";
const runtimeOnly = import.meta.env.VITE_APPCLOUD_RUNTIME_ONLY || "not-set-at-build";

export default function App() {
  // SPA fallback test: any deep path (e.g. /kunder/42/rediger) must still load this page.
  const path = window.location.pathname;
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", maxWidth: 640, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>AppCloud testprojekt 1</h1>
      <p>Vite + React, eksporteret i ældre Lovable-stil.</p>
      <dl>
        <dt>Sti</dt>
        <dd data-testid="path">{path}</dd>
        <dt>Build-markør</dt>
        <dd data-testid="build-marker">{buildMarker}</dd>
        <dt>Kun-runtime-markør</dt>
        <dd data-testid="runtime-only">{runtimeOnly}</dd>
        <dt>Supabase-adresse (falsk)</dt>
        <dd>{supabaseUrl}</dd>
      </dl>
    </main>
  );
}
