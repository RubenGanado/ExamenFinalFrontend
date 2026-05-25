"use client";

import { useEffect, useState } from "react";
import Filters from "./components/filtrator/componenteFiltro";
import Paginador from "./components/paginator/paginador";
import CharacterCard from "./components/CharacterCard/cartadeCaracter";
import { fetchCharacters } from "@/lib/rickAndMortyApi";
import "./style.css";

const statusOptions = ["all", "dead", "alive", "unknown"];
const genderOptions = ["all", "female", "male", "genderless", "unknown"];

const MainPage = () => {
  const [status, setStatus] = useState("all");
  const [gender, setGender] = useState("all");
  const [searchValue, setSearchValue] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null as any);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  useEffect(() => {
    setLoading(true);
    setError("");

    const loadCharacters = async () => {
      try {
        const result = await fetchCharacters({
          page,
          status: status === "all" ? "" : status,
          gender: gender === "all" ? "" : gender,
          name: query,
        });

        setData(result);
      } catch (err) {
        setError("No se pudo cargar la lista. Intenta más tarde.");
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    loadCharacters();
  }, [page, status, gender, query]);
  
  const handleStatusToggle = () => {
    const index = statusOptions.indexOf(status);
    setStatus(statusOptions[(index + 1) % statusOptions.length]);
    setPage(1);
  };

  const handleGenderToggle = () => {
    const index = genderOptions.indexOf(gender);
    setGender(genderOptions[(index + 1) % genderOptions.length]);
    setPage(1);
  };

  const handleSearch = () => {
    setQuery(searchValue.trim());
    setPage(1);
  };
 
  


  return (
    <main className="mainPage">
      <section className="pageHeader">
        <div>
          <h1>Rick and Morty Final</h1>
          <p>Listado de personajes, filtros y página de detalle dinámica.</p>
        </div>
        <div className="summary">
          {loading && <span>Cargando personajes...</span>}
          {data && (
            <span>
              {data.info.count} personajes encontrados • página {page} de {data?.info.pages || 0}
            </span>
          )}
          {error && <span className="warningText">{error}</span>}
        </div>
      </section>

      <Filters
        status={status}
        gender={gender}
        name={searchValue}
        onStatusToggle={handleStatusToggle}
        onGenderToggle={handleGenderToggle}
        onNameChange={setSearchValue}
        onSearch={handleSearch}
      />

      {!loading && data === null && !error && (
        <div className="warningText">No hay personajes que cumplan esos criterios.</div>
      )}

      <section className="personajesGrid">
        {data?.results.map((personaje: any) => (
          <CharacterCard key={personaje.id} personaje={personaje} />
        ))}
      </section>

      {(data?.info.pages || 0) > 0 && (
        <Paginador
          page={page}
          setPage={setPage}
          totalPages={data?.info.pages || 0}
          prev={page > 1}
          next={page < (data?.info.pages || 0)}
        />
      )}
    </main>
  );
};

export default MainPage;
