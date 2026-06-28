export default function Footer() {
  return (
    <footer className="bg-black text-blue-500 relative overflow-hidden mt-24 rounded-3xl">
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-blue-500 opacity-10 blur-3xl rounded-full"></div>

      <div className="max-w-6xl mx-auto px-6 py-16 text-center relative z-10">
        <h2 className="text-2xl font-semibold text-blue-400 mb-4">
          Gestion Budgetaire
        </h2>

        <p className="text-blue-300/70 max-w-xl mx-auto leading-relaxed">
          Maitriser ses dépenses 💸 maintenant, pour que le 18 ne rime pas avec
          mode survie… et que le 22 du mois ne devienne pas une négociation désespérée
          avec son propre portefeuille 😭💰
        </p>

        <div className="border-t border-blue-900/40 my-10"></div>

        <p className="text-sm text-blue-400/70">
          © Copyright {new Date().getFullYear()} Amadou Makhtar BA. Tous droits reserves.
        </p>
      </div>
    </footer>
  );
}
