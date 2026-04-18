const SearchInput = ({ search, setSearch }) => {
    return (
        <div>
            <input
                className='search'
                type='text'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder='search username or name'
            />
        </div>
    );
};
export default SearchInput;
