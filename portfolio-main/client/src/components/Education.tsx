import { BookOpen, GraduationCap } from 'lucide-react';

/**
 * Education Section - Section de la formation
 * Design: Minimalisme Technique Épuré
 * - Cartes avec bordures épaisses
 * - Icônes minimalistes
 * - Grille responsive
 */

interface EducationItem {
  degree: string;
  school: string;
  period: string;
  description: string;
  icon: React.ReactNode;
}

const educationItems: EducationItem[] = [
  {
    degree: 'BTS Services Informatiques aux Organisations',
    school: 'Lycée René Cassin',
    period: '2024 - 2026',
    description: 'Option SISR (Solutions d\'Infrastructure, Systèmes et Réseaux) - Spécialisation en administration réseau et support utilisateur',
    icon: <GraduationCap size={32} />,
  },
  {
    degree: 'Baccalauréat STMG',
    school: 'Lycée Marie Curie',
    period: '2021 - 2024',
    description: 'Baccalauréat Technologique - Sciences et Technologies du Management et de la Gestion',
    icon: <BookOpen size={32} />,
  },
  {
    degree: 'Brevet des Collèges',
    school: 'Collège Sophie Germain',
    period: '2021',
    description: 'Diplôme National du Brevet',
    icon: <BookOpen size={32} />,
  },
];

import { motion } from 'framer-motion';

export default function Education() {
  return (
    <section id="education" className="py-20 bg-gray-50">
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
            Formation
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            Mon parcours académique et ma spécialisation en infrastructure réseau
          </p>
        </motion.div>

        {/* Grille de formation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {educationItems.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 bg-white border-2 border-gray-300 rounded-lg hover:border-blue-600 transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              {/* Icône */}
              <div className="mb-4 inline-block p-3 bg-blue-50 rounded-lg">
                <div className="text-blue-600">{edu.icon}</div>
              </div>

              {/* Contenu */}
              <h3
                className="text-lg font-bold text-gray-900 mb-2"
                style={{ fontFamily: 'Poppins' }}
              >
                {edu.degree}
              </h3>

              <p className="text-blue-600 font-semibold text-sm mb-2">{edu.school}</p>

              <p className="text-gray-600 text-sm mb-4 font-medium">{edu.period}</p>

              <p className="text-gray-700 text-sm leading-relaxed">{edu.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
