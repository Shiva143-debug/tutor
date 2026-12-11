export default function MobileRecordList({ cards, emptyText }) {
  if (!cards.length) return <p className="console-empty">{emptyText}</p>;

  return (
    <div className="mobile-record-list">
      {cards.map((card, index) => (
        <article className="mobile-record-card" key={card.id || index}>
          <div className="mobile-record-head">
            <div>
              <strong>{card.title}</strong>
              {card.subtitle ? <small>{card.subtitle}</small> : null}
            </div>
            {card.badge}
          </div>
          <div className="mobile-record-fields">
            {card.fields.map(([label, value], fieldIndex) => (
              <div className="mobile-record-field" key={`${label}-${fieldIndex}`}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
          {card.actions ? <div className="mobile-record-actions">{card.actions}</div> : null}
        </article>
      ))}
    </div>
  );
}
