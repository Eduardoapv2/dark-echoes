import { useState } from "react";
import {episodeList} from "./data";

export default function App() {
  const [episodes]= useState(episodeList);
  const [selectedEpisode, setSelectedEpisode]=useState();

function EpisodeDetails() {
if (!selectedEpisode) {
return (
  <section className="details">
    <h2>Episode Details</h2>
    <p>Select an episode to learn more.</p>
  </section>
);
}
return (
  <section className="details">
    <h1>Episode {selectedEpisode.id}</h1>
    <h3>{selectedEpisode.title}</h3>
    <p>{selectedEpisode.description}</p>
    <button>Watch episode</button>
  </section>
);
}

  function ListEpisodes() {
    return(
      <section className="episode-list">
        <h2>List of Episodes</h2>
        <ul className="list">
{episodes.map((episode)=>(
  <li key={episode.id} onClick={() => setSelectedEpisode(episode)}>
    {episode.title}
  </li>
))}
        </ul>
      </section>
    );
  }

return(
  <>
  <header><h1>Dark Echoes</h1></header>
  <main>
    <ListEpisodes></ListEpisodes>
    <EpisodeDetails></EpisodeDetails>
  </main>
  </>
);
}
