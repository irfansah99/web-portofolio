type CahayaProps = {
  variant?: "hero" | "about" | "projects" | "contact";
};

export default function Cahaya({ variant = "hero" }: CahayaProps) {
  const colors = {
    hero: {
      top: "bg-cyan-400/20",
      bottom: "bg-indigo-500/20",
    },
    about: {
      top: "bg-teal-400/20",
      bottom: "bg-cyan-500/15",
    },
    projects: {
      top: "bg-indigo-500/20",
      bottom: "bg-cyan-400/20",
    },
    contact: {
      top: "bg-cyan-400/15",
      bottom: "bg-indigo-500/15",
    },
  };

  const color = colors[variant];

  return (
    <>
      <div
        className={`
            pointer-events-none absolute -top-32 -right-32
            h-96 w-96 rounded-full blur-[120px]
            ${color.top}
          `}
      />

      <div
        className={`
            pointer-events-none absolute -bottom-32 -left-32
            h-96 w-96 rounded-full blur-[120px]
            ${color.bottom}
          `}
      />
    </>
  );
}
