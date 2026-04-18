import AgeInput from "./ageInput";
import CountrySelect from "./countryInput";
import FilterButton from "./filterBtn";
import SearchInput from "./searchInput";

const HeaderInputs = ({ search, setSearch, setQuery, setPage }) => {
    return (
        <>
            <h1 className='userlist'>User List</h1>
            <div className='main-input-div'>
                <div>
                    <SearchInput search={search} setSearch={setSearch} />
                </div>

                <div className='inputs'>
                    <CountrySelect />
                    <AgeInput />
                </div>

                <div>
                    <FilterButton
                        search={search}
                        setSearch={setSearch}
                        setQuery={setQuery}
                        setPage={setPage}
                    />
                </div>
            </div>
        </>
    );
};
export default HeaderInputs;
