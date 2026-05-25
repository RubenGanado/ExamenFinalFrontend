import Link from "next/link";
import { CharacterT } from "@/types";
import "./styles.css";

const CharacterCard = ({ personaje }: { personaje: CharacterT }) => {
  return (
    <Link href={`/character/${personaje.id}`} className="ContainerChulangano">
      <img src={personaje.image} alt={personaje.name} />
      <div className="InfoContainer">
        <h2>{personaje.name}</h2>
        <p>Estado: {personaje.status}</p>
        <p>Género: {personaje.gender}</p>
        <p>Origen: {personaje.origin.name}</p>
      </div>
    </Link>
  );
};

export default CharacterCard;
