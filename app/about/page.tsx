import HeaderSection from "@/components/header-section";
import Image from "next/image";
import { IoEyeOffOutline, IoLocateOutline } from "react-icons/io5";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn more about our company",
};
const AboutPage = () => {
  return (
    <>
      <HeaderSection title="About Us" subTitle="Learn more about our company" />
      <div className="max-w-screen-xl mx-auto px-4 py-30">
        <div className="grid md:grid-cols-2 gap-8">
          <Image
            src="/about-image.jpg"
            alt="About Image"
            width={650}
            height={579}
            className="object-cover rounded-t-sm w-full h-full"
          />
          <div>
            <h1 className="text-2xl font-bold mb-2">Who We Are</h1>
            <p className="text-gray-700">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam in
              quia incidunt tempora doloremque eum dolorem sequi ea illo
              perferendis.
              <ul className="list-item space-y-6 pt-8">
                <li className="flex gap-5">
                  <div className="flex-none mt-1">
                    <IoEyeOffOutline className="size-7" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold mb-1">Vision :</h4>
                    <p className="text-gray-600">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Itaque consequatur earum vel ipsa, eaque vero!
                    </p>
                  </div>
                </li>
                <li className="flex gap-5">
                  <div className="flex-none mt-1">
                    <IoLocateOutline className="size-7" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold mb-1">Mision :</h4>
                    <p className="text-gray-600">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Ut quis odit sapiente dolorem repudiandae ratione, atque
                      qui eum sit blanditiis.
                    </p>
                  </div>
                </li>
              </ul>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
