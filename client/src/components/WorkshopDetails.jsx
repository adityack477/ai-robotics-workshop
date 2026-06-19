const details = [
  { icon: "🎯", label: "Age Group", value: "8 to 14 Years" },
  { icon: "🗓️", label: "Duration", value: "4 Weeks" },
  { icon: "💻", label: "Mode", value: "Online" },
  { icon: "💰", label: "Fee", value: "₹2,999" },
  { icon: "🚀", label: "Start Date", value: "15 July 2026" },
];

function WorkshopDetails() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading font-bold text-2xl sm:text-3xl text-center text-darkText mb-2">
          Workshop Details
        </h2>
        <p className="text-center text-gray-500 mb-10">
          Everything you need to know before you enroll
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {details.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 hover:bg-gray-100 transition-colors rounded-2xl p-5 text-center border border-gray-100"
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-white shadow flex items-center justify-center text-2xl">
                {item.icon}
              </div>
              <p className="text-xs text-gray-500 mb-1">{item.label}</p>
              <p className="font-semibold text-darkText text-sm sm:text-base">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WorkshopDetails;
