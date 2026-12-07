export default function LoginButton(nome="Nuno"){

    function alert(){
        alert("Olá"+nome);
    }
    return(
            <button className="btn btn-primary" onClick={alert()}>Login</button>

    );
}