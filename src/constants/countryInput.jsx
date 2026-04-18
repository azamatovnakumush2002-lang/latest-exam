import { useState } from "react";

const CountrySelect = () => {
    const countries = [
        "Uzbekistan",
        "USA",
        "Germany",
        "France",
        "Japan",
        "Turkey",
        "Korea",
        "Russia",
    ];

    const [selected, setSelected] = useState("");

    return (
        <div>
            <select
                className='country'
                value={selected}
                onChange={(k) => setSelected(k.target.value)}
            >
                <option disabled>All Countries</option>

                {countries.map((country, index) => (
                    <option key={index} value={country}>
                        {country}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default CountrySelect;
