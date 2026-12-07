// Shared frame for the sign-in and sign-up pages.
export const clerkAppearance = {
  variables: {
    colorPrimary: "#B88A1E",
    colorTextOnPrimaryBackground: "#12141F",
    borderRadius: "0.5rem",
    fontFamily: '"Bricolage Grotesque", system-ui, sans-serif',
  },
  elements: {
    rootBox: "w-full flex justify-center",
    cardBox: "shadow-none",
    card: "shadow-none border border-[rgb(var(--line))]",
  },
};

const AuthShell = ({ title, text, children }) => (
  <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
    <div className="hidden flex-col justify-between bg-[#0D0F1A] p-12 text-[#F4F0E6] lg:flex">
      <img src="/logo.png" alt="Israelite Records" className="h-24 w-24 object-contain" />
      <div>
        <h1 className="max-w-md text-5xl font-extrabold leading-tight">{title}</h1>
        <p className="mt-4 max-w-sm text-lg leading-8 text-[#A0A5B8]">{text}</p>
      </div>
    </div>
    <div className="flex items-center justify-center px-4 py-12">{children}</div>
  </div>
);

export default AuthShell;
