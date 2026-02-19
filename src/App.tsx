import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import MenuPage from './pages/MenuPage';
import VibePage from './pages/VibePage';
import FaqPage from './pages/FaqPage';
import LocationPage from './pages/LocationPage';

import MenuBurgerFriesPage from './pages/MenuBurgerFriesPage';
import MenuPizzaPage from './pages/MenuPizzaPage';
import MenuShakesPage from './pages/MenuShakesPage';
import MenuMocktailsPage from './pages/MenuMocktailsPage';
import MenuPastaPage from './pages/MenuPastaPage';
import MenuSandwichPage from './pages/MenuSandwichPage';
import MenuNoodlesPage from './pages/MenuNoodlesPage';
import MenuMomosPage from './pages/MenuMomosPage';
import MenuChickenStripsPage from './pages/MenuChickenStripsPage';
import MenuDessertsPage from './pages/MenuDessertsPage';
import MenuCoffeePage from './pages/MenuCoffeePage';
import MenuChaiPage from './pages/MenuChaiPage';

function App() {
  return (
    <Router>
      <div className="bg-brand-dark min-h-screen font-sans selection:bg-brand-orange selection:text-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/menu/burgers-fries" element={<MenuBurgerFriesPage />} />
            <Route path="/menu/pizza" element={<MenuPizzaPage />} />
            <Route path="/menu/shakes" element={<MenuShakesPage />} />
            <Route path="/menu/mocktails" element={<MenuMocktailsPage />} />
            <Route path="/menu/pasta" element={<MenuPastaPage />} />
            <Route path="/menu/sandwich" element={<MenuSandwichPage />} />
            <Route path="/menu/maggie" element={<MenuNoodlesPage />} />
            <Route path="/menu/momos" element={<MenuMomosPage />} />
            <Route path="/menu/chicken" element={<MenuChickenStripsPage />} />
            <Route path="/menu/desserts" element={<MenuDessertsPage />} />
            <Route path="/menu/coffee" element={<MenuCoffeePage />} />
            <Route path="/menu/chai" element={<MenuChaiPage />} />
            <Route path="/vibe" element={<VibePage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/location" element={<LocationPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;