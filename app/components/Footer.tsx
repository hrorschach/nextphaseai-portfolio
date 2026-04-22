const LINKS = [
  {
    group: "Work",
    items: [
      { label: "Featured", href: "#featured" },
      { label: "Projects", href: "#projects" },
      { label: "About", href: "#about" },
    ],
  },
  {
    group: "Social",
    items: [
      { label: "GitHub", href: "https://github.com/" },       // TODO: add username
      { label: "LinkedIn", href: "https://linkedin.com/in/" }, // TODO: add username
      { label: "Email", href: "mailto:hello@nextphaseai.com" }, // TODO: confirm address
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-[rgba(255,255,255,0.05)] pt-16 pb-10">
      <div className="max-w-screen-xl mx-auto px-8 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <p className="font-display text-lg font-semibold tracking-[0.18em] uppercase text-white mb-1">
              Holman Rorschach
            </p>
            <p className="font-body text-[10px] tracking-[0.22em] uppercase text-[#7C3AED] mb-4">
              NextPhase AI
            </p>
            <p className="font-body font-light text-[11px] text-[#333330] leading-[1.9] max-w-[220px]">
              Building with AI.
              <br />Based in Austin, TX.
            </p>
          </div>

          {/* Link groups */}
          {LINKS.map((group) => (
            <div key={group.group}>
              <p className="font-body text-[9px] tracking-[0.3em] uppercase text-[#2a2a28] mb-5">
                {group.group}
              </p>
              <ul className="flex flex-col gap-3">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="font-body font-light text-[11px] text-[#444440] hover:text-[#d0cdc8] transition-colors duration-300"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-[rgba(255,255,255,0.04)]">
          <p className="font-body text-[10px] tracking-[0.15em] text-[#2a2a28]">
            © {new Date().getFullYear()} Holman Rorschach. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] opacity-60" />
            <p className="font-body text-[9px] tracking-[0.22em] uppercase text-[#2a2a28]">
              Austin, TX
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
