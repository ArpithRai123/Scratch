import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CategoryCard = ({ title, items, imageUrl, targetCategory, searchKeyword }) => {
  return (
    <Link
      to="/products"
      state={{ category: searchKeyword || targetCategory || title }}
      className="group relative overflow-hidden rounded-[2rem] aspect-[4/5] bg-[#000814] cursor-pointer shadow-glass hover:shadow-[0_40px_80px_-20px_rgba(131,183,53,0.3)] transition-all duration-700 ease-smooth flex flex-col justify-end block ring-1 ring-white/10 hover:ring-mscoGreen/50 hover:-translate-y-2 z-10"
    >

      {/* Clean Image Background */}
      <div className="absolute inset-0 bg-gray-50 group-hover:bg-white transition-colors duration-500 overflow-hidden">
        <img 
          src={imageUrl || 'https://via.placeholder.com/600x400'} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-[800ms] group-hover:scale-110"
        />
        {/* Crisp Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-90 transition-opacity" />
      </div>
      
      {/* Precision Accent Line */}
      <div className="absolute top-0 left-0 w-0 h-1 bg-gradient-to-r from-mscoBlue to-mscoGreen group-hover:w-full transition-all duration-700 pointer-events-none shadow-[0_0_10px_rgba(131,183,53,0.5)]" />

      {/* Sharp Content Block */}
      <div className="relative z-10 p-6 md:p-8 mt-auto transform transition-transform duration-500 translate-y-8 group-hover:translate-y-0">
        <h3 className="text-2xl md:text-3xl font-poppins font-black text-white mb-2 tracking-tight group-hover:text-mscoGreen transition-colors drop-shadow-xl">
          {title}
        </h3>
        
        <div className="w-8 h-1 bg-mscoGreen rounded-full mb-4 group-hover:w-16 transition-all duration-500" />
        
        {/* Items List - Snappy & High-Contrast */}
        <div className="max-h-0 opacity-0 group-hover:max-h-48 group-hover:opacity-100 transition-all duration-500 overflow-hidden">
          <ul className="space-y-2 mb-6">
            {items && items.length > 0 ? items.map((item, idx) => (
              <li key={idx} className="text-white/95 font-inter text-[13px] md:text-sm flex items-center font-bold">
                <span className="w-1 h-1 rounded-full bg-mscoGreen mr-3" />
                {item}
              </li>
            )) : (
              <li className="text-white/95 font-inter text-[13px] md:text-sm flex items-center font-bold">
                <span className="w-1 h-1 rounded-full bg-mscoGreen mr-3" />
                Explore vast selections
              </li>
            )}
          </ul>
          
          <div className="flex items-center gap-2 text-mscoGreen font-poppins font-bold text-sm tracking-wide group/link">
            Explore Inventory <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;






