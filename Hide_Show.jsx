import react from 'react'

function Hide_Show(){
    const[status,setStatus]= React.useState(true)
    return(
    <div className="Hide_show">
        {
            status? <h1>Hello World!!</h1>:null
        }
        <h1>Hide and Show Element:</h1>
        <button onClick={()=>setStatus(false)}>Hide</button>
        <button onClick={()=>setStatus(true)}>Show</button>
    </div>
    );
}