import heroBanner from "@/assets/hero-banner.jpg";

const HeroBanner = () => {
  return (
    <div className="relative h-[50vh] min-h-[360px] overflow-hidden">
      <img
        src={heroBanner}
        alt="CSI106 Learning Platform Banner"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={768}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4 drop-shadow-lg">
            CSI106
          </h1>
          <p className="text-2xl md:text-3xl text-white font-bold mb-3 drop-shadow">
            Introduction to Computer Science
          </p>
          <p className="text-lg md:text-xl text-white/90 font-medium">
            Nhập môn Khoa học Máy tính — FPT University
          </p>
        </div>

        <div className="mt-8 bg-black/50 backdrop-blur-sm rounded-full px-8 py-3 text-white font-semibold">
          13 Chương • 60 Buổi học • AI-Powered Learning
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
