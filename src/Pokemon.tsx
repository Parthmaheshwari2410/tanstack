
import { useQuery } from '@tanstack/react-query';

const fetchPokemon = async () => {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon/ditto');
    return response.json();
};

const Pokemon = () => {
    const { data, isPending, error } = useQuery({
        queryKey: ['pokemon'],
        queryFn: fetchPokemon
    });

    if (isPending) return "Loading.."
    if (error) return "Error data"

    return (
        <div>
            <h1>Pokemon Data</h1>
            <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
    );
};

export default Pokemon;
