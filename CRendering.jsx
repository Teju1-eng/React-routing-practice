import {useState} from 'react'
function CRendering(){
    const [loggedIn, setloggedIn] = useState(false)
    return(
        <div>
            <h1>Conditional Rendering : </h1>

            {loggedIn?<h2>Welcome Tejaswini!!</h2>:<h2>Welcome Guest</h2>}
            <h2>Multiple Conditions in Conditional Rendering :</h2>

            {loggedIn==1?<h2>Welcome User1</h2>
            :loggedIn==2?<h2>Welcome User2</h2>
            :<h2>Welcome User3</h2>}
        </div>
    )    
}
export default CRendering;