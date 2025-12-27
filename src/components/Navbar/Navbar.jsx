import "./Navbar.css"

function Navbar() {
    return (
        <nav className="app__navbar">
            <h1 className="app__navbar_logo">Navbar</h1>
            <ul className="app__navbar_links">
                <li><a href="">Home</a></li>
                <li><a href="">Profile</a></li>
                <li><a href="">Settings</a></li>
            </ul>
        </nav>
    )
} 

export default Navbar;