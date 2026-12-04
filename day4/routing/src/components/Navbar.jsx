import {NavLink} from 'react-router-dom'
function Navbar() {
    return (
        <nav>
            <NavLink to="/">Page 1</NavLink>
            <NavLink to="/pagenumber2">Page 2</NavLink>
            <NavLink to="/pagenumber3">Page 3</NavLink>
        </nav>
    );
}
export default Navbar;
