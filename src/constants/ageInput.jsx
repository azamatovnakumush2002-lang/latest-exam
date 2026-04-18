const AgeInput = () => {
    return (
        <div className='age-input'>
            <input
                className='age'
                type='number'
                placeholder='start age'
                // value={search}
                // onChange={(e) => setSearch(e.target.value)}
            />
            <input
                className='age'
                type='number'
                placeholder='end age'
                // value={search}
                // onChange={(e) => setSearch(e.target.value)}
            />
        </div>
    );
};
export default AgeInput;
