import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="relative h-screen text-white overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/hero.jpg"
          alt="Hero Image"
          layout="fill"
          fill
          className="object-cover object-center w-full h-full"
          objectFit="cover"
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
      </div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-7xl md:text-6xl font-extrabold leading-tight mb-3 capitalize">
          Book your luxury room
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          Get Special offer just for you today.
        </p>
        <div className="flex gap-5">
          <Link href="/room">
            <button
              className="bg-orange-400 text-white hover:bg-orange-500 py-3 px-6 md:px-10 text-lg font-semibold hover:scale-105 hover:shadow-lg
            transition duration-300"
            >
              Book Now
            </button>
          </Link>{" "}
          <Link href="/contact">
            <button
              className="bg-transparent border border-orange-400 text-white hover:bg-orange-500 py-3 px-6 md:px-10 text-lg font-semibold hover:scale-105 hover:shadow-lg
            transition duration-300"
            >
              Contact Us
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
