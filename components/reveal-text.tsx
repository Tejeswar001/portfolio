// One load-time moment: each word rises out of a mask. Pure CSS, so it also
// runs before hydration, and it is disabled for reduced-motion users.
export function RevealText({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <span className="reveal-mask">
              <span
                className="reveal-word"
                style={{ animationDelay: `${120 + i * 55}ms` }}
              >
                {w}
              </span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </>
  );
}
