const base = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
};

export const PlayIcon = ({ size = 20, ...rest }) => (
  <svg {...base} width={size} height={size} fill="currentColor" stroke="none" {...rest}>
    <path d="M8 5.14v13.72a1 1 0 0 0 1.53.85l10.8-6.86a1 1 0 0 0 0-1.7L9.53 4.29A1 1 0 0 0 8 5.14z" />
  </svg>
);

export const PauseIcon = ({ size = 20, ...rest }) => (
  <svg {...base} width={size} height={size} fill="currentColor" stroke="none" {...rest}>
    <rect x="6" y="4.5" width="4.5" height="15" rx="1.2" />
    <rect x="13.5" y="4.5" width="4.5" height="15" rx="1.2" />
  </svg>
);

export const DownloadIcon = ({ size = 18, ...rest }) => (
  <svg {...base} width={size} height={size} {...rest}>
    <path d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4 20h16" />
  </svg>
);

export const SearchIcon = ({ size = 18, ...rest }) => (
  <svg {...base} width={size} height={size} {...rest}>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
);

export const SunIcon = ({ size = 18, ...rest }) => (
  <svg {...base} width={size} height={size} {...rest}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

export const MoonIcon = ({ size = 18, ...rest }) => (
  <svg {...base} width={size} height={size} {...rest}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

export const MenuIcon = ({ size = 22, ...rest }) => (
  <svg {...base} width={size} height={size} {...rest}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = ({ size = 22, ...rest }) => (
  <svg {...base} width={size} height={size} {...rest}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const BookmarkIcon = ({ size = 18, filled = false, ...rest }) => (
  <svg {...base} width={size} height={size} fill={filled ? "currentColor" : "none"} {...rest}>
    <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z" />
  </svg>
);

export const StarIcon = ({ size = 18, filled = false, ...rest }) => (
  <svg {...base} width={size} height={size} fill={filled ? "currentColor" : "none"} {...rest}>
    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z" />
  </svg>
);

export const TrashIcon = ({ size = 18, ...rest }) => (
  <svg {...base} width={size} height={size} {...rest}>
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" />
  </svg>
);

export const EditIcon = ({ size = 18, ...rest }) => (
  <svg {...base} width={size} height={size} {...rest}>
    <path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4" />
  </svg>
);

export const ArrowLeftIcon = ({ size = 18, ...rest }) => (
  <svg {...base} width={size} height={size} {...rest}>
    <path d="M19 12H5m0 0l6-6m-6 6l6 6" />
  </svg>
);

export const Equalizer = ({ active = false, className = "" }) => (
  <span className={`eq ${className}`} data-active={active} aria-hidden="true">
    <span />
    <span />
    <span />
    <span />
  </span>
);
