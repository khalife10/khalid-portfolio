"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Code, Shield, Network, Mail, Phone, Github, Linkedin, Send, Cloud, Globe, Cpu, Zap, Award, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.05
    }
  }
};

export default function Home() {
  const [isImageColor, setIsImageColor] = useState(false);

    // ✅ ÉTATS FORMULAIRE
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('null');

  // ✅ FONCTION SUBMIT
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('null');
    setSuccess(false);

    const formData = new FormData(e.currentTarget as HTMLFormElement);
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setSuccess(true);
        (e.currentTarget as HTMLFormElement).reset();
      } else {
        setError(data.error || 'Erreur inconnue');
      }
    } catch (err) {
      setError('Erreur réseau');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="px-6 pt-20 md:pt-32 max-w-7xl mx-auto w-full">
        <motion.div 
          initial="initial"
          animate="animate"
          variants={stagger}
          className="flex flex-col gap-8 max-w-4xl"
        >
          <motion.h1
            variants={fadeInUp}
            className="text-6xl md:text-8xl font-bold tracking-tight text-balance leading-[1.1]"
          >
            Ingénieur en <span className="text-royal-blue">Informatique</span>
          </motion.h1>
          <motion.h1
            variants={fadeInUp}
            className="text-6xl md:text-8xl font-bold tracking-tight text-balance leading-[1.1]"
          >
          <span className="text-royal-blue">Cloud</span> & Cybersécurité
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed"
          >
            Ingénieur en Informatique spécialisé en <span className="text-royal-blue font-bold">Cloud Computing</span> et <span className="text-royal-blue font-bold">Data Security</span>, avec une expertise en développement logiciel, infrastructures Cloud, DevOps, Kubernetes et réseaux & télécommunications.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 pt-4">
            <Button asChild size="lg" className="rounded-full px-8 bg-royal-blue hover:bg-royal-blue/90 text-white">
              <Link href="/projets">
                Voir mes projets <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 border-border hover:bg-secondary">
              <Link href="/contact">Me contacter</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section Brief */}
      <section className="px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileTap={{ filter: "grayscale(0%)" }}
            onTouchStart={() => setIsImageColor(true)}
            onTouchEnd={() => setIsImageColor(false)}
            className="aspect-square rounded-[3rem] overflow-hidden bg-secondary border border-border"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden bg-secondary">
              <Image
                src="/assets/profil.jpg"
                alt="Khalid Abdel-Aziz"
                width={400}
                height={400}
                className={`w-full h-full object-cover object-top transition-all duration-500 ${isImageColor ? 'grayscale-0' : 'grayscale'} hover:grayscale-0`}
                priority
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Transformer les technologies en solutions sécurisées et performantes.</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ingénieur en Informatique spécialisé en Cloud Computing et Data Security, je m'intéresse à la conception, au déploiement et à la sécurisation des applications et infrastructures modernes. Mon parcours combine développement logiciel, Cloud, DevOps, cybersécurité, réseaux informatiques et télécommunications.
            </p>
            <div className="flex flex-col gap-4 py-4">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-royal-blue" />
                <span className="font-medium italic text-muted-foreground">Cloud & DevOps</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-royal-blue" />
                <span className="font-medium italic text-muted-foreground">Cybersécurité</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-royal-blue" />
                <span className="font-medium italic text-muted-foreground">Développement logiciel</span>
              </div>
            </div>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 self-start group">
              <Link href="/a-propos">
                Découvrir mon parcours <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>


      {/* Services Section */}
      <section className="bg-secondary/50 py-24 px-6">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <div className="flex flex-col gap-4 p-8 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-border/50">
              <div className="w-12 h-12 rounded-2xl bg-royal-blue/10 flex items-center justify-center text-royal-blue">
                <Cloud className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Cloud & DevOps</h3>
              <p className="text-muted-foreground">Déploiement et gestion d'applications conteneurisées, orchestration avec Kubernetes et automatisation des environnements de développement et de production.</p>
            </div>

            <div className="flex flex-col gap-4 p-8 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-border/50">
              <div className="w-12 h-12 rounded-2xl bg-royal-blue/10 flex items-center justify-center text-royal-blue">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Cloud & Cybersécurité</h3>
              <p className="text-muted-foreground">Mise en œuvre de solutions de sécurité pour protéger les applications, infrastructures, réseaux et communications entre services.</p>
            </div>

            <div className="flex flex-col gap-4 p-8 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-border/50">
              <div className="w-12 h-12 rounded-2xl bg-royal-blue/10 flex items-center justify-center text-royal-blue">
                <Code className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Développement Logiciel</h3>
              <p className="text-muted-foreground">Conception et développement d'applications web, backend et architectures distribuées avec Java, Python, C#, Spring Boot, .NET et Quarkus.</p>
            </div>

            <div className="flex flex-col gap-4 p-8 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-border/50">
              <div className="w-12 h-12 rounded-2xl bg-royal-blue/10 flex items-center justify-center text-royal-blue">
                <Network className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Réseaux & Télécoms</h3>
              <p className="text-muted-foreground">Administration des infrastructures réseau, configuration des équipements, VLAN, analyse des performances et résolution des incidents.</p>
            </div>
          </motion.div>
        </div>
      </section>


      {/* Featured Projects Preview */}
      <section className="px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="flex flex-col gap-4 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Réalisations Récentes</h2>
            <p className="text-lg text-muted-foreground">Une sélection de mes travaux alliant architecture logicielle et UX soignée.</p>
          </div>
          <Button variant="link" asChild className="text-royal-blue p-0 h-auto text-lg font-medium group">
            <Link href="/projets">
              Voir tous les projets <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: "Plateforme Microservices sécurisée sur Kubernetes",
              category: "Cloud • DevOps • Cybersécurité",
              image: "/assets/architecture-microservices-kubernetes.png",
              color: "bg-zinc-950"
            },
            {
              title: "Application Quarkus & DynamoDB",
              category: "Backend • Cloud • Database",
              image: "/assets/architecture-quarkus-dynamodb.png",
              color: "bg-zinc-950"
            },
            {
              title: "ERP de Gestion de Stock",
              category: "Microservices • PostgreSQL",
              image: "/assets/architecture-erp-stock.png",
              color: "bg-zinc-950"
            }
          ].map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={cn("group cursor-pointer", i === 2 && "md:col-span-2 lg:col-span-1")}
            >
              <div className={`aspect-video md:aspect-4/3 rounded-3xl overflow-hidden mb-6 ${project.color}`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-center px-2">
                <div>
                  <p className="text-sm font-medium text-royal-blue mb-1 uppercase tracking-widest">{project.category}</p>
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                </div>
                <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center transition-colors group-hover:bg-royal-blue group-hover:border-royal-blue group-hover:text-white">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Certifications & Formations */}
      <section className="bg-secondary/30 py-24 px-6">
        <div className="max-w-7xl mx-auto w-full flex flex-col gap-16">
          <div className="flex flex-col gap-4 text-center max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold italic text-royal-blue/60 uppercase tracking-widest mb-2">Parcours</h2>
            <h3 className="text-5xl font-bold tracking-tight">Certifications & Formations</h3>
            <p className="text-muted-foreground text-lg">Une formation d'ingénieur complétée par des certifications Cloud et Cybersécurité.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 text-royal-blue" />
                <h4 className="text-2xl font-bold">Certifications</h4>
              </div>
              <div className="flex flex-col gap-4">
                {[
                  "AWS Cloud Developing",
                  "Network Security — Palo Alto",
                  "Cloud Security — Palo Alto",
                  "Honoris 21st Century Skills (Personal, Social, Entrepreneurship & Coding Data Analytics Skills)"
                ].map((cert, i) => (
                  <div key={i} className="flex items-center gap-4 p-5 bg-white dark:bg-zinc-900 rounded-2xl border border-border/50 shadow-sm">
                    <div className="w-2 h-2 rounded-full bg-royal-blue shrink-0" />
                    <span className="font-medium">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-royal-blue" />
                <h4 className="text-2xl font-bold">Formations</h4>
              </div>
              <div className="flex flex-col gap-4">
                {[
                  { title: "Diplôme National d'Ingénieur en Informatique", school: "Université Centrale — École Polytechnique, Tunis", year: "2022 - 2025" },
                  { title: "Licence en Réseaux et Télécommunications", school: "SUP'PTIC, Yaoundé", year: "2019 - 2022" },
                ].map((f, i) => (
                  <div key={i} className="flex flex-col gap-1 p-5 bg-white dark:bg-zinc-900 rounded-2xl border border-border/50 shadow-sm">
                    <span className="text-xs font-bold text-royal-blue uppercase tracking-widest">{f.year}</span>
                    <span className="font-bold">{f.title}</span>
                    <span className="text-sm text-muted-foreground">{f.school}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="px-6 py-24 bg-zinc-950 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-royal-blue rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-royal-blue rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="flex flex-col gap-16">
            <div className="flex flex-col gap-4 max-w-2xl">
              <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-royal-blue">Méthodologie</h2>
              <h3 className="text-5xl md:text-6xl font-bold tracking-tight">Mon Processus Créatif</h3>
              <p className="text-xl text-zinc-400">Une approche structurée pour garantir des résultats d'exception.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Analyse",
                  desc: "Compréhension des besoins, identification des contraintes techniques et définition des objectifs du projet.",
                  icon: <Globe className="w-8 h-8" />
                },
                {
                  step: "02",
                  title: "Architecture",
                  desc: "Conception de l'architecture logicielle, Cloud, réseau et sécurité adaptée aux besoins de la solution.",
                  icon: <Cpu className="w-8 h-8" />
                },
                {
                  step: "03",
                  title: "Développement",
                  desc: "Développement des applications et services avec mise en œuvre des bonnes pratiques d'ingénierie logicielle.",
                  icon: <Code className="w-8 h-8" />
                },
                {
                  step: "04",
                  title: "Déploiement & Sécurisation",
                  desc: "Conteneurisation, déploiement sur Kubernetes, automatisation et mise en œuvre des mécanismes de sécurité et de supervision.",
                  icon: <Zap className="w-8 h-8" />
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col gap-6 p-8 rounded-4xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
                >
                  <div className="flex justify-between items-start">
                    <div className="text-royal-blue group-hover:scale-110 transition-transform duration-500">
                      {item.icon}
                    </div>
                    <span className="text-4xl font-black text-white/10 group-hover:text-royal-blue/20 transition-colors">{item.step}</span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <h4 className="text-2xl font-bold">{item.title}</h4>
                    <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ✅ CONTACT SECTION CORRIGÉE */}
      <section id="contact" className="px-6 py-24 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div className="flex flex-col gap-8">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]">Un projet Cloud, DevOps ou logiciel à discuter ?</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Je conçois, déploie et sécurise des applications et infrastructures modernes. Parlons de vos besoins en Cloud, cybersécurité, développement ou réseaux.
            </p>

            <div className="flex flex-col gap-6 pt-8">
              <a href="mailto:khalifeabdelaziz@gmail.com" className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-royal-blue/10 flex items-center justify-center text-royal-blue group-hover:bg-royal-blue group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-lg font-medium text-balance">khalifeabdelaziz@gmail.com</span>
              </a>
              <a href="tel:+23585848590" className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-royal-blue/10 flex items-center justify-center text-royal-blue group-hover:bg-royal-blue group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-lg font-medium">+235 85 84 85 90</span>
              </a>
              <a href="https://github.com/khalife10" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-royal-blue/10 flex items-center justify-center text-royal-blue group-hover:bg-royal-blue group-hover:text-white transition-colors">
                  <Github className="w-5 h-5" />
                </div>
                <span className="text-lg font-medium">github.com/khalife10</span>
              </a>
              <a href="https://www.linkedin.com/in/khalid-abdel-aziz-86bb8433a/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-royal-blue/10 flex items-center justify-center text-royal-blue group-hover:bg-royal-blue group-hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </div>
                <span className="text-lg font-medium">linkedin.com/in/khalid-abdel-aziz-86bb8433a</span>
              </a>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-zinc-900 p-8 md:p-12 rounded-[3rem] border border-border/50 shadow-xl shadow-black/5"
          >
            {/* ✅ FORMULAIRE AVEC FEEDBACK */}
            <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-3">
                  <label className="text-sm font-bold uppercase tracking-widest px-1 text-muted-foreground">Nom</label>
                  <input 
                    name="name" 
                    required 
                    placeholder="Votre nom" 
                    className="h-14 rounded-2xl bg-secondary border-none px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-royal-blue"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-sm font-bold uppercase tracking-widest px-1 text-muted-foreground">Email</label>
                  <input 
                    type="email" 
                    name="email" 
                    required 
                    placeholder="votre@email.com" 
                    className="h-14 rounded-2xl bg-secondary border-none px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-royal-blue"
                  />
                </div>
              </div>
              
              <div className="flex flex-col gap-3">
                <label className="text-sm font-bold uppercase tracking-widest px-1 text-muted-foreground">Sujet</label>
                <input 
                  name="subject" 
                  required 
                  placeholder="Sujet de votre message" 
                  className="h-14 rounded-2xl bg-secondary border-none px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-royal-blue"
                />
              </div>
              
              <div className="flex flex-col gap-3">
                <label className="text-sm font-bold uppercase tracking-widest px-1 text-muted-foreground">Message</label>
                <textarea 
                  name="message" 
                  required 
                  rows={5}
                  placeholder="Parlez-moi de votre projet..." 
                  className="min-h-40 rounded-2xl bg-secondary border-none resize-none px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-royal-blue"
                />
              </div>

              {/* ✅ MESSAGES DE FEEDBACK */}
              {success && (
                <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-2xl text-green-700 text-center font-semibold text-lg animate-in slide-in-from-top-2 duration-300">
                  ✅ Message envoyé avec succès !
                </div>
              )}

              {/* ✅ BOUTON AVEC LOADING */}
              <button 
                type="submit" 
                disabled={loading}
                className="h-16 rounded-2xl bg-royal-blue hover:bg-royal-blue/90 text-white text-lg font-bold group px-6 py-4 flex items-center justify-center gap-2 shadow-lg shadow-royal-blue/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Envoi..." : "Envoyer le message"}
                <Send className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
