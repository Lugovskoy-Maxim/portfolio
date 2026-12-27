export default function TranslationPanel({ original = false }: { original?: boolean }) {
  return (
    <svg className="comic" viewBox="0 0 480 300" role="img"
      aria-label={original ? "Исходная реплика на китайском языке — 出发！" : "Русская реплика — В путь!"}>
      <rect width="480" height="300" fill="#efe9dd" />
      <circle cx="153" cy="142" r="95" fill="#ff613b" />
      <g fill="#282421">
        {Array.from({ length: 64 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 5.625} 202 175)`}
            d={`M202 -164h${i % 3 + 2}L202 ${i * 19 % 84 + 8}Z`} />
        ))}
      </g>
      <path fill="#a09c91" d="M0 112 32 126 80 165 149 126 182 154 212 144 288 199 387 125 480 89V300H0Z" />
      <path fill="#292829" d="M0 184 73 123 82 128 106 108 116 121 123 116 176 163 191 152 215 123 284 180 313 171 376 112 394 99 443 155 480 138V300H0Z" />
      <path fill="#faf6ea" d="M0 188 73 127 61 147 84 130 106 110 86 146 120 124 102 154 142 140 151 152 131 149 93 178 107 155 34 203 71 163ZM160 191 216 124 204 155 222 146 249 171 219 160 193 181 200 164ZM248 228 391 104 363 153 390 138 340 187 371 174 318 215 345 177Z" />
      <path fill="#101214" d="M0 148 24 179 41 184 70 206 92 201 152 243 214 252 273 232 309 214 351 204 411 158 453 133 480 123V300H0Z" />
      <path fill="#f3f0e2" d="m0 277 151-18-43 13 130-16-55 14 95-10-28 8 44 3 98-30-63 25 151-32-82 33 82-6v15L0 294Z" />
      <path d="M113 78q10-2 17 6 3-10 15-12M154 102q7-3 14 2 3-9 13-9M86 89q6-1 12 3 3-6 10-7" stroke="#181614" fill="none" strokeWidth="3" />
      <path d="M281 141Q226 110 244 61 260 15 349 19 455 21 457 91 458 171 321 150L265 186Z" stroke="#151515" strokeWidth="5" fill="#fffdf5" />
      {original ? (
        <g transform="translate(288 60)" stroke="#141414" strokeWidth="5" fill="none">
          <path d="M5 5v17h37V5M23 0v46M2 32v15h43V31M65 3 59 14h45M79 0q-4 30-24 46m18-23h24Q89 42 65 48m7-24q8 17 32 23M90 0l6 7M118 3v30m0 7v6" />
        </g>
      ) : (
        <text x="348" y="101" fontSize="39" fontFamily="Arial, sans-serif" fontWeight="900" fontStyle="italic" textAnchor="middle" fill="#131313">В ПУТЬ!</text>
      )}
    </svg>
  );
}
