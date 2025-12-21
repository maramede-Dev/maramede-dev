import styled from "styled-components"
import colors from "../../utils/style/colors"
import { StyledLink } from "../../utils/style/Atoms"

const ContenuApropos = styled.div`
  border-right: 1px solid #8e86b5;
  border-bottom: 1px solid #8e86b5;
  padding: 80px;
  width: 50%;
  margin: auto;
  margin-bottom: 80px;
`
const TitleApropos = styled.h1`
  font-size: 3.5em;
  color: #a5b4fc;
  font-family: 'Montserrat', sans-serif;
  @media screen and (max-width: 504px){
    font-size: 2em;
  }
`
const ParagrapheApropos = styled.p`
color: #b2b7d3ff;
font-size: 1.14em;
line-height: 25px; 
@media screen and (max-width: 768px){
    font-size: 0.9em;
    line-height: 25px;
  }
`
const TitleServices = styled.h2`
    margin-top: 30px;
    color: ${colors.backgroundLight}
`
const TitleH3 = styled.h2`
    color: ${colors.backgroundLight}
`
const ListesServices = styled.ul`
    margin-top: 30px;
    font-size: 1.14em;
    @media screen and (max-width: 768px){
    font-size: 0.9em;
    line-height: 20px;
  }
`
const ElementServices = styled.li`
    color: #b2b7d3ff;
`
function Aprops(){
    return(
        <ContenuApropos>
            <TitleApropos>À propos</TitleApropos>
            <ParagrapheApropos>
                Je suis MARAYIKA Amédée, et j’ai découvert une compétence pour la création de sites web dépuis 2023.
                 Aujourd’hui, je me spécialise dans la conception de sites accessibles et modernes pour  les petites entreprises; les artisants et les indépendants.
                 <br /> <br />
                 Passionné par les technologies du web, j’ai appris en autodidacte via OpenClassrooms et je mets aujourd’hui mes compétences à votre service.
                  même avec un budget serré. <br /> <br />
                  Mon approche ? Des sites rapides à charger, faciles à mettre à jour, et surtout... qui vous ressemblent. 
                  Je prends le temps de comprendre vos besoins pour vous proposer une solution adaptée, sans surfacturer.
            </ParagrapheApropos>
            <TitleServices>Mes services</TitleServices>
                <ListesServices>
                    <ElementServices>Création des sites avec les téchnologies de React.js et node.js</ElementServices>
                    <ElementServices>Création de sites vitrine (WordPress, HTML/CSS, etc.).</ElementServices>
                    <ElementServices>Optimisation pour mobiles</ElementServices>
                    <ElementServices>Design responsive (adapté à tous les écrans)</ElementServices>
                    <ElementServices>Petites corrections ou maintenance</ElementServices>
                </ListesServices>
                <TitleH3>Pourquoi me choisir?</TitleH3>
                <ListesServices>
                    <ElementServices>Prix attractif : "Tarifs adaptés aux indépendants"</ElementServices>
                    <ElementServices>Service personnalisé : "Un suivi humain et personnalisé, contrairement aux agences impersonnelles."</ElementServices>
                    <ElementServices>Transparence : "Je vous explique chaque étape sans jargon technique."</ElementServices>
                </ListesServices>
                <ParagrapheApropos>
                    En tant que nouveau développeur, je m’investis à 100% dans chaque projet pour bâtir ma réputation.
                     Votre satisfaction est ma meilleure publicité ! <br /> <br />
                     Avez vous un projet ? <br/> <br/>
                     <StyledLink to="/ContactezNous" $isFullLink>Contactez-moi</StyledLink> <br/> <br/>  La première consultation est offerte !"
                </ParagrapheApropos>
        </ContenuApropos>
    )
}
export default Aprops