import './Button.css';

/**
 * Primary/secondary CTA button.
 * variant: 'primary' | 'secondary'
 */
const Button = ({ children, href, onClick, variant = 'primary', icon: Icon, type = 'button' }) => {
  const className = `btn btn--${variant}`;

  if (href) {
    const isExternal = href.startsWith('http');
    return (
      <a
        href={href}
        className={className}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        {children}
        {Icon && <Icon aria-hidden="true" />}
      </a>
    );
  }

  return (
    <button type={type} className={className} onClick={onClick}>
      {children}
      {Icon && <Icon aria-hidden="true" />}
    </button>
  );
};

export default Button;
