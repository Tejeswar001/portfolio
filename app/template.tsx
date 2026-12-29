// A template re-mounts on every navigation, so this short fade replays per page.
// It is opacity only, so it never creates a containing block for fixed elements.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
