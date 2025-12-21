import styled from "styled-components"
import { useState } from "react"

const ContactWrapper = styled.div`
    display: flex;
    flex-direction: column;
    margin: auto;
`

const ContactForm = styled.form`
    display: flex;
    flex-direction: column;
    width: 40%;
    margin: auto;
    color: #d7d7ecff;
    border-radius: 10px;
    transition: 200ms;
    &:hover {
        cursor: pointer;
        box-shadow: 2px 2px 10px #884DA7;
    }
`
const FormTitle = styled.h2`
    color: #a5b4fc;
  text-align: center;
  margin-bottom: 50px;
  @media screen and (max-width: 768px){
    font-size: 1em;
  }
`
const FormNomEmail = styled.div`
    display: flex;
  flex-direction: row;
  gap: 20px;
  padding: 10px;
`
const FormColomn = styled.div`
    flex: 1;
  display: flex;
  flex-direction: column;
  margin-bottom: 10px;
  padding: 10px;
`
const FormInput = styled.input`
    padding: 10px;
    border-radius: 3px;
    border: none;
`
const FormTextArea = styled.textarea`
    padding: 15px;
    margin: 10px;
    height: 70px;
    border-radius: 3px;
    border: none;
    @media screen and (max-width:768px){
        width: 150px;
    }
`
const FormLabel = styled.label`
    margin-bottom: 10px;
    margin: 10px;
`
const FormInputSubmit = styled.input`
    width: 150px;
    background-color: #6d84f7ff;
    color: white;
    margin: auto;
    margin-top: 30px;
    margin-bottom: 10px;
`
const ContactMobileWhatsapp = styled.p`
  text-align: center;
  color: #F5F5DC;
`
const WhatsappNumber = styled.b`
color: #884DA7;
`

function ContactezNous(){
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState("");
    
    const handleSubmit = async (e) =>{
        e.preventDefault();
        setStatus("Envoi en cours...");

        const response = await fetch("https://formspree.io/f/xkgzwvdr",{
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, message }),
        });
        if(response.ok){
            setStatus("Message envoyé !");
            setEmail("");
            setMessage("");
        }else{
            setStatus("Erreur, veuillez réessayer.");
        }
    };
    return(
        <ContactWrapper> 
           <FormTitle>Contactez-nous</FormTitle>
           <ContactMobileWhatsapp>
            Vous pouvez nous rencontrer sur whatsapp: <WhatsappNumber>+257 62588547</WhatsappNumber>
            <br/>Ou envoyez un email: 
            </ContactMobileWhatsapp>
            <ContactForm onSubmit={handleSubmit}>
                <FormNomEmail>
                    <FormColomn>
                        <FormLabel for="email">email</FormLabel>
                        <FormInput type="email" name="email" id="email" value={email} onChange={(e)=> setEmail(e.target.value)} />
                    </FormColomn>
                </FormNomEmail>
                <FormLabel for="message">message</FormLabel>
                <FormTextArea name="message" id="message" rows="10" onChange={(e)=>setMessage(e.target.value)}></FormTextArea>
                <FormInputSubmit type="submit" value="Envoyer" class="cta" />
                {status && <p>{status}</p>}
            </ContactForm>      
        </ContactWrapper>
    );
        
};
export default ContactezNous

