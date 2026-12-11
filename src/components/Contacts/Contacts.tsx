import css from "./Contacts.module.css";

export default function Contacts() {
  return (
    <section className={css.contacts}>
      <div className="container">
        <div className={css.contacts_container}>
          <p className={css.contacts_text}>• LET&apos;S CONNECT</p>
          <div className={css.top_container}>
            <div className={css.top_contacts}>
              <h2 className={css.top_title}>
                Let&apos;s create something beautiful together.
              </h2>
              <p className={css.top_text}>
                Have an idea, project or opportunity? I&apos;d love to hear from
                you.
              </p>
              <div className={css.box_btn}>
                <button className={css.top_btn}>Let's talk</button>
                <svg className={css.sparkle} width={30} height={30}>
                  <use href="/sprite.svg#icon-sparkle"></use>
                </svg>
              </div>
            </div>
            <form className={css.form}>
              <input
                className={css.form_input}
                type="text"
                id="name"
                name="name"
                placeholder="your name"
              />

              <input
                className={css.form_input}
                type="email"
                id="email"
                name="email"
                placeholder="email address"
              />

              <input
                className={css.form_input}
                type="text"
                id="subject"
                name="subject"
                placeholder="subject"
              />

              <textarea
                className={css.form_text}
                id="message"
                name="message"
                rows={6}
                placeholder="your message"
              ></textarea>
              <div className={css.form_box}>
                <button className={css.form_btn}>Send message</button>
                <p className={css.form_reply}>
                  I usually reply within 24 hours ✦
                </p>
              </div>
            </form>
            <div className={css.wrapper_contacts}></div>
          </div>
        </div>
        <div className={css.last_box}>
          <p className={css.last}>© 2024 Mariana Koval. All rights reserved.</p>
          <p className={css.last}>Designed & built with ♡</p>
        </div>
      </div>
    </section>
  );
}
