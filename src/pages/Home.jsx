import { useNavigate } from "react-router-dom";
import { providers } from "../services/providerData";
import ProviderCard from "../components/ProviderCard";
import Navbar from "../components/Navbar";

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {providers.map((p) => (
          <ProviderCard
            key={p.id}
            provider={p}
            onClick={() => navigate(`/provider/${p.id}`)}
          />
        ))}

        const user = JSON.parse(localStorage.getItem("currentUser"));
      </div>
    </>
  );
};

export default Home;