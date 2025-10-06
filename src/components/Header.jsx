import {useTheme} from './useTheme'
import lightVader from '../assets/lightVader.jpg'
import darkVader from '../assets/darkVader.jpg'
const Header =()=>{

    const { theme, toggleTheme } = useTheme();
    
    return (
        <header>
            <h2> Mi App - Tema: {theme}</h2>
            <button onClick={toggleTheme}>Cambiar Tema a {theme === "light" ? "dark" : "light"}</button>
            <div>
        <img 
          src={theme === "light" ? lightVader : darkVader} 
          alt="Vader" 
          style={{ width: "150px", marginTop: "10px" }}
        />
      </div>
        </header>
    )
}

export default Header;