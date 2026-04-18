import { useEffect, useState } from "react";
import HeaderInputs from "./constants/header";
import Body from "./components/body";
import Pagination from "./components/pagination";

function App() {
    const [users, setUsers] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");
    useEffect(() => {
        fetch(`https://kep.uz/api/users?page=${page}&pageSize=15`)
            .then((res) => res.json())
            .then((data) => {
                setUsers(data.data || []);
                const total = data.total || 0;
                setTotalPages(Math.ceil(total / 15));
            });
    }, [page]);

    const filteredUsers = [...users].sort((a, b) => {
        const aMatch = (a.username || "")
            .toLowerCase()
            .includes(query.toLowerCase());
        const bMatch = (b.username || "")
            .toLowerCase()
            .includes(query.toLowerCase());

        if (aMatch && !bMatch) return -1;
        if (!aMatch && bMatch) return 1;
        return 0;
    });

    return (
        <div className='bigdiv'>
            <div className='container'>
                <HeaderInputs
                    search={search}
                    setSearch={setSearch}
                    setQuery={setQuery}
                    setPage={setPage}
                />

                <Body users={filteredUsers} />

                <Pagination
                    page={page}
                    totalPages={totalPages}
                    setPage={setPage}
                />
            </div>
        </div>
    );
}

export default App;
