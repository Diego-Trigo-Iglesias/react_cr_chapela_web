import React, { useState } from "react";
import { Link } from "react-router-dom";
import competitions from "../Data/Competitions";
import './Calendar.css';

const Calendar = () => {
  const [categoryFilter, setCategoryFilter] = useState("");
  const [genderFilter, setGenderFilter] = useState("");
  const [leagueFilter, setLeagueFilter] = useState("");

  // Filtrar competiciones según los filtros
  const filteredCompetitions = competitions.filter(competition => {
    const categoryMatch = categoryFilter ? competition.categories.includes(categoryFilter) : true;
    const genderMatch = genderFilter ? competition.genders.includes(genderFilter) : true;
    const leagueMatch = leagueFilter ? competition.league === leagueFilter : true;

    return categoryMatch && genderMatch && leagueMatch;
  });

  // Función para restablecer todos los filtros
  const resetFilters = () => {
    setCategoryFilter("");
    setGenderFilter("");
    setLeagueFilter("");
  };

  return (
    <div className="calendar-container">
      <h1>Calendario de Competiciones</h1>

      {/* Filtros */}
      <div className="filters">
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="">Todas las categorías</option>
          <option value="Alevín">Alevín</option>
          <option value="Cadete">Cadete</option>
          <option value="Juvenil">Juvenil</option>
          <option value="Absoluto">Absoluto</option>
          <option value="Veterano">Veterano</option>
        </select>

        <select value={genderFilter} onChange={(e) => setGenderFilter(e.target.value)}>
          <option value="">Todos los géneros</option>
          <option value="Masculino">Masculino</option>
          <option value="Femenino">Femenino</option>
        </select>

        <select value={leagueFilter} onChange={(e) => setLeagueFilter(e.target.value)}>
          <option value="">Todas las ligas</option>
          <option value="Liga Gallega de Batel">Batel</option>
          <option value="Liga Gallega de Trainerillas">Trainerilla</option>
          <option value="Liga Gallega de Traineras">Trainera</option>
        </select>

        {/* Botón para restablecer filtros con imagen */}
        <button onClick={resetFilters} className="reset-filters-button">
          <img src="/deleteFilters.png" alt="Restablecer filtros" />
        </button>
      </div>

      {/* Mostrar competiciones filtradas */}
      <div className="competition-list">
        {filteredCompetitions.length > 0 ? (
          filteredCompetitions.map(competition => (
            <Link
              key={competition.id}
              to={`/calendar/${competition.id}`}
              className="competition-card"
            >
              <h3>{competition.name}</h3>
              <p>Fecha: {competition.date}</p>
              <p>Horario: {competition.time}</p>
              <p>Lugar: {competition.location}</p>
              <p>Categorías: {competition.categories.join(", ")}</p>
              <p>Géneros: {competition.genders.join(", ")}</p>
              <p>Liga: {competition.league}</p>
              <p>Tipo de prueba: {competition.level}</p>
            </Link>
          ))
        ) : (
          <p className="no-competitions">No se encontraron competiciones.</p>
        )}
      </div>
    </div>
  );
};

export default Calendar;
