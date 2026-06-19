// learning outcome section

const outcomes = [
  "Understand what AI and robotics actually mean with simple, real life examples",
  "Build and program a basic robot model using block based coding",
  "Learn how sensors work and how robots use them to sense the world",
  "Create a small AI project like a chatbot or an image recognizer",
  "Develop logical thinking and problem solving skills through hands on activities",
  "Get a certificate of completion to showcase the skills learned",
];

function LearningOutcomes() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading font-bold text-2xl sm:text-3xl text-center text-darkText mb-2">
          What Your Child Will Learn
        </h2>
        <p className="text-center text-gray-500 mb-10">
          By the end of this 4 week journey, your child will be able to
        </p>

        <div className="grid sm:grid-cols-2 gap-5">
          {outcomes.map((point, index) => (
            <div
              key={index}
              className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100"
            >
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brandTeal text-white flex items-center justify-center text-sm">
                ✓
              </span>
              <p className="text-gray-700 text-sm sm:text-base">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LearningOutcomes;
