"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { GraduationCap, Briefcase, Award, CheckCircle2 } from "lucide-react";

export default function About() {
  const [isImageColor, setIsImageColor] = useState(false);

  return (
    <div className="flex flex-col gap-24 pb-24 px-6 max-w-7xl mx-auto w-full pt-12">
      {/* Intro Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">À Propos de moi</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Je m'appelle <span className="text-royal-blue font-bold">Khalid Abdel-Aziz</span>, Ingénieur en Informatique spécialisé en Cloud Computing et Data Security, avec une solide formation en développement logiciel, réseaux informatiques et télécommunications.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Fort d'une double expertise en informatique et en réseaux & télécommunications, je m'intéresse particulièrement à la sécurité des systèmes, aux environnements Cloud et aux infrastructures de communication. Mon parcours combine développement logiciel, Cloud, DevOps, cybersécurité et administration réseau.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Je travaille notamment avec les technologies de conteneurisation et d'orchestration telles que Docker et Kubernetes, ainsi qu'avec différents frameworks de développement backend et frontend (Spring Boot, Quarkus, .NET, Angular). Mes stages en banque et dans les institutions de télécommunications m'ont permis de conjuguer rigueur technique et sens de l'innovation.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed italic border-l-4 border-royal-blue pl-6 py-2 bg-secondary/30 rounded-r-xl">
              "Rigoureux et doté d'un esprit d'apprentissage continu, je mets mes compétences au service de la performance technique et de l'innovation numérique."
            </p>
          </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          whileTap={{ filter: "grayscale(0%)" }}
          onTouchStart={() => setIsImageColor(true)}
          onTouchEnd={() => setIsImageColor(false)}
          className="rounded-[3rem] overflow-hidden bg-secondary border border-border"
        >
          <img
            src="/assets/profil.jpg"
            alt="Portrait Khalid Abdel-Aziz"
            className={`w-full h-full object-cover transition-all duration-700 ${isImageColor ? 'grayscale-0' : 'grayscale'} hover:grayscale-0`}
          />
        </motion.div>
      </section>

      {/* Experience & Education */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-24">
        <div className="flex flex-col gap-12">
          <div className="flex items-center gap-4">
            <Briefcase className="w-8 h-8 text-royal-blue" />
            <h2 className="text-3xl font-bold">Parcours Professionnel</h2>
          </div>
          <div className="flex flex-col gap-8">
            {[

              {  year: "2024 - 2025",
                title: "Stage de fin d'études — Cloud & Sécurité",
                company: "Société Tunisienne de Banque, Tunis",
                desc: "Développement d'une application microservices conteneurisée déployée sur Kubernetes, avec mise en œuvre de solutions de sécurité applicative/réseau et automatisation des processus DevOps."
              },
              {
                year: "2023 - 2024",
                title: "Stage de perfectionnement — Développeur Logiciel",
                company: "La Poste Tunisienne, Tunis",
                desc: "Conception et implémentation de solutions logicielles (MERN Stack) et optimisation des performances des applications."
              },
              {
                year: "2022 - 2023",
                title: "Stage d'initiation — Développement Web",
                company: "La Poste Tunisienne, Tunis",
                desc: "Développement et maintenance de site web, participation à la planification de projets et collaboration au sein d'équipes multidisciplinaires."
              },
              {
                year: "2021 - 2022",
                title: "Stage technique — Réseaux & Télécommunications",
                company: "Camtel, Yaoundé",
                desc: "Déploiement et maintenance d'infrastructures de télécommunications, configuration de routeurs, commutateurs et VLANs, tests de connectivité et support technique."
              }
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-2 relative pl-8 border-l border-border">
                <div className="absolute -left-1.25 top-2 w-2 h-2 rounded-full bg-royal-blue" />
                <span className="text-sm font-semibold text-royal-blue">{item.year}</span>
                <h3 className="text-xl font-bold">{item.title} — {item.company}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-12">
          <div className="flex items-center gap-4">
            <GraduationCap className="w-8 h-8 text-royal-blue" />
            <h2 className="text-3xl font-bold">Formations</h2>
          </div>
          <div className="flex flex-col gap-8">
            {[
              {
                year: "2022 - 2025",
                title: "Diplôme National d'Ingénieur en Informatique",
                school: "Université Centrale — École Polytechnique, Tunis",
                desc: "Spécialisation Cloud Computing et Data Security, architectures distribuées et sécurité des systèmes."
              },
              {
                year: "2019 - 2022",
                title: "Licence en Réseaux et Télécommunications",
                school: "SUP'PTIC, Yaoundé",
                desc: "Formation en infrastructures réseau, télécommunications et administration système."
              },
              {
                year: "2019",
                title: "Baccalauréat de l'Enseignement Secondaire",
                school: "Lycée Privée Baba Lagre, N'Djamena",
                desc: "Formation générale secondaire."
              }
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-2 relative pl-8 border-l border-border">
                <div className="absolute -left-1.25 top-2 w-2 h-2 rounded-full bg-royal-blue" />
                <span className="text-sm font-semibold text-royal-blue">{item.year}</span>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-muted-foreground">{item.school} — {item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="bg-royal-blue rounded-[3rem] p-12 md:p-24 text-white">
        <div className="flex flex-col gap-16">
          <div className="flex flex-col gap-4 max-w-2xl">
            <h2 className="text-4xl font-bold tracking-tight">Compétences Techniques</h2>
            <p className="text-lg text-white/70">Un profil polyvalent combinant développement logiciel, Cloud, DevOps et cybersécurité.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { category: "Langages", skills: ["C#", "Java", "Python", "HTML / CSS / JavaScript"] },
              { category: "Frameworks", skills: [".NET", "Spring Boot", "Quarkus", "Angular"] },
              { category: "Cloud & DevOps", skills: ["Git / GitLab", "Kubernetes", "Shell Script", "Ubuntu"] },
              { category: "Réseaux & Sécurité", skills: ["Cisco Packet Tracer", "Wireshark", "GNS3 / Nmap", "Palo Alto"] }
            ].map((group, i) => (
              <div key={i} className="flex flex-col gap-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-white/30" />
                  {group.category}
                </h3>
                <ul className="flex flex-col gap-3">
                  {group.skills.map((skill, j) => (
                    <li key={j} className="flex items-center gap-2 text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-white/40" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
