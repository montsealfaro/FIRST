import "./skeleton.css";

export default function SkeletonProduct() {
  return (
    <div className="card skeleton">
      <div className="skeleton-img" />
      <div className="skeleton-text title" />
      <div className="skeleton-text price" />
      <div className="skeleton-btn" />
    </div>
  );
}
