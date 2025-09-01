/*
Este código cria um contexto de funcionalidade, permitindo que o React consiga compartilhar alguns valores e estados.
Quando criamos um componente sem contexto, sempre passamos as informações de pai para filho.
Para passar esse valor entre rotas, fazemos componentes individuais, portanto o contexto facilita o compartilhamento.
Criamos a variável FavoritosContext com o valor de createContext(), que cria um contexto.
Em seguida, definimos um displayName, que é o nome pelo qual ele será chamado.
Depois, criamos o FavoritosProvider, que permite utilizar o hook useState, criando assim dois valores: favorito e setFavorito.
*/

import { createContext, useContext, useState } from "react";

export const FavoritosContext = createContext();
FavoritosContext.displayName = "Favoritos";

export default function FavoritosProvider({ children }) {
    const [favorito, setFavorito] = useState([]);

    return (
        <FavoritosContext.Provider
        value={{favorito, setFavorito }}>
            {children}
        </FavoritosContext.Provider>
    )
}

/*
    Hook personalizado, para criar funcionalidade neste contexto, puxar o contexto ddo favorito
*/

export function useFavoritoContext(){
    const {favorito, setFavorito} = useContext(FavoritosContext);

    function adicionarFavorito(novoFavorito) {
        const favoritoRepetido = favorito.some(item => item.id === novoFavorito.id)

        let novaLista = [...favorito];

        if(!favoritoRepetido){
            novaLista.push(novoFavorito);
            return setFavorito(novaLista);

        }

        novaLista.splice(novaLista.indexOf(novoFavorito), 1);
        return setFavorito(novaLista);
        
    }

    return {
        favorito, adicionarFavorito
    }
}