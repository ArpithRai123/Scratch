import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { OFFICE_ADDRESS_LINES, OFFICE_MAP_URL } from '../config/contact';

const Contact = () => {
  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-20">
      
      {/* Header Space - Ultra Premium */}
      <div className="relative bg-[#000814] text-white py-32 text-center overflow-hidden flex items-center justify-center min-h-[40vh] mt-[-80px]">
        {/* Deep Animated Ambient Mesh Background */}
        <div className="absolute inset-0 z-0">
           <img src="https://msco.co.in/wp-content/uploads/2022/06/Mahendra-Sales-Corp-On-Google-Map.png" alt="Connect" className="w-full h-full object-cover opacity-20 mix-blend-luminosity animate-slow-zoom" />
           <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-[#000814]/80 to-transparent"></div>
           <div className="absolute inset-0 bg-gradient-to-r from-mscoBlue/40 to-mscoGreen/20 mix-blend-overlay"></div>
        </div>

        {/* Floating Glowing Orbs */}
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-mscoBlue rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-blob pointer-events-none"></div>
        <div className="absolute bottom-[-20%] left-1/4 w-[500px] h-[500px] bg-mscoGreen rounded-full mix-blend-screen filter blur-[150px] opacity-30 animate-blob animation-delay-2000 pointer-events-none"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 mt-10 animate-fade-in-up">
          <h1 className="text-5xl lg:text-7xl font-poppins font-black mb-6 tracking-tight drop-shadow-2xl">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-mscoGreen">Connect</span>
          </h1>
          <p className="font-lato text-gray-300 text-xl md:text-2xl max-w-2xl mx-auto font-light leading-relaxed">
            Ready to scale your next big project? Our experts are standing by to provide competitive quotes and dedicated support.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-[-60px] relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Contact Information (Spans 2 columns) */}
          <div className="lg:col-span-2 bg-gradient-to-br from-mscoBlue to-[#001b3b] p-10 md:p-12 rounded-3xl shadow-2xl text-white overflow-hidden relative group">
            
            {/* Abstract Background Decoration */}
            <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:bg-mscoGreen/20 transition-all duration-700"></div>
            <div className="absolute bottom-[-50px] left-[-50px] w-64 h-64 bg-mscoGreen/10 rounded-full blur-2xl group-hover:scale-150 transition-all duration-1000"></div>
            
            <h2 className="text-3xl font-poppins font-bold mb-8 relative z-10 block">
              Contact Information
              <span className="block w-12 h-1 bg-mscoGreen mt-4"></span>
            </h2>
            
            <div className="space-y-10 font-lato relative z-10">
              <div className="flex items-start group/item hover:translate-x-2 transition-transform duration-300">
                <div className="bg-white/10 p-4 rounded-xl mr-5 backdrop-blur-md border border-white/10 group-hover/item:bg-mscoGreen/20 group-hover/item:border-mscoGreen/50 transition-colors">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-poppins font-semibold text-lg text-gray-100 mb-1">Head Office</h4>
                  <a
                    href={OFFICE_MAP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-gray-300 leading-relaxed text-sm underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/20"
                    aria-label="Open office location in Google Maps"
                  >
                    {OFFICE_ADDRESS_LINES.map((line, index) => (
                      <span key={line}>
                        {line}
                        {index < OFFICE_ADDRESS_LINES.length - 1 ? <br /> : null}
                      </span>
                    ))}
                  </a>
                </div>
              </div>

              <div className="flex items-start group/item hover:translate-x-2 transition-transform duration-300">
                <div className="bg-white/10 p-4 rounded-xl mr-5 backdrop-blur-md border border-white/10 group-hover/item:bg-mscoGreen/20 group-hover/item:border-mscoGreen/50 transition-colors">
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-poppins font-semibold text-lg text-gray-100 mb-1">Direct Lines</h4>
                  <p className="text-gray-300 text-sm hover:text-white transition-colors cursor-pointer block">+91 9876543210</p>
                  <p className="text-gray-300 text-sm hover:text-white transition-colors cursor-pointer block mt-1">+91 9876543211</p>
                </div>
              </div>

              <div className="flex items-start group/item hover:translate-x-2 transition-transform duration-300">
                <div className="bg-white/10 p-4 rounded-xl mr-5 backdrop-blur-md border border-white/10 group-hover/item:bg-mscoGreen/20 group-hover/item:border-mscoGreen/50 transition-colors">
                  <Mail className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-poppins font-semibold text-lg text-gray-100 mb-1">Digital Inquiries</h4>
                  <p className="text-gray-300 text-sm hover:text-white transition-colors cursor-pointer block">info@msco.co.in</p>
                  <p className="text-gray-300 text-sm hover:text-white transition-colors cursor-pointer block mt-1">sales@msco.co.in</p>
                </div>
              </div>

              <div className="flex items-start group/item hover:translate-x-2 transition-transform duration-300">
                <div className="bg-white/10 p-4 rounded-xl mr-5 backdrop-blur-md border border-white/10 group-hover/item:bg-mscoGreen/20 group-hover/item:border-mscoGreen/50 transition-colors">
                  <Clock className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-poppins font-semibold text-lg text-gray-100 mb-1">Operating Hours</h4>
                  <p className="text-gray-300 text-sm">Mon - Sat: 9:30 AM to 7:00 PM</p>
                  <p className="text-mscoGreen font-semibold text-sm mt-1">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form (Spans 3 columns) */}
          <div className="lg:col-span-3 bg-white p-10 md:p-14 rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100 mt-8 lg:mt-0 relative overflow-hidden group/form hover:shadow-[0_40px_80px_-20px_rgba(0,76,143,0.15)] transition-shadow duration-500">
             <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-50 to-transparent rounded-full opacity-0 group-hover/form:opacity-100 transition-opacity duration-700 pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
            <h2 className="text-3xl font-poppins font-bold text-gray-900 mb-2">
              Send us a Message
            </h2>
            <p className="text-gray-500 font-lato mb-10">We usually respond within 24 hours.</p>
            
            <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); alert("Thanks for your inquiry. This is an MVP, so emails are not sent yet."); }}>
              
              <div className="group">
                <label className="block text-sm font-poppins font-semibold text-gray-700 mb-2 transition-colors group-focus-within:text-mscoBlue">Full Name</label>
                <input 
                  type="text" 
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-mscoBlue focus:bg-white transition-all duration-300 font-lato block"
                  placeholder="e.g. John Doe"
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group">
                  <label className="block text-sm font-poppins font-semibold text-gray-700 mb-2 transition-colors group-focus-within:text-mscoBlue">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-mscoBlue focus:bg-white transition-all duration-300 font-lato block"
                    placeholder="john@example.com"
                    required
                  />
                </div>
                <div className="group">
                  <label className="block text-sm font-poppins font-semibold text-gray-700 mb-2 transition-colors group-focus-within:text-mscoBlue">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-mscoBlue focus:bg-white transition-all duration-300 font-lato block"
                    placeholder="+91"
                    required
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-sm font-poppins font-semibold text-gray-700 mb-2 transition-colors group-focus-within:text-mscoBlue">Your Requirements</label>
                <textarea 
                  rows="5"
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-mscoBlue focus:bg-white transition-all duration-300 font-lato block resize-y"
                  placeholder="I am looking for bulk material for a new project..."
                  required
                ></textarea>
              </div>

              <div className="pt-4">
                <button 
                  type="submit" 
                  className="group relative w-full inline-flex items-center justify-center bg-gray-900 hover:bg-mscoBlue text-white font-poppins font-bold py-5 rounded-xl transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_15px_40px_rgba(0,42,92,0.3)] overflow-hidden"
                >
                  <span className="relative z-10 flex items-center">
                    Send Message <Send className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
                  </span>
                  <div className="absolute inset-0 w-0 bg-mscoBlue group-hover:w-full transition-all duration-500 ease-out z-0"></div>
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
