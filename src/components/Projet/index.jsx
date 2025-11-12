import PropTypes from "prop-types"
import styled from "styled-components"
import colors from "../../utils/style/colors"
import { Link } from "react-router-dom"

const ProjetLabel = styled.span`
    color:  ${colors.backgroundLight};
    font-size: 1em;
`
const ProjetImage = styled.img`
    height: 60px;
    width: 110px;
    border-radius: 10%;
    padding: 10px;
`
const Paragraphe = styled.p`
    color: ${colors.secondary};
    font-size: 1.11em;
    @media screen and (max-width: 700px){
       font-size: 0.9em
    }
`
const ProjetWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    padding: 10px;
    border-radius: 30px;
    width: 250px;
    height: 250px
    transition: 200ms;
    &:hover {
        cursor: pointer;
        box-shadow: 2px 2px 10px #884DA7;
    }
`

function Projet({ label, description, picture, link }) {
    return (
        <Link to={link}>
            <ProjetWrapper>
            <ProjetLabel>{label}</ProjetLabel>
            <ProjetImage src={picture} alt="projets" />
            <Paragraphe>{description}</Paragraphe>
            </ProjetWrapper>
        </Link>
    )
}
Projet.propTypes ={
    label: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    picture: PropTypes.string.isRequired,
}
 
export default Projet