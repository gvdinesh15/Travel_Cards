import icon from "./globe-icon.jpeg"
import '../index.css'
export default function Header() {
    return (
        <>
            <header>
                <img src={icon} width="20px" alt="Globe-img" />
                <span>My travel journal</span>
            </header>
        </>
    )
}