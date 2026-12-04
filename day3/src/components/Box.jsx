function Box({ title, description, color, buttonText, buttonLink }) {
  return (
    <article className={`company-box company-box--${color}`}>
      <h2>{title}</h2>
      <p>{description}</p>
      <a
        className="company-box__button"
        href={buttonLink}
        target="_blank"
        rel="noreferrer"
      >
        {buttonText}
      </a>
    </article>
  );
}

export default Box;