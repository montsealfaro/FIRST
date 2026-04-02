import "./cardsect.css"
import CardSlide from "../CardSlide"
export default function BoxSlide(){

    return (

        <div className="sectioncards grid text-center">
            <h3 className="p-3"> our products!</h3>
            <div className="d-flex gap-5 justify-content-center">
                <CardSlide></CardSlide>
                <CardSlide></CardSlide>
                <CardSlide></CardSlide>
            </div>
        </div>
        

    )
}