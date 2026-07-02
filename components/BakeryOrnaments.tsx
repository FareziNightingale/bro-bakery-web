export function WheatLeft({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="140"
      height="180"
      viewBox="0 0 140 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M91 164C70 124 61 82 70 24"
        stroke="#A94712"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M70 36C51 32 43 18 42 6C59 8 69 19 70 36Z" fill="#E8B45C" />
      <path d="M67 57C46 53 37 39 36 26C55 29 66 41 67 57Z" fill="#C8752D" />
      <path d="M66 81C43 77 34 61 33 47C54 51 65 65 66 81Z" fill="#E8B45C" />
      <path d="M69 106C47 101 38 86 38 72C58 77 68 91 69 106Z" fill="#C8752D" />
      <path d="M75 131C55 124 47 109 48 96C66 103 74 116 75 131Z" fill="#E8B45C" />
      <path d="M77 38C94 29 108 34 116 43C101 52 87 50 77 38Z" fill="#E8B45C" />
      <path d="M73 61C93 52 108 58 116 69C98 77 84 73 73 61Z" fill="#C8752D" />
      <path d="M73 86C94 78 109 86 116 98C97 105 83 99 73 86Z" fill="#E8B45C" />
      <path d="M78 112C98 105 112 113 119 126C101 132 87 125 78 112Z" fill="#C8752D" />
    </svg>
  );
}

export function WheatRight({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="140"
      height="180"
      viewBox="0 0 140 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M49 164C70 124 79 82 70 24"
        stroke="#A94712"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M70 36C89 32 97 18 98 6C81 8 71 19 70 36Z" fill="#E8B45C" />
      <path d="M73 57C94 53 103 39 104 26C85 29 74 41 73 57Z" fill="#C8752D" />
      <path d="M74 81C97 77 106 61 107 47C86 51 75 65 74 81Z" fill="#E8B45C" />
      <path d="M71 106C93 101 102 86 102 72C82 77 72 91 71 106Z" fill="#C8752D" />
      <path d="M65 131C85 124 93 109 92 96C74 103 66 116 65 131Z" fill="#E8B45C" />
      <path d="M63 38C46 29 32 34 24 43C39 52 53 50 63 38Z" fill="#E8B45C" />
      <path d="M67 61C47 52 32 58 24 69C42 77 56 73 67 61Z" fill="#C8752D" />
      <path d="M67 86C46 78 31 86 24 98C43 105 57 99 67 86Z" fill="#E8B45C" />
      <path d="M62 112C42 105 28 113 21 126C39 132 53 125 62 112Z" fill="#C8752D" />
    </svg>
  );
}

export function BreadSketch({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="170"
      height="120"
      viewBox="0 0 170 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M23 68C23 40 45 22 72 27C84 7 118 12 126 38C145 42 157 56 157 76C157 100 134 109 93 109H58C36 109 23 92 23 68Z"
        fill="url(#breadGradient)"
      />
      <path d="M62 48C55 62 55 75 59 89" stroke="#7A2F08" strokeWidth="6" strokeLinecap="round" />
      <path d="M91 42C84 59 84 77 89 93" stroke="#7A2F08" strokeWidth="6" strokeLinecap="round" />
      <path d="M121 51C113 64 112 78 116 91" stroke="#7A2F08" strokeWidth="6" strokeLinecap="round" />
      <defs>
        <linearGradient id="breadGradient" x1="23" y1="21" x2="151" y2="110">
          <stop stopColor="#FFE0A8" />
          <stop offset="0.5" stopColor="#C8752D" />
          <stop offset="1" stopColor="#7A2F08" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CroissantSketch({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="170"
      height="110"
      viewBox="0 0 170 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M23 66C35 35 66 22 86 50C104 21 140 32 150 66C124 56 105 63 87 86C69 63 49 56 23 66Z"
        fill="url(#croissantGradient)"
      />
      <path d="M58 41C63 54 64 67 61 78" stroke="#7A2F08" strokeWidth="5" strokeLinecap="round" />
      <path d="M86 49C91 62 91 74 87 86" stroke="#7A2F08" strokeWidth="5" strokeLinecap="round" />
      <path d="M115 42C108 55 107 68 111 79" stroke="#7A2F08" strokeWidth="5" strokeLinecap="round" />
      <defs>
        <linearGradient id="croissantGradient" x1="23" y1="25" x2="147" y2="90">
          <stop stopColor="#FFE0A8" />
          <stop offset="0.55" stopColor="#D88B43" />
          <stop offset="1" stopColor="#7A2F08" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function GrainPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="180"
      height="120"
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="36" cy="34" rx="12" ry="5" transform="rotate(35 36 34)" fill="#E8B45C" />
      <ellipse cx="76" cy="22" rx="12" ry="5" transform="rotate(35 76 22)" fill="#C8752D" />
      <ellipse cx="122" cy="38" rx="12" ry="5" transform="rotate(145 122 38)" fill="#E8B45C" />
      <ellipse cx="146" cy="75" rx="12" ry="5" transform="rotate(145 146 75)" fill="#C8752D" />
      <ellipse cx="92" cy="86" rx="12" ry="5" transform="rotate(145 92 86)" fill="#E8B45C" />
      <ellipse cx="48" cy="82" rx="12" ry="5" transform="rotate(35 48 82)" fill="#C8752D" />
    </svg>
  );
}

export function ChefHatSketch({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="150"
      height="130"
      viewBox="0 0 150 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M45 78C29 75 20 62 25 47C29 35 41 30 53 35C58 20 75 14 89 23C99 15 117 21 121 36C135 38 144 51 140 66C136 80 122 85 109 81V105H48V78H45Z"
        fill="#FFF7EA"
        stroke="#A94712"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M48 92H109" stroke="#A94712" strokeWidth="4" strokeLinecap="round" />
      <path d="M61 81V105" stroke="#E8B45C" strokeWidth="4" strokeLinecap="round" />
      <path d="M79 80V105" stroke="#E8B45C" strokeWidth="4" strokeLinecap="round" />
      <path d="M97 81V105" stroke="#E8B45C" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}