export default function ButtonComponent({
  children,
  functionForClick,
  isActive,
}) {
  return (
    <button
      onClick={functionForClick}
      className={`btn ${isActive ? "btn-success active" : "btn-primary"}`}
    >
      {children}
    </button>
  );
}