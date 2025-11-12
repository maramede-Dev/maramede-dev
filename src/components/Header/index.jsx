import { Link } from "react-router-dom";
import styled from "styled-components";
import { StyledLink } from "../../utils/style/Atoms";
import DarkLogo from "../../Assets/dark-logo.png";
import colors from "../../utils/style/colors";

const HomeLogo = styled.img`
  height: 70px;
  /* mobile */ 
   @media screen and (max-width: 700px){
    margin-bottom: 20px;
    width: 100px;
    height: 40px;
  }
`
const NavContainer = styled.nav`
  padding: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* mobile : max 700px */ 
   @media screen and (max-width: 700px){
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
   /* mobile : max 700px */ 
    @media screen and (max-width: 522px){
    padding: 10px;
  }
`

function Header(){
    return(
        <NavContainer>
            <Link to="/">
                <HomeLogo src={DarkLogo}/>
            </Link>
            <div>
                <StyledLink to="/">Accueil</StyledLink>
                <StyledLink to="/Apropos">À propos</StyledLink> 
                <StyledLink to="/Portfolio">Portfolio</StyledLink>
                <StyledLink to="/ContactezNous" $isFullLink>Contactez-Nous</StyledLink>
            </div>
        </NavContainer>
    )
}
export default Header