import {
  FaBrain,
  FaUsers,
  FaSearch,
  FaComments,
  FaBalanceScale,
  FaHandsHelping,
  FaBookOpen,
} from "react-icons/fa";

export default function Home() {
  return (
    <div className="text-gray-800">
      {/* Introduction */}
      <div className="py-8">
        <p className="uppercase text-xs tracking-widest text-orange-500">
          Mental Health & Social Work Professional
        </p>

        <h1 className="text-4xl font-bold text-black mb-4">Prajwal Deshar</h1>

        <p className="text-gray-700 mb-6 leading-relaxed">
          Hi, I’m Prajwal Deshar — a dedicated mental health and social work
          professional with a Bachelor’s degree in Psychological Science from
          ACAP University College and currently pursuing a Master of Social Work
          (Qualifying) at Excelsia University College.
          <br />
          {/* <br />
          I have a strong interest in human behavior, mental health, social
          wellbeing, and community support. My academic journey has strengthened
          my skills in communication, critical thinking, research, policy
          analysis, and understanding complex psychosocial challenges.
          <br />
          <br />I have completed research projects using SPSS for quantitative
          research and thematic analysis for qualitative research. I also
          contributed as a research assistant to a large-scale systematic
          review, where I was involved in title and abstract screening,
          full-text screening, data extraction, and methodological quality
          assessment. */}
        </p>

        <div className="text-sm mb-12">
          <p>
            <strong>Mail:</strong>{" "}
            <a
              className="text-orange-500"
              href="mailto:prajwaldeshar11@gmail.com"
            >
              prajwaldeshar11@gmail.com
            </a>
          </p>

          <p className="mt-4">
            <strong>Current Degree:</strong> Master of Social Work (Qualifying)
          </p>

          <p className="mt-2">
            <strong>Bachelor’s Degree:</strong> Psychological Science
          </p>
        </div>
      </div>

      {/* Divider Line */}
      <div className="border-t mb-12"></div>

      {/* Expertise Section */}
      <section className="mb-12">
        <p className="uppercase text-xs tracking-widest text-orange-500">
          What I Do
        </p>

        <h2 className="text-3xl font-extrabold text-black mb-6">
          My Expertise
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <ExpertiseCard
            icon={<FaBrain size={36} />}
            title="Mental Health & Wellbeing"
          />

          <ExpertiseCard
            icon={<FaUsers size={36} />}
            title="Social Work Practice"
          />

          <ExpertiseCard
            icon={<FaSearch size={36} />}
            title="Research & Evidence Review"
          />

          <ExpertiseCard
            icon={<FaComments size={36} />}
            title="Communication & Active Listening"
          />

          <ExpertiseCard
            icon={<FaBalanceScale size={36} />}
            title="Policy Analysis & Advocacy"
          />

          <ExpertiseCard
            icon={<FaHandsHelping size={36} />}
            title="Community Support"
          />

          <ExpertiseCard
            icon={<FaBookOpen size={36} />}
            title="Psychosocial Assessment"
          />
        </div>
      </section>


      {/* Bottom Footer Text */}
      <div className="border-t pt-6 text-sm text-center text-gray-600">
        ©2025{" "}
        <span className="text-orange-500 font-semibold">Prajwal Deshar</span>.
        All Rights Reserved.
      </div>
    </div>
  );
}

function ExpertiseCard({ icon, title }) {
  return (
    <div className="border p-6 rounded-md text-center hover:shadow-md transition duration-300">
      <div className="text-orange-500 flex justify-center mb-3">{icon}</div>
      <h3 className="font-semibold text-lg">{title}</h3>
    </div>
  );
}
