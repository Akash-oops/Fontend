type abc={
    username:string
}
function Name(props:abc){
    return(
        <>
        <h1>Hello {props.username}</h1>
        </>
    )
}
export default Name