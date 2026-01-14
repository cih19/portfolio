import { Rss, Shield, Cloud, Cpu, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Veille Section - Section de veille technologique
 * Design: Minimalisme Technique Épuré
 * - Articles sous forme de cartes
 * - Sujets pertinents pour le BTS SIO (Cybersécurité, Cloud, IA)
 */

interface Article {
  title: string;
  source: string;
  date: string;
  summary: string;
  category: string;
  icon: React.ReactNode;
  link: string;
}

const articles: Article[] = [
  {
    title: 'L\'essor du Zero Trust en Cybersécurité',
    source: 'ANSSI / Cybermalveillance.gouv.fr',
    date: 'Janvier 2026',
    summary: 'Analyse de l\'architecture Zero Trust qui remplace le modèle de sécurité périmétrique traditionnel. "Ne jamais faire confiance, toujours vérifier" devient la norme pour protéger les infrastructures critiques.',
    category: 'Cybersécurité',
    icon: <Shield size={24} />,
    link: '#',
  },
  {
    title: 'L\'impact de l\'IA sur l\'administration système',
    source: 'Le Monde Informatique',
    date: 'Décembre 2025',
    summary: 'Comment l\'intelligence artificielle et le Machine Learning transforment le métier d\'administrateur système grâce à l\'automatisation prédictive et la détection d\'anomalies en temps réel.',
    category: 'Intelligence Artificielle',
    icon: <Cpu size={24} />,
    link: '#',
  },
  {
    title: 'Kubernetes et l\'avenir du Cloud Hybride',
    source: 'Journal du Net',
    date: 'Novembre 2025',
    summary: 'Adoption croissante des conteneurs et de l\'orchestration Kubernetes dans les environnements hybrides. Les entreprises cherchent à unifier la gestion de leurs applications on-premise et cloud.',
    category: 'Cloud Computing',
    icon: <Cloud size={24} />,
    link: '#',
  },
];

export default function Veille() {
  return (
    <section id="veille" className="py-20 bg-gray-50">
      <div className="container">
        {/* En-tête */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-full mb-4 text-blue-600">
            <Rss size={32} />
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'Poppins' }}
          >
            Veille Technologique
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Suivi régulier des actualités et innovations dans le domaine de l'informatique
          </p>
        </motion.div>

        {/* Image d'illustration */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 rounded-xl overflow-hidden shadow-lg max-w-4xl mx-auto"
        >
          <div className="relative h-64 md:h-80 w-full">
            <img 
              src="/images/veille-cybersecurity.png" 
              alt="Veille Technologique Cybersécurité" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent flex items-end p-8">
              <p className="text-white text-xl font-medium italic">
                "L'informatique est un domaine en perpétuelle évolution, la veille est indispensable pour rester performant."
              </p>
            </div>
          </div>
        </motion.div>

        {/* Grille d'articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 rounded-lg border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-full">
                  {article.category}
                </span>
                <div className="text-gray-400">
                  {article.icon}
                </div>
              </div>

              <h3 
                className="text-xl font-bold text-gray-900 mb-2 line-clamp-2"
                style={{ fontFamily: 'Poppins' }}
              >
                {article.title}
              </h3>

              <div className="text-sm text-gray-500 mb-4 flex items-center gap-2">
                <span>{article.source}</span>
                <span>•</span>
                <span>{article.date}</span>
              </div>

              <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                {article.summary}
              </p>

              <a 
                href={article.link} 
                className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800 transition-colors mt-auto group"
              >
                Lire l'article
                <ExternalLink size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
