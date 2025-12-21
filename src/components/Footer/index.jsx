import styled from "styled-components";
import { Link } from "react-router-dom";
import DarkLogo from "../../Assets/Logo_Maramede.png"
import Twitter from "../../Assets/twitter.png"
import Linkedin from "../../Assets/Linkedin.png"
import Facebook from "../../Assets/facebook.png"

const FooterContainer = styled.footer`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    padding-top: 20px;
    padding-bottom: 20px;
`
const Logo = styled.img`
    padding-right: 5px;
    padding-left: 5px;
    height: 30px;
    @media screen and (max-width: 768px){
        width: 90px;
        height: 40px;
    }
`
const LienTwitter = styled.img`
    padding-right: 5px;
    padding-left: 5px;
    @media screen and (max-width: 768px){
        width: 20px;
        height: 20px;
    }
`
const LienFacebook = styled.img`
padding-right: 5px;
padding-left: 5px;
height: 30px;
width: 30px;
 border-radius: 50%;
 @media screen and (max-width: 768px){
        width: 20px;
        height: 20px;
    }
`
const LienLinkedin = styled.img`
   padding-right: 5px;
    padding-left: 5px;
    height: 30px;
    width: 30px;
    border-radius: 50%;
    @media screen and (max-width: 768px){
        width: 20px;
        height: 20px;
    }
`

function Footer(){
    return (
        <FooterContainer>
            <Link to='/'>
                <Logo src={DarkLogo}/>
            </Link>
            <div>
               <Link to='/'>
                    <LienTwitter src={Twitter}/>
               </Link> 
               <Link to='/'>
                <LienFacebook src={Facebook}/>
               </Link>
               <Link to='/'>
                <LienLinkedin src={Linkedin}/>
               </Link>
            </div>
        </FooterContainer>
    )
}
export default Footer