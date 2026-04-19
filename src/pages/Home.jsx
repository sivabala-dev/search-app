import { useLocalStorage } from "../hooks/useLocalStorage";
import { useDebounce } from "../hooks/useDebounce";
import { Button } from "../components/Button";

export default function Home() {
  const [search, setSearch] = useLocalStorage("search", "");
  const debouncedSearch = useDebounce(search, 500);

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

        <h1 className="text-2xl font-bold mb-4 text-center">
          🔍 Search App
        </h1>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Type to search..."
          className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <p className="mt-3 text-gray-600 text-sm">
          Debounced: <span className="font-medium">{debouncedSearch}</span>
        </p>

        <div className="mt-5 flex justify-center">
          <Button variant="primary">Search</Button>
        </div>

      </div>

    </div>
  );
}