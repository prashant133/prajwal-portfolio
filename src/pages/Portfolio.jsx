// import { Link } from "react-router-dom";
// import ecommerce from "../assets/Ecommerce.jpg";
// import community from "../assets/community.jpg";
// import hireflow from "../assets/job.jpg";
// import nodedrive from "../assets/drive.jpg";

// export const projects = [
//   {
//     src: ecommerce,
//     title: "E-commerce",
//     subtitle: "E-commerce web application",
//     slug: "e-commerce",
//     skills: ["Rest API", "Mongoose", "Stripe", "encrpytion", "decryption"],
//     description:
//       "A secure and user-friendly E-commerce application featuring robust user authentication and streamlined online payment integration. Designed for efficiency and scalability, it enables users to browse products, manage accounts, and complete purchases with ease. The platform ensures data protection, smooth transactions, and a seamless shopping experience across desktop and mobile devices.",
//     github: "https://github.com/prashant133/E-commerce_mern",
//   },
//   {
//     src: community,
//     title: "Community Development",
//     subtitle: "community development polling system",
//     slug: "society-development",
//     skills: ["Rest API", "Mongoose", "encryption", "decryption"],
//     description:
//       "A web-based platform for community development where admins create polls to propose new facilities. Community members vote to decide which facility should be prioritized for construction, promoting transparency, engagement, and democratic decision-making in local development. The system ensures secure voting, real-time results, and fair participation from all registered users.",
//     github: "https://github.com/prashant133/Society_Development",
//   },
//   {
//     src: hireflow,
//     title: "Hire Flow",
//     subtitle: "Job Portal Backend",
//     slug: "hireflow",
//     skills: ["Rest API", "Mongoose", "NodeJs", "Express", "JWT"],
//     description:
//       "I designed and implemented a layered backend architecture with clear separation of concerns across routes, controllers, services, and models. I built role-based authentication and authorization using JWT, ensuring secure ownership to prevent horizontal privilege escalation. Using MongoDB aggregation pipelines and optimized compound indexes, I developed recruiter analytics for applicant counts and status breakdowns. I enforced data integrity with unique compound indexes to prevent duplicate applications and created scalable APIs with validation middleware, centralized error handling, and modular service design.",
//     github: "https://github.com/prashant133/HireFlow",
//   },
//   {
//     src: nodedrive,
//     title: "NodeDrive",
//     subtitle: "File Storage Backend",
//     slug: "nodedrive",
//     skills: ["Rest API", "Mongoose", "Redis", "Cloudinary", "JWT"],
//     description:
//       "I designed and implemented a modular backend system with routes, controllers, services, and models for scalable file storage and management. I built secure JWT-based authentication and authorization with ownership validation to prevent unauthorized access. I integrated Cloudinary for cloud-based file storage, supporting multi-file upload, deletion, and secure downloads via redirect. I developed a public file-sharing system with token-based access, expiry control, active status management, and download tracking. Additionally, I implemented Redis-based caching and rate limiting for login and uploads, with cache invalidation for consistency, and created analytics endpoints using MongoDB aggregation pipelines for file statistics.",
//     github: "https://github.com/prashant133/NodeDrive",
//   },
// ];

// export default function Portfolio() {
//   return (
//     <div className="text-gray-800 py-8 px-6 md:px-16">
//       <p className="uppercase text-xs tracking-widest text-orange-500 mb-2">
//         Take a look at
//       </p>
//       <h1 className="text-3xl font-extrabold text-black mb-12">My Projects</h1>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         {projects.map((project, index) => (
//           <Link
//             key={index}
//             to={`/projects/${project.slug}`}
//             className="relative group overflow-hidden rounded shadow-lg"
//           >
//             <img
//               src={project.src}
//               alt={project.title}
//               className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
//             />
//             <div className="absolute inset-0 bg-orange-300 bg-opacity-70 flex flex-col justify-center items-start px-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
//               <h3 className="text-white text-lg font-semibold mb-1">
//                 {project.title}
//               </h3>
//               <p className="text-white text-sm">{project.subtitle}</p>
//             </div>
//           </Link>
//         ))}
//       </div>

//       <div className="border-t pt-6 mt-10 text-sm text-center text-gray-600">
//         ©2025{" "}
//         <span className="text-orange-500 font-semibold">Prashant Deshar</span>.
//         All Rights Reserved.
//       </div>
//     </div>
//   );
// }
