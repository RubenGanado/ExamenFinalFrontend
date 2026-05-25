"use client";

export default function Filters({ status, gender, name, onStatusToggle, onGenderToggle, onNameChange, onSearch }: any) {
  const statusLabels: any = {
    all: "Estado: Todos",
    dead: "Estado: Dead",
    alive: "Estado: Alive",
    unknown: "Estado: unknown",
  };

  const genderLabels: any = {
    all: "Género: Todos",
    female: "Género: Female",
    male: "Género: Male",
    genderless: "Género: Genderless",
    unknown: "Género: unknown",
  };

  const handleSubmit = (event: any) => {
    event.preventDefault();
    onSearch();
  };

  const handleKeyDown = (event: any) => {
    if (event.key === "Enter") {
      event.preventDefault();
      onSearch();
    }
  };

  return (
    <section className="filtersPanel">
      <button type="button" className="filterButton" onClick={onStatusToggle}>
        {statusLabels[status]}
      </button>
      <button type="button" className="filterButton" onClick={onGenderToggle}>
        {genderLabels[gender]}
      </button>
      <form className="searchForm" onSubmit={handleSubmit}>
        <label className="visuallyHidden" htmlFor="name-search">
          Buscar nombre
        </label>
        <input
          id="name-search"
          className="searchInput"
          type="text"
          value={name}
          onChange={(event) => onNameChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Buscar por nombre"
        />
        <button type="submit" className="searchButton">
          Buscar
        </button>
      </form>
    </section>
  );
}
