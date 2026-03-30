import {Link} from 'react-router-dom'

const Header = () => {
  return (
    <section className="nav">
        <Link to="/">Home</Link>
        <Link to="/produto">produto</Link>
        <Link to="/Sobre">Sobre</Link>
        <Link to="/Login">Login</Link>


    </section>
  )
}

export default Header