import AuthTestimonial from "@/components/common/AuthTestimonial";
import Image from "next/image";

const Layout = async ({ children }) => {
  return (
    <div className="bg-white">
      <div className="flex min-h-screen bg-white flex-col md:flex-column lg:flex-row">
        {/* Left Section */}
        <div className="w-full md:w-full text-[#ececec] p-5 md:p-10 md:order-2 lg:order-1">
          <div className="text-black bg-slate-100 h-full rounded-2xl p-6 md:p-20 md:pt-10 md:pb-10">
            <div className="relative">
              <Image
                src="/images/stearing.svg"
                height={40}
                width={39}
                alt="moto-trade"
              />
            </div>

            <h1 className="mt-10 md:mt-24 text-2xl md:text-4xl font-bold">
              The Simplest way to manage your Business
            </h1>

            <p className="mt-6 md:mt-8 text-base md:text-lg leading-relaxed">
              Modernise your dealership stock management, advertising,
              communication, sales, social media & website.
            </p>

            <div className="mt-8 md:mt-12">
              <AuthTestimonial />
            </div>
          </div>
        </div>
        {/* Right Section */}
        <div className="w-full md:w-full relative flex items-center justify-center p-5 md:order-1 lg:order-2">
          {children}
          <div className="text-[#6B7280] absolute bottom-[30px] mt-[30px] text-[16px] font-medium text-center">
            © 2024 MotoTradex. All rights reserved.{" "}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
