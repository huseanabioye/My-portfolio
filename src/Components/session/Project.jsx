// // import React from 'react'


// // 



// const projects = [
//   {
//     title: "E-Commerce Website",
//     description:
//       "A modern and responsive online shopping platform with an intuitive interface, product browsing, and a smooth shopping experience.",
//     image: "/projects/ecommerce.png",
//     technologies: ["PHP", "Laravel"],
//     demo: "#",
//     github: "#",
//   },
//   {
//     title: "Portfolio Website",
//     description:
//       "A personal portfolio website designed to showcase my technical skills, experience, projects, and passion for web development.",
//     image: "/projects/portfolio.png",
//     technologies: ["React", "Tailwind CSS", "JavaScript"],
//     demo: "#",
//     github: "#",
//   },
//   {
//     title: "Task Management App",
//     description:
//       "A simple and efficient task management application that helps users organize their daily activities and stay productive.",
//     image: "/projects/taskmanager.png",
//     technologies: ["React", "CSS", "JavaScript"],
//     demo: "#",
//     github: "#",
//   },
//   {
//     title: "Full Stack Web Application",
//     description:
//       "A dynamic web application built with frontend and backend technologies, focusing on performance, functionality, and user experience.",
//     image: "/projects/fullstack.png",
//     technologies: ["Node.js", "MongoDB", "React"],
//     demo: "#",
//     github: "#",
//   },
// ];

// export const Project = () => {
//   return (
//     <section
//       id="project"
//       className="min-h-screen flex items-center justify-center py-20 px-4"
//     >
//       <div className="max-w-6xl mx-auto w-full">
//         {/* Section Heading */}
//         <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-400 text-center">
//           Featured Projects
//         </h2>

//         <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
//           Here are some of my recent projects, showcasing my skills in frontend
//           and backend development.
//         </p>

//         {/* Projects Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//           {projects.map((project) => (
//             <div
//               key={project.title}
//               className="group rounded-xl overflow-hidden border border-white/10 bg-white/5 hover:border-blue-500/50 hover:-translate-y-2 transition-all duration-300"
//             >
//               {/* Project Image */}
//               <div className="h-52 overflow-hidden bg-gray-900">
//                 <img
//                   src={project.image}
//                   alt={project.title}
//                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//                   onError={(e) => {
//                     e.currentTarget.style.display = "none";
//                   }}
//                 />
//               </div>

//               {/* Project Content */}
//               <div className="p-6">
//                 <h3 className="text-xl font-bold text-white mb-3">
//                   {project.title}
//                 </h3>

//                 <p className="text-gray-400 text-sm leading-relaxed mb-5">
//                   {project.description}
//                 </p>

//                 {/* Technologies */}
//                 <div className="flex flex-wrap gap-2 mb-6">
//                   {project.technologies.map((tech) => (
//                     <span
//                       key={tech}
//                       className="px-3 py-1 text-xs rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20"
//                     >
//                       {tech}
//                     </span>
//                   ))}
//                 </div>

//                 {/* Project Links */}
//                 <div className="flex items-center gap-6">
//                   <a
//                     href={project.demo}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-sm font-medium text-blue-400 hover:text-cyan-400 transition-colors"
//                   >
//                     Live Demo ↗
//                   </a>

//                   <a
//                     href={project.github}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
//                   >
//                     GitHub ↗
//                   </a>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };





const projects = [
  {
    title: "My First Project",
    description:
      "A modern web application built with responsive design and a clean user interface.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    icon: "💻",
    preview: "Portfolio Preview",
    gradient: "from-blue-600 to-cyan-500",
    demo: "#",
    github: "#",
  },
  {
    title: "My Second Project",
    description:
      "An interactive web application designed to provide users with a smooth experience.",
    technologies: ["React", "Node.js", "MongoDB"],
    icon: "🛒",
    preview: "Web Application",
    gradient: "from-purple-600 to-blue-500",
    demo: "#",
    github: "#",
  },
  {
    title: "My Third Project",
    description:
      "A responsive application with modern functionality and an intuitive interface.",
    technologies: ["JavaScript", "CSS", "HTML"],
    icon: "📱",
    preview: "Mobile Experience",
    gradient: "from-cyan-600 to-blue-500",
    demo: "#",
    github: "#",
  },
  {
    title: "My Fourth Project",
    description:
      "A full-stack application focused on performance, usability, and scalability.",
    technologies: ["React", "PHP", "MySQL"],
    icon: "⚡",
    preview: "Full Stack Project",
    gradient: "from-indigo-600 to-purple-500",
    demo: "#",
    github: "#",
  },
];

export const Project = () => {
  return (
    <section id="project" className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          Featured Projects
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
          Explore some of my work, skills, and creativity through these
          projects.
        </p>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-xl overflow-hidden border border-white/10 bg-white/5 hover:border-blue-500/50 hover:-translate-y-2 transition-all duration-300"
            >
              {/* CSS Project Preview */}
              <div
                className={`h-56 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-black/20" />

                <div className="relative z-10 text-center">
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {project.icon}
                  </div>

                  <h3 className="text-white text-xl font-bold">
                    {project.preview}
                  </h3>

                  <div className="w-20 h-1 bg-white/70 rounded-full mx-auto mt-3" />
                </div>

                <div className="absolute w-40 h-40 bg-white/10 rounded-full blur-3xl -top-10 -right-10" />
              </div>

              {/* Project Information */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-6">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-blue-400 hover:text-cyan-400 transition-colors"
                  >
                    Live Demo ↗
                  </a>

                  <a
                    href="https://github.com/huseanabioye"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
