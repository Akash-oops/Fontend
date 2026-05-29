function App(){
    const Loggedin=true;
    return(
        <>
        {Loggedin ? <h1>Welcome</h1> : <h1>Please Login</h1>}
        </>
    )
}
export default App