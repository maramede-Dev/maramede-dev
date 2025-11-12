import { Link } from "react-router-dom";
import styled, {keyframes} from "styled-components";
import colors from "./colors";

export const StyledLink = styled(Link)`
  padding: 10px 15px;
  color: ${colors.secondary};
  text-decoration: none;
  font-size: 18px;
  text-align: center;
  ${(props) =>
    props.$isFullLink &&
    `color: white; 
    border-radius: 30px; 
    background-color: ${colors.primary};
    `}
    /*Mobile*/
  @media screen and (max-width: 522px){
    font-size: 13px;
    margin-left: -10px;
  }
`
const rotate = keyframes`
    from{
      transform: rotate(0deg);
    }
    to{
      transform: rotate(360deg);
    }
`

export const Loader = styled.div`
    padding: 10px;
    border: 6px solid ${colors.primary};
    border-bottom-color: transparent;
    border-radius: 22px;
    animation: ${rotate} 1s infinite linear;
    height: 0;
    width: 0;
`
