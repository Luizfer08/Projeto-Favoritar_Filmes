import { Outlet } from "react-router-dom";
import Cabecalho from "../../components/Cabecalho";
import Container from "../../components/Container";
import FavoritosProvider from "../../contextos/Favoritos";
import Rodape from "../../components/Rodape";


//Ele(PaginaBase) possibilita que crie uma rota pai que serão todas as rotas filhas que serão encaixadas dentro desta rota pai

function PaginaBase(){
    return(
        <main>
            <Cabecalho/>
            <FavoritosProvider>
                <Container>
                    <Outlet/> 
                </Container>
            </FavoritosProvider>
            <Rodape/>

        </main>
    )
}

export default PaginaBase;