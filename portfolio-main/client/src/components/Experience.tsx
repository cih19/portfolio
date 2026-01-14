import { Briefcase, Calendar, MapPin } from 'lucide-react';

/**
 * Experience Section - Section de l'expérience professionnelle
 * Design: Minimalisme Technique Épuré
 * - Timeline verticale avec connecteurs visuels
 * - Cartes avec bordures épaisses
 * - Icônes minimalistes
 */

interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  type: 'work' | 'internship';
}

const experiences: ExperienceItem[] = [
  {
    title: 'Stagiaire Informatique',
    company: 'Mairie de Schiltigheim',
    location: 'Schiltigheim, France',
    period: 'Juin - Juillet 2025',
    description: [
      'Support utilisateur : Assistance aux employés pour la résolution de problèmes informatiques et accompagnement dans l\'utilisation des outils numériques',
      'Maintenance et déploiement réseau : Participation au remplacement de câbles cuivre par la fibre optique dans la ville, contribuant à l\'amélioration de l\'infrastructure',
      'Gestion du parc informatique : Participation aux changements et mises à jour de matériels informatiques au sein de la mairie, avec rigueur et organisation',
    ],
    type: 'internship',
  },
  {
    title: 'Employé Polyvalent',
    company: 'Leclerc Geispolsheim',
    location: 'Geispolsheim, France',
    period: 'Juillet - Août 2025',
    description: [
      'Service client : Accueil et conseil des clients, traitement des demandes avec courtoisie et efficacité',
      'Polyvalence : Participation à diverses missions (mise en rayon, caisse, gestion des stocks) en s\'adaptant rapidement aux besoins du magasin',
      'Rigueur et organisation : Respect des procédures, maintien de la propreté et de l\'ordre dans les rayons pour un environnement optimal',
    ],
    type: 'work',
  },
];

import { motion } from 'framer-motion';

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container">
        {/* En-tête */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2
            className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'Poppins' }}
          >
            Expérience Professionnelle
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            Mes expériences en support informatique et gestion de parc réseau
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              {/* Connecteur vertical */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-8 top-24 w-0.5 h-24 bg-gradient-to-b from-blue-600 to-blue-200"></div>
              )}

              {/* Carte d'expérience */}
              <div className="flex gap-6">
                {/* Indicateur de timeline */}
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Briefcase size={28} className="text-white" />
                  </div>
                </div>

                {/* Contenu */}
                <div className="flex-1 p-6 bg-gray-50 border-2 border-gray-300 rounded-lg hover:border-blue-600 transition-colors duration-300 hover:shadow-lg">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3
                        className="text-xl font-bold text-gray-900"
                        style={{ fontFamily: 'Poppins' }}
                      >
                        {exp.title}
                      </h3>
                      <p className="text-blue-600 font-semibold mt-1">{exp.company}</p>
                    </div>
                    <div className="mt-2 md:mt-0 text-sm text-gray-600 font-medium">
                      {exp.type === 'internship' ? '🎓 Stage' : '💼 Emploi'}
                    </div>
                  </div>

                  {/* Informations de localisation et période */}
                  <div className="flex flex-col sm:flex-row gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-blue-600" />
                      {exp.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-blue-600" />
                      {exp.period}
                    </div>
                  </div>

                  {/* Description */}
                  <ul className="space-y-2">
                    {exp.description.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex gap-3">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-gray-700 text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
