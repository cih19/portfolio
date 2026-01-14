import { Network, Server, Users, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Skills Section - Section des compétences
 * Design: Minimalisme Technique Épuré
 * - Grille de cartes avec bordures épaisses
 * - Icônes minimalistes en deux couleurs
 * - Espacements généreux
 */

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  color: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Administration Réseau',
    icon: <Network size={32} />,
    skills: [
      'Configuration et maintenance d\'infrastructures',
      'Gestion des adresses IP et DNS',
      'Déploiement de câbles cuivre et fibre optique',
      'Protocoles réseau (TCP/IP, DHCP, DNS)',
    ],
    color: 'blue',
  },
  {
    title: 'Support Utilisateur',
    icon: <Users size={32} />,
    skills: [
      'Assistance et résolution de problèmes informatiques',
      'Accompagnement dans l\'utilisation des outils numériques',
      'Gestion des demandes utilisateurs',
      'Documentation et support technique',
    ],
    color: 'blue',
  },
  {
    title: 'Gestion du Parc Informatique',
    icon: <Server size={32} />,
    skills: [
      'Installation et configuration de matériels',
      'Mise à jour et maintenance des systèmes',
      'Remplacement et gestion des équipements',
      'Inventaire et traçabilité du parc',
    ],
    color: 'blue',
  },
  {
    title: 'Compétences Transversales',
    icon: <Zap size={32} />,
    skills: [
      'Rigueur et organisation',
      'Autonomie et prise d\'initiative',
      'Travail en équipe',
      'Adaptation et polyvalence',
    ],
    color: 'blue',
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container">
        {/* En-tête */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2
            className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'Poppins' }}
          >
            Mes Compétences
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Expertise en infrastructure réseau, support utilisateur et gestion de parc informatique
          </p>
        </motion.div>

        {/* Grille de compétences */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 bg-white border-2 border-gray-300 rounded-lg hover:border-blue-600 transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer"
            >
              {/* Icône */}
              <div className="mb-4 inline-block p-3 bg-blue-50 rounded-lg group-hover:bg-blue-600 transition-colors duration-300">
                <div className="text-blue-600 group-hover:text-white transition-colors duration-300">
                  {category.icon}
                </div>
              </div>

              {/* Titre */}
              <h3
                className="text-lg font-bold text-gray-900 mb-4"
                style={{ fontFamily: 'Poppins' }}
              >
                {category.title}
              </h3>

              {/* Liste des compétences */}
              <ul className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <li key={skillIndex} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-sm text-gray-700">{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Ligne de séparation */}
        <div className="mt-16 pt-16 border-t border-gray-300"></div>

        {/* Langues */}
        <div className="mt-16">
          <h3
            className="text-2xl font-bold text-gray-900 mb-8"
            style={{ fontFamily: 'Poppins' }}
          >
            Langues
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { language: 'Français', level: 'Natif' },
              { language: 'Anglais', level: 'Intermédiaire' },
              { language: 'Turc', level: 'Intermédiaire' },
            ].map((lang, index) => (
              <div key={index} className="p-4 bg-white border border-gray-200 rounded-lg">
                <h4 className="font-bold text-gray-900 mb-2">{lang.language}</h4>
                <p className="text-sm text-gray-600">{lang.level}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
