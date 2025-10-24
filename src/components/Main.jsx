import '../index.css';
import marker from './marker.jpeg';

export default function Main(props) {
    return (
        <article className="journal-entry">
            <div className="main-image-container">
                <img
                    className="main-image"
                    src={props.image.src} // Access the src correctly
                    alt={props.image.alt} // Access the alt text
                />
            </div>
            <div className="info-container">
                <img
                    className="marker"
                    src={marker}
                    alt="map marker icon"
                />
                <span className="country">{props.location}</span>
                <a href={props.map}>View on Google Maps</a>
                <h2 className="entry-title">{props.name}</h2>
                <p className="trip-dates">{props.date}</p>
                <p className="entry-text">{props.data}</p>
            </div>
        </article>
    );
}
