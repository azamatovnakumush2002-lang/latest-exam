const FilterButton = ({ search, setQuery, setSearch, setPage }) => {
    const handleFilter = () => {
        setQuery(search);
        setSearch("");
        setPage(1);
    };
    return (
        <button className='filter-btn' onClick={handleFilter}>
            Filter
        </button>
    );
};
export default FilterButton;
