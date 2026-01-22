import { useNavigate } from "react-router-dom";

const Brand = ({ image, title, description }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/brand/${title}`)}
      className="cursor-pointer w-full p-4 hover:shadow-lg rounded-lg bg-white flex gap-4"
    >
      <img
        src={image}
        alt={title}
        className="w-16 h-16 rounded-full object-cover"
      />
      <div className="hidden sm:flex flex-col">
        <h1 className="font-semibold">{title}</h1>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
};

export default Brand;
