const paths = {
  diagonal: "M5 19 19 5M5 5h14v14",
  down: "M12 3v18m-7-7 7 7 7-7",
  up: "M12 21V3m-7 7 7-7 7 7",
  right: "M3 12h18m-7-7 7 7-7 7",
  left: "M21 12H3m7-7-7 7 7 7",
  pin: "M20 10c0 5.5-8 12-8 12s-8-6.5-8-12a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  document: "M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-7-7ZM13 2v7h7M8 13h8m-8 4h6",
  menu: "M2 7h20M2 17h20",
  close: "M4 4l16 16M20 4 4 20",
  expand: "M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5",
};

export default function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
