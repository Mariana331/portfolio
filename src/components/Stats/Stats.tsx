import css from "./Stats.module.css";

export default function Stats() {
  return (
    <div className={css.section_stats}>
      <div className="container">
        <div className={css.stats_container}>
          <ul className={css.stats_amount}>
            <li className={css.amount}>
              3+<br></br>
              <span className={css.span_amount}>Projects</span>
            </li>
            <li className={css.amount}>
              4+<br></br>
              <span className={css.span_amount}>AI workflows</span>
            </li>
            <li className={css.amount}>
              10+<br></br>
              <span className={css.span_amount}>Technologies</span>
            </li>
            <li className={css.amount}>
              ∞<br></br>
              <span className={css.span_amount}>Ideas</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
