import CyberSecurity from "../components/CyberSecurity"
import MyNav from "../components/MyNav"

const TypePage = ({typeOfPage}: {typeOfPage: "cybersecurity" | "pentesting" | "webpage" | "choose"}) => {

    return <div className="page">
        <MyNav />
        {
            typeOfPage=="cybersecurity"
            ? <CyberSecurity /> :
            ""
        }
        <h2 style={{margin: "15rem 0 0 0"}}>Strona w remoncie</h2>
    </div>
}

export default TypePage