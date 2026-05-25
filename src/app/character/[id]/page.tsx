import "./styles.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchCharacter } from "@/lib/rickAndMortyApi";
import { CharacterT } from "@/types";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

const renderDetail = (label: string, value: string | number) => (
  <div className="detailRow" key={label}>
    <span className="detailLabel">{label}</span>
    <span>{value}</span>
  </div>
);

export default async function CharacterPage({ params }: Params) {
  const resolvedParams = await params;
  let character: CharacterT;

  try {
    character = await fetchCharacter(resolvedParams.id);
  } catch (error) {
    notFound();
  }

  return (
    <main className="detailPage">
      <section className="detailCard">
        <div className="detailImage">
          <img src={character.image} alt={character.name} />
        </div>
        <div className="detailContent">
          <h1>{character.name}</h1>
          {renderDetail("Nombre", character.name)}
          {renderDetail("Género", character.gender)}
          {renderDetail("Estado", character.status)}
          {renderDetail("Especie", character.species)}
          {renderDetail("ID", character.id)}         
          {renderDetail("Origen", character.origin.name)}
          {renderDetail("Location", character.location.name)}
          <Link href="/" className="backLink">
            Volver al listado
          </Link>
        </div>
      </section>
    </main>
  );
}
