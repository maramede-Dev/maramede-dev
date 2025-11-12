import lamaisonOrdinateur from '../../Assets/lamaisonOrdinateur.PNG'
import Projet from '../../components/Projet'
import styled from 'styled-components'
import colors from '../../utils/style/colors'

const projets =[
    {
        name:'la-maison-ordinateur',
        description:"c'est un site web de commerce en ligne.",
        picture: lamaisonOrdinateur,
        link: "https://maramede-dev.github.io/la-maison-ordinateur/",
    },
    {
        name:'les-bonnes-pieces',
        description:"C'est un bon endroit pour les pieces de rechanges",
        picture: lamaisonOrdinateur,
        link: "https://maramede-dev.github.io/la-maison-ordinateur/",
    },
    {
        name:'Azertype ,un jeu ',
        description:"Un jeu pour aprendre à ecrire vite sur ordinateur",
        picture: lamaisonOrdinateur,
        link: "https://maramede-dev.github.io/la-maison-ordinateur/",
    }
]

const ProjetConteneur = styled.div`
    display: flex;
    justify-content: center;
    @media screen and (max-width: 768px){
       flex-direction: column;
       align-items: center;
       justify-content: center;
    }
`
const PageTitle = styled.h1`
    font-size: 30px;
    color: #a5b4fc;
    text-align: center;
    padding-bottom: 30px;
    @media screen and (max-width: 768px){
        font-size: 1em;
    }
`
const PageParagraphe = styled.p`
    font-size: 1.14em;
    color: ${colors.secondary};
    text-align: center;
    padding-bottom: 30px;
    @media screen and (max-width: 768px){
        font-size: 0.9em;
    }
`

function Portfolio() {
    return (
        <div>
            <PageTitle>Consultez nos Projets</PageTitle>
            <PageParagraphe>
        Les projets déjà réalisés nous ont permis d'acquerir l'expérience. <br />
        Ce là a pour objectif de vous montre la preuve de notre expérience. <br />
         Si vous avez envie de consulter un projet, n'hesitez pas à cliquer sur un projet souhaité.
            </PageParagraphe>
            <ProjetConteneur>
                {projets.map((projet, index) => (
                    <Projet
                        key={`${projet.name}-${index}`}
                        label={projet.name}
                        picture={projet.picture}
                        description={projet.description}
                        link={projet.link}
                    />
                ))}
            </ProjetConteneur>
        </div>
    )
}
export default Portfolio