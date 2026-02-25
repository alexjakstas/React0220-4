function Card({ item }) {
  return (
    <div className="shadow-sm border p-3 m-3 bg-white rounded-xl flex gap-20 items-center">
      <div className="upper-container">
        <div className="image-container d-flex justify-content-center">
          <img
            src={item.logo}
            alt={item.company}
            className="w-30 h-30, object-contain "
          />
        </div>
      </div>
      <div className="lower-container text-center m-3 ">
        <h3 className="text-1xl font-bold text-cyan-300">{item.company}</h3>
        <h4 className="text-2xl font-bold">{item.position}</h4>
        <p className="text-muted small p-1">
          {item.postedAt}  * {item.contract} * {item.location}
        </p>
        <div className="abilities-tags">
        {item.languages.map((lang, index) => 
        (<span key={index} className="badge bg-gray-800 text-blue-50  rounded-xl p-1.5 m-2  ">
            {lang}
        </span>
    ))}
        </div>
      </div>
    </div>
  );
}

export default Card;
