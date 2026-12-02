import React from "react";

const paths = {
  chat: (
    <>
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.1-4.6a8.5 8.5 0 1 1 16.4-3.9Z" />
      <path d="M8 11h8m-8 3h5" />
    </>
  ),
  "file-check": (
    <>
      <path d="M14 2H6a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7Z" />
      <path d="M14 2v6h5M8 14l2.5 2.5L16 11" />
    </>
  ),
  "file-text": (
    <>
      <path d="M14 2H5v20h14V7ZM14 2v6h5M8 12h7m-7 4h6" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.8" />
      <path d="m16 16 5 5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  "map-pin": (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  monitor: (
    <>
      <rect x="2" y="3.5" width="20" height="14" rx="2" />
      <path d="M12 18v3m-5 0h10m-8-10 2 2 4-4" />
    </>
  ),
  headset: (
    <>
      <path d="M3 14v-2a9 9 0 0 1 18 0v4c0 3-2 5-5 5h-3" />
      <rect x="3" y="11" width="4" height="7" rx="1.5" />
      <rect x="17" y="11" width="4" height="7" rx="1.5" />
    </>
  ),
  shield: (
    <>
      <path d="m12 2 8 3v6c0 4.5-3.5 8.5-8 11-4.5-2.5-8-6.5-8-11V5Z" />
      <path d="m8.5 11.5 2.5 2.5 4.5-5" />
    </>
  ),
  files: (
    <>
      <rect x="7" y="3" width="13" height="16" rx="1.5" />
      <path d="M4 7v15h12M10 8h7m-7 4h7" />
    </>
  ),
  house: (
    <>
      <path d="m2 11 10-8 10 8M5 10v11h14V10M10 21v-7h4v7" />
    </>
  ),
  scale: (
    <>
      <path d="M12 3v17m-5 1h10M4 7l16-2M5 7l-3 7h6ZM18 6l-3 7h6Z" />
    </>
  ),
  landmark: (
    <>
      <path d="m2 8 10-5 10 5H2Zm1 13h18M5 11v7m5-7v7m4-7v7m5-7v7" />
    </>
  ),
  menu: (
    <>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </>
  ),
  x: (
    <>
      <path d="m6 6 12 12M18 6 6 18" />
    </>
  ),
  "arrow-up-right": (
    <>
      <path d="M7 17 17 7M8 7h9v9" />
    </>
  ),
  "arrow-up": (
    <>
      <path d="M12 19V5m-6 6 6-6 6 6" />
    </>
  ),
  plus: (
    <>
      <path d="M5 12h14M12 5v14" />
    </>
  ),
};
export default function Icon({ name }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
