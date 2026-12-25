export function Faq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <section className="faq" aria-labelledby="faq-heading">
      <h2 id="faq-heading">Common questions</h2>
      <div className="faq-list">
        {items.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
