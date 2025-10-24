import Main from './components/Main';
import Header from './components/Header';
import Data from "./Data";

export default function App() {
    const allElements = Data.map((individual) => {
        return (
            <Main
                key={individual.id}
                location={individual.country}
                map={individual.googleMapsLink}
                name={individual.title}
                image={individual.img} // Pass the img object
                date={individual.dates}
                data={individual.text}
            />
        );
    });

    return (
        <main>
            <Header />
            {allElements}
        </main>
    );
}
