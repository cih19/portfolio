import { Server, Shield, Users, ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Projects Section - Section des projets académiques et personnels
 * Design: Minimalisme Technique Épuré
 * - Cartes détaillées avec images
 * - Badges technologiques
 * - Liens vers documentation/code
 */

interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  icon: React.ReactNode;
  link?: string;
  github?: string;
}

const projects: Project[] = [
  {
    title: 'Déploiement GLPI & OCS Inventory',
    description: 'Mise en place d\'une solution complète de gestion de parc informatique et de Helpdesk. Installation sur serveur Debian, configuration des agents OCS pour la remontée automatique des inventaires et paramétrage des tickets d\'incidents.',
    tags: ['Linux Debian', 'GLPI', 'OCS Inventory', 'Apache/MySQL', 'ITIL'],
    image: '/images/project-glpi.png',
    icon: <Server size={24} />,
    github: '#',
  },
  {
    title: 'Sécurisation Réseau avec pfSense',
    description: 'Configuration d\'un pare-feu pfSense pour sécuriser le réseau d\'une PME fictive. Mise en place de règles de filtrage, configuration de VLANs pour segmenter le trafic, et déploiement d\'un portail captif pour le réseau invité.',
    tags: ['pfSense', 'Firewall', 'VLAN', 'VPN', 'Sécurité'],
    image: '/images/project-pfsense.png',
    icon: <Shield size={24} />,
    github: '#',
  },
  {
    title: 'Infrastructure Active Directory',
    description: 'Conception et déploiement d\'une infrastructure Windows Server 2022. Création de l\'annuaire Active Directory, gestion des GPO (Stratégies de groupe), configuration DHCP/DNS et mise en place de scripts PowerShell pour l\'automatisation.',
    tags: ['Windows Server', 'Active Directory', 'GPO', 'PowerShell', 'DNS/DHCP'],
    image: '/images/project-ad.png',
    icon: <Users size={24} />,
    github: '#',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-white">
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
            Projets Réalisés
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Mise en pratique de mes compétences à travers des projets techniques concrets
          </p>
        </motion.div>

        {/* Liste des projets */}
        <div className="space-y-20">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              {/* Image du projet */}
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-lg overflow-hidden shadow-xl border border-gray-200 group">
                  <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-auto transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Contenu du projet */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                    {project.icon}
                  </div>
                  <h3 
                    className="text-2xl font-bold text-gray-900"
                    style={{ fontFamily: 'Poppins' }}
                  >
                    {project.title}
                  </h3>
                </div>

                <p className="text-gray-600 leading-relaxed text-lg">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex} 
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full border border-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Liens */}
                <div className="flex gap-4 pt-2">
                  {project.github && (
                    <a 
                      href={project.github} 
                      className="flex items-center gap-2 text-gray-700 hover:text-blue-600 font-medium transition-colors"
                    >
                      <Github size={20} />
                      Voir le code / Doc
                    </a>
                  )}
                  {project.link && (
                    <a 
                      href={project.link} 
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition-colors"
                    >
                      <ExternalLink size={20} />
                      Voir le projet
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
