// const Pagination = ({ page, setPage }) => {
//     const visibleCount = 5;

//     const startPage = Math.floor((page - 1) / visibleCount) * visibleCount + 1;
//     const endPage = Math.min(startPage + visibleCount - 1, totalPages);
//     const [totalPages, setTotalPages] = useState(1);

//     const pages = [];
//     for (let i = startPage; i <= endPage; i++) {
//         pages.push(i);
//     }

//     const goToFirst = () => {
//         setPage(1);
//     };

//     const goToNext = () => {
//         if (endPage < totalPages) {
//             setPage(endPage + 1);
//         }
//     };

//     useEffect(() => {
//         fetch(`https://kep.uz/api/users?page=${page}&pageSize=15`)
//             .then((res) => res.json())
//             .then((data) => {
//                 setUsers(data.data || []);

//                 const total = data.total || 0;
//                 setTotalPages(Math.ceil(total / 15));
//             });
//     }, [page]);

//     return (
//         <div style={{ display: "flex", gap: "10px" }}>
//             <button className='btn' onClick={goToFirst}>
//                 ◀ Prev
//             </button>

//             {pages.map((p) => (
//                 <button
//                     className='pgbtn'
//                     key={p}
//                     onClick={() => setPage(p)}
//                     style={{
//                         background: page === p ? "#543512ff" : "",
//                     }}
//                 >
//                     {p}
//                 </button>
//             ))}

//             {endPage < totalPages && (
//                 <button className='btn' onClick={goToNext}>
//                     Next ▶
//                 </button>
//             )}
//         </div>
//     );
// };

// export default Pagination;

// const Pagination = ({ page, setPage }) => {
//     const visibleCount = 5;

//     const [totalPages, setTotalPages] = useState(1);
//     const [users, setUsers] = useState([]);

//     const startPage = Math.floor((page - 1) / visibleCount) * visibleCount + 1;

//     const endPage = Math.min(startPage + visibleCount - 1, totalPages);

//     const pages = [];
//     for (let i = startPage; i <= endPage; i++) {
//         pages.push(i);
//     }

//     const goToFirst = () => {
//         setPage(1);
//     };

//     const goToNext = () => {
//         if (endPage < totalPages) {
//             setPage(endPage + 1);
//         }
//     };

//     useEffect(() => {
//         fetch(`https://kep.uz/api/users?page=${page}&pageSize=15`)
//             .then((res) => res.json())
//             .then((data) => {
//                 setUsers(data.data || []);

//                 const total = data.total || 0;
//                 setTotalPages(Math.ceil(total / 15));
//             });
//     }, [page]);

//     return (
//         <div style={{ display: "flex", gap: "10px" }}>
//             <button className='btn' onClick={goToFirst}>
//                 ◀ Prev
//             </button>

//             {pages.map((p) => (
//                 <button
//                     className='pgbtn'
//                     key={p}
//                     onClick={() => setPage(p)}
//                     style={{
//                         background: page === p ? "#543512ff" : "",
//                     }}
//                 >
//                     {p}
//                 </button>
//             ))}

//             {endPage < totalPages && (
//                 <button className='btn' onClick={goToNext}>
//                     Next ▶
//                 </button>
//             )}
//         </div>
//     );
// };
// export default Pagination;

const Pagination = ({ page, setPage, totalPages }) => {
    const visibleCount = 5;

    const startPage = Math.floor((page - 1) / visibleCount) * visibleCount + 1;

    const endPage = Math.min(startPage + visibleCount - 1, totalPages);

    const pages = [];
    for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
    }

    const goToFirst = () => setPage(1);

    const goToNext = () => {
        if (endPage < totalPages) {
            setPage(endPage + 1);
        }
    };

    return (
        <div className='pagination' style={{ display: "flex", gap: "10px" }}>
            <button className='btn' onClick={goToFirst}>
                ◀ Prev
            </button>

            {pages.map((p) => (
                <button
                    className='pgbtn'
                    key={p}
                    onClick={() => setPage(p)}
                    style={{
                        background: page === p ? "#543512ff" : "",
                    }}
                >
                    {p}
                </button>
            ))}

            {endPage < totalPages && (
                <button className='btn' onClick={goToNext}>
                    Next ▶
                </button>
            )}
        </div>
    );
};

export default Pagination;
