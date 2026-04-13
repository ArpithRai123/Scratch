import React from 'react';

const About = () => {
  return (
    <div className="bg-slate-50 min-h-screen pt-20 font-lato overflow-hidden">
      
      {/* Hero Section - Ultra Premium */}
      <section className="relative min-h-[60vh] flex items-center bg-[#000814] overflow-hidden py-32 mt-[-80px]">
        {/* Deep Animated Ambient Mesh Background */}
        <div className="absolute inset-0 z-0">
           <img src="https://msco.co.in/wp-content/uploads/2021/09/about_us.png" alt="Architecture" className="w-full h-full object-cover opacity-10 mix-blend-luminosity animate-slow-zoom" />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-[#000814]/80 to-transparent"></div>
           <div className="absolute inset-0 bg-gradient-to-r from-mscoBlue/30 to-mscoGreen/10 mix-blend-overlay"></div>
        </div>

        {/* Floating Glowing Orbs */}
        <div className="absolute top-[-10%] left-1/3 w-[400px] h-[400px] bg-mscoBlue rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-blob pointer-events-none"></div>
        <div className="absolute bottom-[-20%] right-1/4 w-[500px] h-[500px] bg-mscoGreen rounded-full mix-blend-screen filter blur-[150px] opacity-30 animate-blob animation-delay-2000 pointer-events-none"></div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up mt-10">
          <div className="inline-flex items-center px-4 py-2 rounded-full border border-mscoGreen/30 bg-mscoGreen/10 backdrop-blur-md mb-6 shadow-[0_0_15px_rgba(131,183,53,0.2)]">
             <span className="text-mscoGreen font-poppins text-sm font-semibold tracking-wide uppercase">Our Heritage</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-poppins font-black text-white tracking-tight mb-6 drop-shadow-2xl leading-tight">
            Engineering <br className="md:hidden"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-mscoGreen via-emerald-400 to-cyan-400">Excellence</span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto font-lato font-light leading-relaxed">
            Delivering robust infrastructure solutions since 2011. We are the architects of modern supply chain reliability.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-4xl font-poppins font-bold text-mscoDark leading-tight">
              Building Sustainable <br/>
              <span className="text-mscoGreen">Relationships</span>
            </h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-mscoGreen to-mscoBlue rounded-full"></div>
            <div className="text-gray-600 text-lg leading-relaxed space-y-4">
              <p>
                Mahendra Sales Corp started its business operations in the year 2011, with the objective of trading and supplying a wide variety of infrastructure products and equipments.
              </p>
              <p>
                We carefully curate our product range to suit different project models—aiming always to offer unparalleled quality that passes the ultimate test of reliability and durability.
              </p>
              <p className="font-medium text-mscoBlue">
                Customer satisfaction is our utmost priority. We commit to delivering high-performance products at competitive prices, matched with exceptional customer service.
              </p>
            </div>
          </div>
          
          <div className="relative flex justify-center lg:justify-end animate-fade-in-up delay-200">
            <div className="absolute -inset-4 bg-gradient-to-r from-mscoGreen to-mscoBlue opacity-30 blur-2xl rounded-[3rem]"></div>
            <div className="relative bg-white p-10 rounded-[2rem] shadow-2xl border border-gray-100 z-10 w-full max-w-md transform transition duration-500 hover:scale-[1.02]">
              <h3 className="text-2xl font-poppins font-bold text-mscoDark mb-8 border-b pb-4">Why Choose Us?</h3>
              <ul className="space-y-6">
                {[
                  "Extensive Range of High-Quality Products",
                  "Authorized Partners with Leading Brands",
                  "Competitive Pricing Strategy",
                  "10+ Years of Industry Experience",
                  "500+ Satisfied Corporate Clients"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start group">
                    <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-mscoGreen/10 text-mscoGreen font-bold mr-4 group-hover:bg-mscoGreen group-hover:text-white transition-colors duration-300">
                      ✓
                    </span>
                    <span className="text-gray-700 font-medium mt-1">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section with Glassmorphism */}
      <div className="relative py-20 bg-mscoDark overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-mscoBlue to-mscoDark opacity-90 z-0"></div>
        {/* Decorative backdrop circles */}
        <div className="absolute top-10 left-10 w-64 h-64 bg-mscoGreen rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-10 right-10 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Products', value: '10,500+' },
              { label: 'Customer Satisfaction', value: '98%' },
              { label: 'Brands', value: '250+' },
              { label: 'Happy Clients', value: '500+' }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl text-center transform transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:bg-white/20">
                <div className="text-4xl md:text-5xl font-poppins font-black text-white mb-2 tracking-tight">{stat.value}</div>
                <div className="text-mscoGreen font-bold text-sm tracking-widest uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-mscoDark mb-4">Our Core Philosophy</h2>
            <div className="w-24 h-1.5 bg-mscoGreen mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="group relative bg-white p-12 rounded-[2rem] shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-mscoBlue to-mscoGreen transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <div className="w-16 h-16 bg-mscoBlue/10 text-mscoBlue rounded-2xl flex items-center justify-center mb-8 group-hover:bg-mscoBlue group-hover:text-white transition-colors duration-500">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
              </div>
              <h3 className="text-3xl font-poppins font-bold text-mscoDark mb-4">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To provide superior and quality products and services by continuously adapting to the advancements in the industry and adding value to our customer projects through supply chain and transparency in all the business activities and giving them a hassle free experience.
              </p>
            </div>
            
            <div className="group relative bg-white p-12 rounded-[2rem] shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-mscoGreen to-mscoBlue transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <div className="w-16 h-16 bg-mscoGreen/10 text-mscoGreen rounded-2xl flex items-center justify-center mb-8 group-hover:bg-mscoGreen group-hover:text-white transition-colors duration-500">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-3xl font-poppins font-bold text-mscoDark mb-4">Our Mission</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To attain the leadership in the business of infrastructure, industrial, manufacturing, and MRO related products by providing value added services that exceed expectations. We build on the foundation of innovation, quality, and complete customer fulfillment.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Leadership */}
      <div className="py-24 bg-slate-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-mscoDark mb-4">Leadership Team</h2>
            <div className="w-24 h-1.5 bg-mscoBlue mx-auto rounded-full"></div>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">The visionary minds driving MSCO towards excellence and innovation.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            
            {/* Mahendra Card */}
            <div className="bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group">
              <div className="h-48 bg-gradient-to-br from-mscoBlue to-blue-700 relative">
                <div className="absolute inset-0 bg-white/10 mix-blend-overlay"></div>
              </div>
              <div className="px-8 pb-10 relative">
                <div className="w-40 h-40 mx-auto -mt-20 rounded-full border-8 border-white shadow-xl overflow-hidden bg-white mb-6 relative z-10 transform transition duration-500 group-hover:scale-110">
                  <img src="/images/mahendra_kumar.png" alt="Mahendra Kumar Jain" className="w-full h-full object-cover" onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Mahendra+Kumar+Jain&size=256&background=0b438a&color=fff'; }} />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-poppins font-bold text-mscoDark mb-1 group-hover:text-mscoBlue transition-colors">Mahendra Kumar Jain</h3>
                  <p className="text-mscoGreen font-bold tracking-wide uppercase text-sm mb-4">Group Head, MSCO</p>
                  <p className="text-gray-500">Pioneering the company's vision with years of industry expertise and strategic business expansion.</p>
                </div>
              </div>
            </div>

            {/* Kuldeep Card */}
            <div className="bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group">
              <div className="h-48 bg-gradient-to-br from-mscoGreen to-green-600 relative">
                <div className="absolute inset-0 bg-white/10 mix-blend-overlay"></div>
              </div>
              <div className="px-8 pb-10 relative">
                <div className="w-40 h-40 mx-auto -mt-20 rounded-full border-8 border-white shadow-xl overflow-hidden bg-white mb-6 relative z-10 transform transition duration-500 group-hover:scale-110">
                  <img src="/images/kuldeep_jain.jpeg" alt="Kuldeep Jain" className="w-full h-full object-cover object-top" onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Kuldeep+Jain&size=256&background=0b438a&color=fff'; }} />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-poppins font-bold text-mscoDark mb-1 group-hover:text-mscoGreen transition-colors">Kuldeep Jain</h3>
                  <p className="text-mscoBlue font-bold tracking-wide uppercase text-sm mb-4">COO & Co-Founder</p>
                  <p className="text-gray-500">Overseeing operational excellence and ensuring seamless delivery of products across all sectors.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default About;
