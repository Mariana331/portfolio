import css from "./Stats.module.css";

export default function Stats() {
  return (
    <div className={css.section_stats}>
      <div className="container">
        <div className={css.stats_container}>
          <ul className={css.stats_amount}>
            <li className={css.amount}>
              <svg className={css.amount_icon} width={30} height={30}>
                <use href="/sprite.svg#icon-folder"></use>
              </svg>
              3+<br></br>
              <span className={css.span_amount}>Projects</span>
            </li>
            <li className={css.amount}>
              <svg className={css.amount_icon} width={30} height={30}>
                <use href="/sprite.svg#icon-sparkles"></use>
              </svg>
              4+<br></br>
              <span className={css.span_amount}>AI workflows</span>
            </li>
            <li className={css.amount}>
              <svg className={css.amount_icon} width={30} height={30}>
                <use href="/sprite.svg#icon-code"></use>
              </svg>
              10+<br></br>
              <span className={css.span_amount}>Technologies</span>
            </li>
            <li className={css.amount}>
              <svg className={css.amount_icon} width={30} height={30}>
                <use href="/sprite.svg#icon-heart"></use>
              </svg>
              ∞<br></br>
              <span className={css.span_amount}>Ideas to build</span>
            </li>
            <div className={css.stats_wrapper}></div>
          </ul>
        </div>
      </div>
    </div>
  );
}
