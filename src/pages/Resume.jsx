export default function Resume() {
  return (
    <div className="text-gray-800 py-8">
      {/* EXPERIENCE */}
      <p className="uppercase text-xs tracking-widest text-orange-500">
        Resume
      </p>
      <h1 className="text-3xl font-extrabold text-black mb-12">Experience</h1>

      <div className="relative border-l-2 border-gray-200 space-y-12 pl-6">
        {/* Experience 1 */}
        <div className="relative group transition-all duration-300 hover:bg-gray-50 p-4 rounded-md">
          <span className="absolute -left-3 top-1 w-3 h-3 bg-gray-300 rounded-full border-2 border-white group-hover:bg-orange-500 transition-all duration-300"></span>
          <h2 className="text-lg font-semibold">Intern: Research Assistant.</h2>
          <p className="text-sm text-gray-500 mb-2">2025</p>
          <p className="text-gray-700 text-sm leading-relaxed">
            As part of a rigorous service-learning project, I contributed to a
            large-scale systematic review by evaluating and analyzing academic
            research studies. My responsibilities included screening titles and
            abstracts, resolving conflicts between reviewers, conducting
            full-text reviews of eligible studies, extracting key research data,
            and assessing the methodological quality of selected studies to
            ensure the accuracy and reliability of the review process.
          </p>
        </div>

        {/* Experience 2 */}
        {/* <div className="relative group">
          <span className="absolute -left-3 top-1 w-3 h-3 bg-gray-300 rounded-full border-2 border-white group-hover:bg-orange-500 transition-all duration-300"></span>
          <h2 className="text-lg font-semibold">
            Sr. Lecturer / Research Supervisor at Softwarica College of IT &
            e–Commerce
          </h2>
          <p className="text-sm text-gray-500 mb-2">2018 – 2021</p>
          <p className="text-gray-700 text-sm leading-relaxed">
            Taught Neural Networks, AI, Python, IoT. Mentored projects on
            Robotic Arm, Drones, etc.
            <br />
            Evaluated and guided thesis and academic work for excellence.
          </p>
        </div> */}
      </div>

      {/* Divider */}
      <div className="border-t my-12"></div>

      {/* EDUCATION */}
      <h1 className="text-3xl font-extrabold text-black mb-12">Education</h1>

      <div className="relative border-l-2 border-gray-200 space-y-12 pl-6">
        {/* Bachelors */}
        <div className="relative group transition-all duration-300 hover:bg-gray-50 p-4 rounded-md">
          <span className="absolute -left-3 top-5 w-3 h-3 bg-gray-300 rounded-full border-2 border-white group-hover:bg-orange-500 transition-all duration-300"></span>
          <h2 className="text-lg font-semibold">Psychological science</h2>
          <p className="text-sm text-gray-600">ACAP University College</p>
          <p className="text-sm text-gray-500 mb-1">2022 – 2025</p>
          <p className="text-sm text-gray-700 leading-relaxed">
            <strong>Degree:</strong> Credit
            <br />
          </p>
        </div>

        {/* Bachelors */}
        <div className="relative group transition-all duration-300 hover:bg-gray-50 p-4 rounded-md">
          <span className="absolute -left-3 top-5 w-3 h-3 bg-gray-300 rounded-full border-2 border-white group-hover:bg-orange-500 transition-all duration-300"></span>
          <h2 className="text-lg font-semibold">
            Master of Social Work(Qualifying), Social Science
          </h2>
          <p className="text-sm text-gray-600">Excelsia University College</p>
          <p className="text-sm text-gray-500 mb-1">2025 – running</p>
          <p className="text-sm text-gray-700 leading-relaxed">
            {/* <strong>Project Title:</strong> Robotic Junction */}
            <br />
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t pt-6 mt-12 text-sm text-center text-gray-600">
        ©2025{" "}
        <span className="text-orange-500 font-semibold">Prajwal Deshar</span>.
        All Rights Reserved.
      </div>
    </div>
  );
}
