import css from "./TechStack.module.css";

export default function TechStack() {
  return (
    <section className={css.techStack}>
      <div className="container">
        <div className={css.techStack_container}>
          <p className={css.techStack_text}>• MY SKILLS</p>
          <h2 className={css.techStack_title}>What I love working with</h2>
          <ul className={css.techStack_list}>
            <li className={css.techStack_item}>
              <svg className={css.icon_tech}>
                <use href="/sprite.svg#icon-react"></use>
              </svg>
              React
            </li>
            <li className={css.techStack_item}>
              <svg className={css.icon_tech}>
                <use href="/sprite.svg#icon-next"></use>
              </svg>
              Next.js
            </li>
            <li className={css.techStack_item}>
              <svg className={css.icon_tech}>
                <use href="/sprite.svg#icon-ts"></use>
              </svg>
              TypeScript
            </li>
            <li className={css.techStack_item}>
              <svg className={css.icon_tech}>
                <use href="/sprite.svg#icon-javascript"></use>
              </svg>
              JavaScript
            </li>
            <li className={css.techStack_item}>
              <svg className={css.icon_tech}>
                <use href="/sprite.svg#icon-node"></use>
              </svg>
              Node.js
            </li>
            <li className={css.techStack_item}>
              <svg className={css.icon_tech}>
                <use href="/sprite.svg#icon-mongodb"></use>
              </svg>
              MongoDB
            </li>
            <li className={css.techStack_item}>
              <svg className={css.icon_tech}>
                <use href="/sprite.svg#icon-n8n"></use>
              </svg>
              n8n
            </li>
            <li className={css.techStack_item}>
              <svg className={css.icon_tech}>
                <use href="/sprite.svg#ion-openai"></use>
              </svg>
              OpenAI
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
