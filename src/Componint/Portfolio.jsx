import { useState } from "react";
import Header from "./Header";
import { PORTFOLIOCARDS, PortfolioData } from "../constant/data";
import { Plus } from "lucide-react";
import DetailsModal from "./DetailsModal";

const Portfolio = () => {
  const [active, setactive] = useState("All Categories");
  const [modalData, setModalData] = useState(null);

  // Filter logic
  const filteredCards =
    active === "All Categories"
      ? PORTFOLIOCARDS.slice(0, 12)
      : PORTFOLIOCARDS.filter((e) => e.category === active);

  return (
    <div id="portfolio">
      <Header
        name="Portfolio"
        description="Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. lorem ipsum"
      />
      <div className="bg-white h-auto pb-10">
        {/* Filter Categrories */}
        <div className="lg:w-[606px] w-full lg:flex block  lg:justify-between m-auto ">
          {PortfolioData.map((e) => (
            <div
              onClick={() => setactive(e)}
              key={e}
              className={`flex lg:justify-between justify-center text-center lg:py-4 py-1 lg:pb-4 pb-1 text-[18px] cursor-pointer font-semibold 
                ${
                  active === e
                    ? "text-orange-600 underline underline-offset-8"
                    : "text-dark"
                }`}
            >
              {e}
            </div>
          ))}
        </div>

        {/* Portfolio Cards */}
        <div className="flex gap-6 justify-center flex-wrap mt-10 ">
          {filteredCards.map((item, index) => (
            <div
              key={index}
              className="relative group lg:w-[310px] w-full h-[300px] overflow-hidden rounded-[4px] shadow hover:shadow-lg transition-all duration-300"
              onClick={() => setModalData(item)}
            >
              <img
                src={item.poster}
                alt={item.title || "Portfolio"}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />

              {/* Orange Overlay */}
              <div className="absolute inset-0 bg-[#FFB400F2] opacity-0 group-hover:opacity-80 cursor-pointer flex items-center justify-center transition-opacity duration-500">
                <Plus className="text-black w-10 h-10 " strokeWidth={2.5} />
              </div>
            </div>
          ))}

          {filteredCards.length === 0 && (
            <p className="text-gray-500 text-center w-full">
              No items found for this category.
            </p>
          )}
        </div>
        {/* Modal (conditionally rendered) */}
        {modalData && (
          <DetailsModal data={modalData} close={() => setModalData(null)} />
        )}
      </div>
    </div>
  );
};

export default Portfolio;
