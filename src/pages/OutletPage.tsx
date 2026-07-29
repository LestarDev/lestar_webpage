import logo from "./../assets/Lestar IT - logo (1).png"
import "./Outlet.css";

const OutletPage = () => {

    return <div id="outlet404">
        {/* <img src={logo} alt="" /> */}
        <h1>Strona 404</h1>
        <div className="logo404">
        <div className="L">
            <div className="L-left"></div>
            <div className="L-down"></div>
        </div>

        <div className="IT">
            <div className="I"></div>

            <div className="T">
                <div className="T-middle"></div>
                <div className="T-up"></div>
            </div>
        </div>
        </div>
       

        <a href="/">Powrót na strone główną</a>
        

    </div>
}

export default OutletPage