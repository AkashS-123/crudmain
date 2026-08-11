import type { Post } from "../types/post";
import image from "../images.jpeg"

interface PostCardProps {
  post: Post;
  onEdit: (post: Post) => void;
  onDelete: (id: string) => void;
  isDeleting: boolean;
}

const PLACEHOLDER_PHOTO =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'%3E%3Crect width='600' height='400' fill='%23e4ddd0'/%3E%3Ctext x='50%25' y='50%25' font-family='sans-serif' font-size='24' fill='%23968f7f' text-anchor='middle' dominant-baseline='middle'%3ENo photo%3C/text%3E%3C/svg%3E";

export default function PostCard({ post, onEdit, onDelete, isDeleting }: PostCardProps) {
  const refCode = post.id.slice(0, 6).toUpperCase();
  const price = post.price ?? 0;
  const rating = post.rating ?? 0;
  const fullStars = Math.round(rating);

  return (
    <article className="post-card">
      <div className="post-card__stamp">Ref. {refCode}</div>

      <img
        className="post-card__photo"
        src={image || PLACEHOLDER_PHOTO}
        alt={post.title}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = PLACEHOLDER_PHOTO;
        }}
      />

      <h2 className="post-card__title">{post.title}</h2>
      <p className="post-card__body">{post.description}</p>

      <div className="post-card__meta">
        <span className="post-card__price">${price.toFixed(2)}</span>
        <span className="post-card__rating" aria-label={`Rating: ${rating} out of 5`}>
          {"★".repeat(fullStars)}
          {"☆".repeat(5 - fullStars)}
          <span className="post-card__rating-value"> {rating.toFixed(1)}</span>
        </span>
      </div>

      <div className="post-card__row">
        <div className="post-card__actions">
          <button type="button" className="post-card__action" onClick={() => onEdit(post)}>
            Edit
          </button>
          <button
            type="button"
            className="post-card__action post-card__action--danger"
            onClick={() => onDelete(post.id)}
            disabled={isDeleting}
          >
            {isDeleting ? "Removing..." : "Delete"}
          </button>
        </div>
      </div>
    </article>
  );
}
