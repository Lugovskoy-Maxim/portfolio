import Image from "next/image";
import portrait from "@/assets/portrait.webp";

export default function UserProfile() {
  return (
    <div className="portrait">
      <svg className="portrait-ink" viewBox="0 0 620 570" aria-hidden="true">
        <defs>
          <pattern id="halftone" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(22)">
            <circle cx="2" cy="2" r="0.8" fill="#141514" />
          </pattern>
          <linearGradient id="tint" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#e4ff63" /><stop offset="1" stopColor="#baf731" />
          </linearGradient>
        </defs>
        <g transform="translate(7 4) rotate(-13 310 280)">
          <path fill="url(#tint)" d="M15 256 603 103 588 234 0 387ZM0 408 584 256 570 367 0 518ZM65 528 567 395 557 442 153 549Z" />
          <path fill="url(#halftone)" opacity=".37" d="M15 256 603 103 588 234 0 387ZM0 408 584 256 570 367 0 518ZM65 528 567 395 557 442 153 549Z" />
          <path d="M86 215 580 86M21 535 554 394" fill="none" stroke="currentColor" strokeWidth="1.1" />
        </g>
        <path stroke="#92938e" strokeWidth="1.4" d="M79 119h16m-8-8v16m455 298h16m-8-8v16M438 55h12m-6-6v12M21 476h12m-6-6v12" />
      </svg>
      <Image src={portrait} priority alt="Максим Луговской" className="portrait-photo" />
    </div>
  );
}
