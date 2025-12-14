const Navbar = () => (
    <nav className="navbar">
        <h2 className="logo">Shreekar's Portfolio</h2>
        <ul>
            {["about", "skills", "projects", "education", "contact"].map(item => (
                <li key={item}>
                    <a href={`#${item}`}>{item.toUpperCase()}</a>
                </li>
            ))}
        </ul>
    </nav>
);

export default Navbar;
