import { NavLink } from 'react-router-dom';
import './style.css';

const setActive = ({isActive}) => (isActive ? "active" : "")

export function Head(){
    return<div className="Header">
        <nav className="nav-conteiner">
            <NavLink to="/news" className={setActive}>Новости</NavLink>
            <NavLink to="/about" className={setActive}>Щ проекте</NavLink>
            <NavLink to="/contacts" className={setActive}>Контакты</NavLink>
        </nav>
    </div>
}

export default Head;