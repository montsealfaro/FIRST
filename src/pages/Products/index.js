import "./prod.css"
import Nav from "../../components/Nav"
import InterNav from "../../components/Separador"
import Tarjetas from "../../components/products/tarjeta"
import { Collage } from "../../components/Section"
import Footer from "../../components/Footer"

export default function Products(){

    return (

        <div>
            <InterNav></InterNav>
            <Nav></Nav>
            <Tarjetas></Tarjetas>
            <div className="d-flex justify-content-center">
            <button type="button" class="btn btn-prod" data-bs-toggle="button">
                    <h3> show me more </h3>
                </button>
            </div>
            <Collage/>
            <Footer></Footer>

        </div>

    )
}