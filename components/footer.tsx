import Link from "next/link";
import Image from "next/image";
const Footer = () => {
  return (
    <>
      <footer className="bg-gray-900">
        <div className="max-w-screen-xl mx-auto px-4 w-full py-10 md:py-16">
          <div className="grid md:grid-cols-3 gap-7">
            <div>
              <Link href="/" className="mb-10 block">
                <Image src="/logo.png" alt="logo" width={100} height={100} />
              </Link>
              <p className="text-sm text-gray-500">
                Your trusted travel partner
              </p>
            </div>
            <div className="flex-1 md:flex-none">
              <h4 className="mb-8 text-xl font-semibold text-white">Link</h4>
              <ul className="list-item space-y-5 text-gray-500">
                <li>
                  <Link href="#" className="hover:text-white">
                    Legal
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Term & Condition
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Payment Method
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-8 text-xl font-semibold text-white">
                Newsletter
              </h4>
              <p className="text-sm text-gray-500">
                Subscribe to our newsletter for the latest updates.
              </p>
              <form action="" className="mt-5">
                <div className="mb-5">
                  <input
                    type="text"
                    name="email"
                    className="w-full p-3 rounded-sm bg-white"
                    placeholder="gunturmaulanaputraprojo@gmail.com"
                  />
                </div>
                <button className="bg-orange-400 p-3 font-bold text-white w-full text-center rounded-sm hover:bg-orange-500">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
        <div className="max-w-screen-xl mx-auto px-4 border-t border-gray-500 py-8 text-center text-base text-gray-500"></div>
        &copy; 2025 Booking Hotel. All rights reserved.
      </footer>
    </>
  );
};

export default Footer;
