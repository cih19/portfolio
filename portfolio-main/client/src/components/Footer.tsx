/**
 * Footer Component - Pied de page
 * Design: Minimalisme Technique Épuré
 * - Fond blanc avec texte gris
 * - Bordure supérieure discrète
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Gauche - Copyright */}
          <div className="text-center md:text-left">
            <p className="text-gray-600 text-sm">
              © {currentYear} Cihad Yuceer. Tous droits réservés.
            </p>
          </div>

          {/* Centre - Texte */}
          <div className="text-center">
            <p className="text-gray-600 text-sm">
              BTS SIO Option SISR | Lycée René Cassin
            </p>
          </div>

          {/* Droite - Liens */}
          <div className="flex flex-wrap justify-center md:justify-end gap-6 text-sm">
            <a href="#home" className="text-gray-600 hover:text-blue-600 transition-colors">
              Accueil
            </a>
            <a href="#projects" className="text-gray-600 hover:text-blue-600 transition-colors">
              Projets
            </a>
            <a href="#skills" className="text-gray-600 hover:text-blue-600 transition-colors">
              Compétences
            </a>
            <a href="#veille" className="text-gray-600 hover:text-blue-600 transition-colors">
              Veille
            </a>
          </div>
        </div>

        {/* Ligne de séparation */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-center text-xs text-gray-500">
            Conçu et développé avec passion pour mon parcours en BTS SIO
          </p>
        </div>
      </div>
    </footer>
  );
}
