const Brand = ({ image, title, description }) => {
  return (
    <div className="w-full p-4 hover:shadow-lg rounded-lg transition-shadow duration-300 bg-white
                    flex justify-center sm:justify-start items-center gap-4">
      <img
        src={image}
        alt={title}
        className="w-16 h-16 sm:w-20 sm:h-20 rounded-full shrink-0"
      />
      <div className="hidden sm:flex flex-col">
        <h1 className="text-base sm:text-lg font-semibold">{title}</h1>
        <p className="text-xs sm:text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
};

export default Brand;
