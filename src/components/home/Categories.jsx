import { useNavigate } from "react-router-dom";

const Categories = ({ image, title }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/search?category=${encodeURIComponent(title)}`);
  };

  return (
    <div
      onClick={handleClick}
      className="relative overflow-hidden rounded-xl group cursor-pointer"
    >
      <img
        src={image}
        alt={title}
        className="w-full object-cover h-40 sm:h-48 md:h-56 lg:h-64 transition-transform duration-300 group-hover:scale-105"
      />

      <div className="absolute inset-0 flex items-start justify-center pt-4">
        <h1 className="text-white font-bold tracking-wide text-base sm:text-lg md:text-xl">
          {title}
        </h1>
      </div>
    </div>
  );
};

export default Categories;
