// import { useParams } from "react-router-dom";
// import { projects } from "./Portfolio";

// export default function ProjectDetail() {
//   const { slug } = useParams();
//   const project = projects.find((item) => item.slug === slug);

//   if (!project) {
//     return (
//       <div className="text-center py-20 text-red-600 font-semibold">
//         Project not found.
//       </div>
//     );
//   }

//   return (
//     <div className="text-gray-800 py-8 px-6 md:px-16">
//       <p className="uppercase text-xs tracking-widest text-orange-500 mb-2">
//         Project
//       </p>
//       <h1 className="text-3xl font-extrabold text-black mb-6">
//         {project.title}
//       </h1>

//       <img
//         src={project.src}
//         alt={project.title}
//         className="w-full max-w-3xl mb-6"
//       />

//       {/* Project Info Section */}
//       <div className="text-sm space-y-3">
//         <p>
//           <span className="font-semibold">Project Name :</span>{" "}
//           <span className="text-gray-600">{project.title}</span>
//         </p>
//         <p>
//           <span className="font-semibold">Skills :</span>{" "}
//           <span className="text-gray-600">{project.skills.join(", ")}</span>
//         </p>
//         <p>
//           <span className="font-semibold">GitHub Link :</span>{" "}
//           <a
//             href={project.github}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-orange-500 hover:underline"
//           >
//             {project.github}
//           </a>
//         </p>
//         <p>
//           <span className="font-semibold">Project Description </span>{" "}
//           <span className="text-gray-600 text-justify block">
//             {project.description}
//           </span>
//         </p>
//       </div>
//       <div className="border-t pt-6 mt-10 text-sm text-center text-gray-600">
//         ©2025{" "}
//         <span className="text-orange-500 font-semibold">Prajwal Deshar</span>.
//         All Rights Reserved.
//       </div>
//     </div>
//   );
// }
