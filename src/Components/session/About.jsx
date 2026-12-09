// export const About = () => {

//   const frontendSkills = ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"];

//   const backendSkills = ["Node.js", "MongoDB", "PHP", "Laravel"];

//   return (
//     <section
//       id="about"
//       className="min-h-screen flex items-center justify-center py-20 px-4 bg-[#0a0a0a] "
//     >
//       <div className="max-w-6xl w-full mx-auto">
//         {/* Section Heading */}
//         <h2 className="text-3xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-400 text-center">
//           About Me
//         </h2>

//         {/* About Content */}
//         <div className="rounded-xl p-8 border border-white/20 hover:-translate-y-1 transition-all">
//           <p className="text-gray-300 mb-6">
//             Passionate developer with expertise in building scalable web
//             applications and creating innovative solutions.
//           </p>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* Frontend Skills */}
//             <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
//               <h3 className="text-xl font-bold mb-4">Frontend</h3>

//               <div className="flex flex-wrap gap-2">
//                 {frontendSkills.map((tech) => (
//                   <span
//                     key={tech}
//                     className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
//                   >
//                     {tech}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             {/* Backend Skills */}
//             <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
//               <h3 className="text-xl font-bold mb-4">Backend</h3>

//               <div className="flex flex-wrap gap-2">
//                 {backendSkills.map((tech) => (
//                   <span
//                     key={tech}
//                     className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
//                   >
//                     {tech}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>


//       <div className=" grid grid-cols-1 md:grid-cols-2 gap-2 mt-8">
//         <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 transition-all">
//           <h3 className="text-xl font-bold mb-4">✍ Education</h3>
//           <ul className="list-disc list-inside text-gray-300 space-y-2">
//             <li>
//               <strong>
//                 Bsc in Food Science At Ladoke Akintola University (2019-2024)
//               </strong>
//             </li>
//             <li>Relative courses: Web Development</li>
//           </ul>
//           <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 transition-all">
//             <h3 className="text-xl font-bold mb-4">✍ Work Experience</h3>
//             <div className="space-y-4 text-gray-300">
//               <div>
//                 <h4 className="font-semibold">
//                   software Engineer at micro finals bank 2023-2024
//                 </h4>
//                 <p>Developed and maintained web site </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
   
//     </section>
//   );
// };




export const About = () => {
  const frontendSkills = ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"];

  const backendSkills = ["Node.js", "MongoDB", "PHP", "Laravel"];

  return (
    <section
      id="#about"
      className="min-h-screen flex items-center justify-center py-20 px-4 bg-[#0a0a0a]"
    >
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-400">
            About Me
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Get to know more about my background, technical skills, education,
            and professional experience.
          </p>
        </div>

        {/* About Content */}
        <div className="rounded-2xl p-6 md:p-8 border border-white/10 bg-white/[0.02] hover:border-blue-500/30 transition-all duration-300">
          <p className="text-gray-300 leading-relaxed mb-8">
            Passionate developer with a background in Food Science and a strong
            interest in technology. I enjoy building responsive web
            applications, solving problems, and creating useful digital
            experiences. I am continuously learning and improving my skills in
            frontend and backend development.
          </p>

          {/* Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Frontend Skills */}
            <div className="rounded-xl p-5 bg-white/[0.03] border border-white/10 hover:-translate-y-1 transition-all duration-300">
              <h3 className="text-xl font-bold mb-5 text-white">
                Frontend Development
              </h3>

              <div className="flex flex-wrap gap-3">
                {frontendSkills.map((tech) => (
                  <span
                    key={tech}
                    className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-4 py-2 rounded-full text-sm hover:bg-blue-500/20 transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Backend Skills */}
            <div className="rounded-xl p-5 bg-white/[0.03] border border-white/10 hover:-translate-y-1 transition-all duration-300">
              <h3 className="text-xl font-bold mb-5 text-white">
                Backend Development
              </h3>

              <div className="flex flex-wrap gap-3">
                {backendSkills.map((tech) => (
                  <span
                    key={tech}
                    className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-4 py-2 rounded-full text-sm hover:bg-cyan-500/20 transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Education and Experience */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {/* Education */}
          <div className="p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-blue-500/30 hover:-translate-y-1 transition-all duration-300">
            <h3 className="text-xl font-bold mb-6 text-white">🎓 Education</h3>

            <div className="border-l-2 border-blue-500 pl-5 space-y-3">
              <h4 className="font-semibold text-white">
                B.Sc. in Food Science
              </h4>

              <p className="text-blue-400 text-sm">
                Ladoke Akintola University of Technology
              </p>

              <p className="text-gray-400 text-sm">2019 – 2024</p>

              <p className="text-gray-300 text-sm leading-relaxed">
                Relevant learning: Web Development and Software Development.
              </p>
            </div>
          </div>

          {/* Work Experience */}
          <div className="p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-cyan-500/30 hover:-translate-y-1 transition-all duration-300">
            <h3 className="text-xl font-bold mb-6 text-white">
              💼 Work Experience
            </h3>

            <div className="border-l-2 border-cyan-500 pl-5 space-y-3">
              <h4 className="font-semibold text-white">Software Engineer</h4>

              <p className="text-cyan-400 text-sm">Micro Finals Bank</p>

              <p className="text-gray-400 text-sm">2023 – 2024</p>

              <p className="text-gray-300 text-sm leading-relaxed">
                Developed and maintained websites, worked on web application
                features, and contributed to improving user experiences.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
