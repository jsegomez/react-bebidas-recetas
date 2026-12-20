export default function DrinkSearchForm() {
    return (
        <form className="mt-8 fade-in md:w-1/2 2xl:w-1/3 bg-orange-400 p-10 rounded-lg shadow-lg space-y-6">
            <div>
                <label
                    htmlFor="ingredient"
                    className="block text-white font-extrabold text-lg mb-1"
                >
                    Nombre o ingredientes
                </label>

                <input
                    type="text"
                    name="ingredient"
                    id="ingredient"
                    className="p-3 w-full rounded-lg focus:outline-none bg-white"
                    placeholder="Ej: Vodka, Ron, Tequila"
                />
            </div>

            <div>
                <label
                    htmlFor="category"
                    className="block text-white font-extrabold text-lg mb-1"
                >
                    Categoría
                </label>

                <select
                    name="category"
                    id="category"
                    className="p-3 w-full rounded-lg focus:outline-none bg-white"
                >
                    <option value="">Seleccione una categoría</option>
                    <option value="vodka">Vodka</option>
                    <option value="ron">Ron</option>
                    <option value="tequila">Tequila</option>
                </select>   
            </div>

            <input type="submit" className="p-2 w-full rounded-lg bg-orange-800 text-white font-extrabold cursor-pointer hover:bg-orange-900 transition-colors" value="Buscar" />
        </form>

    )
}