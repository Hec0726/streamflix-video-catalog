import { Star } from "lucide-react";
import { getAverageRating } from "../utils/videoUtils.js";

export default function RatingBadge({ ratings }) {
  return (
    <span className="rating-badge" aria-label={`Average rating ${getAverageRating(ratings)} out of 5`}>
      <Star aria-hidden="true" />
      {getAverageRating(ratings)}
    </span>
  );
}
