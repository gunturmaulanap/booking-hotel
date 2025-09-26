import { Metadata } from "next";
import HeaderSection from "@/components/header-section";
import {
  IoMailOutline,
  IoCallOutline,
  IoLocationOutline,
} from "react-icons/io5";
import ContactForm from "@/components/contact-form";
export const metadata: Metadata = {
  title: "Contact",
  description: "Contact page",
};

const ContactPage = () => {
  return (
    <div>
      <HeaderSection title="Contact" subTitle="Lorem ipsum dolor sit amet." />
      <div className="max-w-screen-xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h1 className="text-lg text-gray-500 mb-3">Contact Us</h1>
            <h1 className="text-5xl font-semibold text-gray-900 mb-4">
              Get in Touch Today
            </h1>
            <p className="text-gray-700 py-5">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veniam
              inventore exercitationem sapiente nihil ex iusto atque itaque,
              iste repudiandae cupiditate?
            </p>
            <ul className="list-item space-y-6 pt-8">
              <li className="flex  gap-5">
                <div className="flex-none bg-gray-300 p-4 rounded-sm shadow-sm">
                  <IoMailOutline className="size-7 " />
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-gray-900 mb-1">
                    Email Address :
                  </h4>
                  <p className="text-gray-600">email-us@example.com</p>
                </div>
              </li>
              <li className="flex  gap-5">
                <div className="flex-none bg-gray-300 p-4 rounded-sm shadow-sm">
                  <IoCallOutline className="size-7 " />
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-gray-900 mb-1">
                    Phone Number :
                  </h4>
                  <p className="text-gray-600">+1 (62) 123-4567</p>
                </div>
              </li>
              <li className="flex  gap-5">
                <div className="flex-none bg-gray-300 p-4 rounded-sm shadow-sm">
                  <IoLocationOutline className="size-7 " />
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-gray-900 mb-1">
                    Addres :
                  </h4>
                  <p className="text-gray-600">123 Main St, Anytown, USA</p>
                </div>
              </li>
            </ul>
          </div>
          {/* form */}
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
