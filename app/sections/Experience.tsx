"use client";

export default function Experience() {
  const exp = [
    {
      title: "Ingénieur Full Stack",
      date: "2024",
      desc: "Développement API sécurisées et analyse de vulnérabilités",
    },
    {
      title: "Développeur PHP",
      date: "2022-2023",
      desc: "Backend, SQL, optimisation et sécurité",
    },
  ];

  return (
    <section className="h-screen flex flex-col justify-center items-center">
      <h2 className="text-4xl mb-10">Experience</h2>

      {exp.map((e, i) => (
        <div key={i} className="mb-6 text-center">
          <h3 className="text-xl">{e.title}</h3>
          <p className="text-gray-400">{e.date}</p>
          <p className="text-gray-500">{e.desc}</p>
        </div>
      ))}
    </section>
  );
}