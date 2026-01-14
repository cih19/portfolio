import { ArrowRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Hero Section - Section d'accueil
 * Design: Minimalisme Technique Épuré
 * - Fond blanc avec accent bleu
 * - Typographie audacieuse (Poppins)
 */

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-32 pb-20 bg-white relative overflow-hidden"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contenu texte */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <div className="inline-block px-4 py-2 bg-blue-50 border border-blue-200 rounded-sm">
                <span className="text-blue-600 font-medium text-sm">
                  BTS SIO - Option SISR
                </span>
              </div>
            </div>

            <div>
              <h1
                className="text-5xl lg:text-6xl font-black text-gray-900 leading-tight"
                style={{ fontFamily: 'Poppins' }}
              >
                Cihad
                <br />
                <span className="text-blue-600">Yuceer</span>
              </h1>
            </div>

            <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
              Étudiant en deuxième année de BTS Services Informatiques aux Organisations,
              spécialisé en Solutions d'Infrastructure, Systèmes et Réseaux. Passionné par
              l'administration réseau et le support utilisateur.
            </p>

            <div className="flex gap-4 pt-6 flex-wrap">
              <a
                href="#skills"
                className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all duration-300 hover:shadow-lg inline-flex items-center gap-2"
              >
                Voir mes compétences
                <ArrowRight size={20} />
              </a>
              <a
                href="/cv-cihad-yuceer.pdf"
                download="CV-Cihad-Yuceer.pdf"
                className="px-6 py-3 border-2 border-blue-600 text-blue-600 font-bold rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300 inline-flex items-center gap-2"
              >
                <Download size={20} />
                Télécharger CV
              </a>
            </div>

            {/* Informations de contact */}
            <div className="flex flex-col gap-2 pt-8 border-t border-gray-200">
              <div className="flex items-center gap-3">
                <span className="text-gray-600 text-sm">📍</span>
                <span className="text-gray-700">Strasbourg, France</span>
              </div>
            </div>
          </motion.div>

          {/* Image/Illustration */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
              <img
                src="/images/hero-tech-network.png"
                alt="Infrastructure réseau et technologie"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
            </div>

            {/* Éléments géométriques de décoration */}
            <div className="absolute -top-8 -right-8 w-32 h-32 border-2 border-blue-200 rounded-lg opacity-50"></div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-2 border-blue-100 rounded-lg opacity-30"></div>
          </motion.div>
        </div>
      </div>

      {/* Ligne de séparation */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>
    </section>
  );
}
