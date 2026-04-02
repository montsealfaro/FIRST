import "./internav.css"
import imagenes from '../../assets/imagenes'
export default function InterNav(){

        return (
        
        <marquee className="inter container-fluid">
                <div className=" intertext-box d-flex">
                    <p className="text-center" id="txt1">
                    bienvenido a fresco, explora nuestra web y encuentra variedades para tu hogar
                    </p>
                    <img src={imagenes.cafe03} className="icon-in col img-fluid"/>
                </div>
                
            
    
        </marquee>
        

    )
}