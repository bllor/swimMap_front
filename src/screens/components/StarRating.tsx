import { Rating } from "react-simple-star-rating";

interface iStarRating {
  rating: number;
}
const StarRating = ({ rating }: iStarRating) => {
  return (
    <Rating
      readonly // 클릭 방지, 읽기 전용
      size={24} // 별 크기
      initialValue={rating} // 표시할 별점 값rkqt
      allowFraction={true}
      iconsCount={5}
      showTooltip={false} // 툴팁 비활성
    />
  );
};

export default StarRating;
