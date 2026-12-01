"use client";

import { useSyncExternalStore } from "react";

// The join page of an Invitation link (EPIC-11 spec, section 2.11; ADR-0007).
// The static build has one join page, `join.html`; the production static site
// serves it for every `/join/*` path, so the code is read from the address in
// the browser. A placeholder until the real join page (EPIC-02).
const JOIN_PATH = /^\/join\/([^/]+)\/?$/;

function subscribe(): () => void {
  return () => {};
}

function invitationCode(): string | null {
  const match = JOIN_PATH.exec(window.location.pathname);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

export default function JoinPage() {
  // On the server (the static build) there is no address: no code yet.
  const code = useSyncExternalStore(subscribe, invitationCode, () => null);

  return (
    <main>
      <h1>Join a trip</h1>
      {code ? <p data-testid="invitation-code">{code}</p> : null}
    </main>
  );
}
