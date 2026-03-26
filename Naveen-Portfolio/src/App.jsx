import React from "react";
import "./index.css";

export default function Portfolio() {
  return (
    <div className="bg-[#faf9f6] text-[#0f1117] font-sans">
      <div className="max-w-6xl mx-auto"></div>
      {/* NAV */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur border-b px-10 py-4 flex justify-between z-50">
        <h1 className="font-bold text-lg">Naveen Kumar<span className="text-blue-600">.</span></h1>
        <div className="hidden md:flex gap-8 text-sm uppercase text-gray-600">
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      
      <section className="min-h-screen grid md:grid-cols-2 items-center pt-24 max-w-6xl mx-auto px-6">
        
        <div className="p-6 md:p-10">
          <p className="text-blue-600 uppercase text-xs mb-4 tracking-widest">Available for opportunities</p>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight tracking-tight"> Naveen <br /><span className="text-blue-600">Kumar</span> <br /></h1>

            <p className="mt-6 text-lg text-gray-500 max-w-md">Building scalable enterprise systems using .NET, React, and Cloud technologies.</p>

          <p className="text-gray-400 text-sm"> 📍 St. Louis, Missouri</p>
          <p className="mt-6 text-gray-600 max-w-md">
            Senior .NET Full Stack Developer with 10+ years of experience building scalable enterprise systems across healthcare, banking, and government domains.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <a href="#projects"className="bg-blue-600 text-white px-8 py-3 rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl hover:-translate-y-1 transition duration-300">View Projects</a>
            <a href="/resume.docx" className="bg-white border border-gray-300 px-8 py-3 rounded-xl shadow hover:shadow-md hover:-translate-y-1 transition duration-300">Download Resume</a>
          </div>
        </div>
        <div className="p-6 md:p-10 border-l">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {[
              { num: "10+", label: "Years Experience" },
              { num: "5", label: "Enterprise Clients" },
              { num: "50%", label: "Faster Resolution" },
              { num: "0", label: "Security Incidents" },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 border rounded shadow">
                <h2 className="text-3xl text-blue-600">{item.num}</h2>
                <p className="text-xs">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="h-px bg-gray-200 my-20"></div>

      {/* TECH STACK */}
      <section className="py-20 px-10">
        <h2 className="text-3xl font-bold mb-6">Tech Stack</h2>
        <p className="text-gray-600 max-w-4xl">
          .NET Core, ASP.NET Web API, React, Angular, Kafka, RabbitMQ, Azure, AWS, SQL Server, MongoDB,
          OAuth2, JWT, Microservices Architecture, Entity Framework Core
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-20 px-10 bg-white">
        <h2 className="text-3xl font-bold mb-10">Core Skills</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 border rounded">
            <h3 className="font-semibold mb-2">Backend</h3>
            <p>.NET Core, ASP.NET Web API, Microservices, REST APIs</p>
          </div>

          <div className="p-6 border rounded">
            <h3 className="font-semibold mb-2">Frontend</h3>
            <p>React, Angular, TypeScript, Blazor</p>
          </div>

          <div className="p-6 border rounded">
            <h3 className="font-semibold mb-2">Databases</h3>
            <p>SQL Server, MongoDB, PostgreSQL, OracleDB</p>
          </div>

          <div className="p-6 border rounded">
            <h3 className="font-semibold mb-2">Cloud & Tools</h3>
            <p>Azure, AWS, Kafka, RabbitMQ, CI/CD</p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="bg-black text-white py-20 px-10">
        <h2 className="text-3xl font-bold mb-10">Enterprise Projects</h2>

        <div className="space-y-10">

          <div>
            <h3 className="text-2xl font-semibold mb-2">
               🏥 Healthcare Microservices Platform
            </h3>

            <p className="text-gray-400 mb-2">
               Built a scalable healthcare platform to manage patient workflows,
               secure data processing, and real-time service communication.
            </p>

            <h4 className="mt-3 font-semibold">Key Contributions:</h4>
            <ul className="list-disc ml-5 text-gray-400">
               <li>Designed microservices architecture using ASP.NET Core Web API</li>
               <li>Implemented OAuth2 with JWT for secure API access</li>
               <li>Integrated Apache Kafka for event-driven communication</li>
               <li>Developed Blazor UI components connected to backend services</li>
               <li>Implemented logging using Serilog + Azure Application Insights</li>
            </ul>

             <h4 className="mt-3 font-semibold">Impact:</h4>
             <ul className="list-disc ml-5 text-gray-400">
                <li>Improved API response time by 35%</li>
                <li>Reduced production issues through centralized logging</li>
                <li>Enabled scalable communication between services</li>
             </ul>

              <p className="mt-2 text-sm text-gray-500">
                 Tech: .NET Core, Kafka, Azure, Blazor, SQL Server
              </p>
          </div>

          <div>
  <h3 className="text-2xl font-semibold mb-2">
    💳 Banking Customer Onboarding System
  </h3>

  <p className="text-gray-400 mb-2">
    Developed a full-stack onboarding system to manage customer registration,
    validation, and secure data processing for banking applications.
  </p>

  <h4 className="mt-3 font-semibold">Key Contributions:</h4>
  <ul className="list-disc ml-5 text-gray-400">
    <li>Built dynamic UI using React and Angular</li>
    <li>Developed REST APIs using ASP.NET Core Web API</li>
    <li>Implemented RabbitMQ for background processing</li>
    <li>Applied Onion Architecture for maintainable backend design</li>
    <li>Secured APIs using OAuth2 authentication</li>
  </ul>

  <h4 className="mt-3 font-semibold">Impact:</h4>
  <ul className="list-disc ml-5 text-gray-400">
    <li>Reduced onboarding failures from 8% to less than 1%</li>
    <li>Improved system reliability and scalability</li>
    <li>Enabled faster processing of customer applications</li>
  </ul>

  <p className="mt-2 text-sm text-gray-500">
    Tech: React, Angular, .NET Core, RabbitMQ, MongoDB, SQL Server
  </p>
</div>

          <div>
  <h3 className="text-2xl font-semibold mb-2">
    🏛️ Mortgage Processing Platform
  </h3>

  <p className="text-gray-400 mb-2">
    Built a government mortgage system to manage loan applications,
    approvals, compliance validation, and external integrations.
  </p>

  <h4 className="mt-3 font-semibold">Key Contributions:</h4>
  <ul className="list-disc ml-5 text-gray-400">
    <li>Developed loan lifecycle workflows (submission → approval → tracking)</li>
    <li>Integrated external financial and credit verification APIs</li>
    <li>Optimized SQL queries and database operations</li>
    <li>Implemented validation rules for regulatory compliance</li>
    <li>Deployed and supported applications on AWS cloud</li>
  </ul>

  <h4 className="mt-3 font-semibold">Impact:</h4>
  <ul className="list-disc ml-5 text-gray-400">
    <li>Improved data accuracy and validation processes</li>
    <li>Reduced processing delays in loan approvals</li>
    <li>Enhanced system performance and reliability</li>
  </ul>

  <p className="mt-2 text-sm text-gray-500">
    Tech: ASP.NET MVC, AWS, SQL Server, Entity Framework
  </p>
  </div>
</div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-20 px-10">
        background: linear-gradient(to bottom, #080c10, #0d1117);
        <h2 className="text-3xl font-bold mb-10">Experience</h2>

        <div className="space-y-6">
          <div>
            <h3 className="font-semibold">Centene Health (Jun 2024 – Present)</h3>
            <p className="text-sm text-gray-500">Senior .NET Developer</p>
          </div>

          <div>
            <h3 className="font-semibold">Commerce Bank (Jan 2022 – May 2024)</h3>
            <p className="text-sm text-gray-500">Full Stack Developer</p>
          </div>

          <div>
            <h3 className="font-semibold">State of West Virginia (Nov 2019 – Dec 2021)</h3>
            <p className="text-sm text-gray-500">Software Developer</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-10 text-center">
        background: linear-gradient(to bottom, #0d1117, #060a0f);
  <h2 className="text-3xl font-bold mb-6">Contact</h2>

  {/* Email */}
  <p className="mb-3 text-lg">
    <a 
      href="mailto:naveenmk927@gmail.com" 
      className="hover:text-blue-600 transition"
    >
      📧 naveenmk927@gmail.com
    </a>
  </p>

  {/* Phone */}
  <p className="mb-6 text-lg">
    <a 
      href="tel:3145271993" 
      className="hover:text-blue-600 transition"
    >
      📱 314-527-1993
    </a>
  </p>

  {/* Links */}
  <div className="flex justify-center gap-8 text-lg">
    <a 
      href="https://www.linkedin.com/in/majjari-naveenkumar/" 
      target="_blank"
      className="hover:text-blue-600 transition"
    >
      LinkedIn
    </a>

    <a 
      href="https://github.com/naveen-majjari" 
      target="_blank"
      className="hover:text-blue-600 transition"
    >
      GitHub
    </a>
  </div>
</section>

    </div>
  );
}
