// footer 

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <h3 className="text-white font-heading font-bold text-xl mb-3">
            <span className="text-pink-500">Kid</span>
            <span className="text-purple-400">rove</span>
          </h3>
          <p className="text-sm text-gray-400">
            Discover and book the best workshops and activities for your
            kids.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-pink-400">About Us</a></li>
            <li><a href="#" className="hover:text-pink-400">Blog</a></li>
            <li><a href="#" className="hover:text-pink-400">Contact Us</a></li>
            <li><a href="#" className="hover:text-pink-400">FAQs</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm">Workshop Info</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>AI & Robotics Summer Workshop</li>
            <li>Ages 8 to 14 Years</li>
            <li>Starts 15 July 2026</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm">Newsletter</h4>
          <p className="text-sm text-gray-400 mb-3">
            Get updates about new workshops and offers.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 rounded-l-lg text-sm text-gray-800 outline-none"
            />
            <button className="bg-pink-500 hover:bg-pink-600 px-4 rounded-r-lg text-white text-sm font-medium">
              Go
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-5 text-center text-xs text-gray-500">
        © 2026 Kidrove. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
