import React from 'react';

const WhatsAppWidget = () => {
  // Mobile numbers need country code (e.g., +91 for India)
  const phoneNumber = "919900060050"; 
  const message = encodeURIComponent("Hello Mahendra Sales Corp, I am interested in your products and would like to request a quote.");
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a 
      href={whatsappUrl} 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[100] group flex items-center justify-center w-[60px] h-[60px] bg-[#25D366] text-white rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:shadow-[0_15px_40px_rgba(37,211,102,0.6)] hover:-translate-y-2 transition-all duration-300 pointer-events-auto"
      aria-label="Chat on WhatsApp"
    >
      {/* Pulse Rings */}
      <div className="absolute inset-0 rounded-full border border-[#25D366] opacity-0 group-hover:animate-ping transition-all duration-1000"></div>
      
      {/* WhatsApp Official SVG */}
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        className="w-10 h-10 relative z-10 drop-shadow-sm"
      >
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217s.232-.002.333-.006c.101-.004.237-.038.371.284.134.322.461 1.127.502 1.21.041.083.068.181.01.3-.058.119-.087.194-.173.298-.087.104-.183.228-.261.32-.088.106-.183.22-.075.405.107.185.476.786 1.021 1.269.702.622 1.292.815 1.478.908.185.094.294.079.404-.047.111-.126.478-.553.606-.743.128-.19.256-.157.424-.094.168.063 1.066.502 1.248.593.183.091.305.137.35.214.045.077.045.445-.099.85z"/>
      </svg>
    </a>
  );
};

export default WhatsAppWidget;
