import styles from "./Button.module.css";

export default function Button({
  children,
  variant = "primary",
  size,
  full,
  className = "",
  as: Tag = "button",
  ...props
}) {
  const cls = [
    styles.btn,
    styles[variant],
    size === "sm" ? styles.sm : "",
    full ? styles.full : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag className={cls} {...props}>
      {children}
    </Tag>
  );
}
