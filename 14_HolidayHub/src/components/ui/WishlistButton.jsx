import { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { authContext } from "../../context/AuthContext";
import { useWishlist } from "../../context/WishlistContext";
import { useToast } from "../../context/ToastContext";

const WishlistButton = ({ tripId, tripName, className = "" }) => {
  const { user } = useContext(authContext);
  const { isSaved, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const saved = isSaved(tripId);

  const handleClick = (e) => {
    e.stopPropagation();
    e.preventDefault();

    if (!user) {
      showToast("Please login to save trips to your account", "warning");
      navigate("/auth", { state: { from: location.pathname } });
      return;
    }

    const added = toggleWishlist(tripId);
    showToast(
      added
        ? `Saved "${tripName || "trip"}" to your wishlist`
        : `Removed "${tripName || "trip"}" from wishlist`,
      added ? "success" : "secondary"
    );
  };

  return (
    <button
      type="button"
      className={`hh-heart-btn ${saved ? "saved" : ""} ${className}`}
      onClick={handleClick}
      aria-label={saved ? "Remove from saved trips" : "Save trip"}
      title={saved ? "Remove from saved" : "Save to wishlist"}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill={saved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    </button>
  );
};

export default WishlistButton;
