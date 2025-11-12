import styled from "styled-components";
import colors from "../../utils/style/colors";
import { StyledLink } from "../../utils/style/Atoms";
import maramedePicture from "../../Assets/IMG_20210329_081749_814.jpg";
const HomeWrapper = styled.div`
  display: flex;
  justify-content: center;
`
const HomerContainer = styled.div`
  margin: 30px;
  background-color: ${colors.background};
  padding: 60px 90px;
  display: flex;
  flex-direction: row;
  max-width: 1200px;
  /* Mobile: 1 colonne */
  @media screen and (max-width: 700px) {
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  
`
const LeftCol = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1;
  ${StyledLink} {
    max-width: 250px;
  }
    @media screen and (max-width: 700px){
      padding-right: 0;
      text-align: center;
      order: 2;
    }
`
const StyledTitle = styled.h2`
  max-width: 280px;
  line-height: 25px;
  color: #F5F5DC;
  /* mobile */ 
   @media screen and (max-width: 400px){

  }
`;
const StyledSubTitle1 = styled.h3`
  max-width: 280px;
  line-height: 25px;
  color: #F5F5DC;
`
const StyledSubTitle2 = styled.p`
  max-width: 280px;
  line-height: 25px;
  color: #F5F5DC;
`

const Illustration = styled.img`
  flex: 1;
  width: 400px;
  height: 400px;
  border-radius: 150px 5px 150px 5px;
  transition: 200ms;
    &:hover {
        cursor: pointer;
        box-shadow: 10px 10px 10px #884DA7;
    }
   /* Tablette et mobile */     
  @media screen and (max-width: 700px){
    order: 1;
  }
   /* mobile */ 
   @media screen and (max-width: 450px){
    width: 300px;
    height: 300px;
  }
`

function Home(){
  return(
    <HomeWrapper>
      <HomerContainer>
        <LeftCol>
          <StyledTitle>MARAYIKA Amédée</StyledTitle>
          <StyledSubTitle1>Programmeur web, coté front-end et back-end</StyledSubTitle1>
          <StyledSubTitle2>
            Je construis les sites web dynamiques 
            qui sont accessibles sur tous les appareils.
          </StyledSubTitle2>
          <StyledLink to="/ContactezNous" $isFullLink>
          Contactez-Nous
          </StyledLink>
        </LeftCol>
        <Illustration src={maramedePicture}/>
      </HomerContainer>
    </HomeWrapper>
  )
}
export default Home;