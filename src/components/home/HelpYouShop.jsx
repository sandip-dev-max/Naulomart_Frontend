const Helpyoushop = ({ title, description, image }) => {
  return (
    <div className="bg-[#f4f6f7] rounded-xl shadow-sm mx-auto overflow-hidden max-w-full md:max-w-sm">
      <div className="p-6 md:p-9 flex flex-col justify-start min-h-45">
        <h2 className="text-lg font-bold leading-tight text-gray-900 whitespace-pre-line">
          {title}
        </h2>
        <p className="mt-4 md:mt-6 text-sm text-gray-700">{description}</p>
      </div>

      <div className="h-48 md:h-54 flex items-center justify-center rounded-b-xl overflow-hidden bg-gray-50">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default Helpyoushop;
