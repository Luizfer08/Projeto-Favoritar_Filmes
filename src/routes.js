import Favoritos from "./page/Favoritos";
import Inicio from "./page/Inicio";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Player from "./page/Player";
import NaoEncontrada from "./page/NaoEncontrada";
import PaginaBase from "./page/PaginaBase";


function AppRoutes() {
    return (
       <BrowserRouter>
                        <Routes>
                            <Route path="/" element={<PaginaBase/>}>
                                <Route index element={<Inicio />}></Route>
                                <Route path="favoritos" element={<Favoritos />}></Route>
                                <Route path=":id" element={<Player/>}></Route>
                                <Route path="*" element={<NaoEncontrada/>}></Route>
                            </Route>
                        </Routes>
       </BrowserRouter>
    )
}

export default AppRoutes;