import React from 'react'

function Login() {
  return (
    <div className=''>
        <div>
            image
        </div>
        <div>
              <form>
                           <div>
                               <label htmlFor="email">Email</label>
                               <input type="email" name="email" id="email" />
                           </div>
                            <div>
                               <label htmlFor="password">Password</label>
                               <input type="password" name="password" id="password" />
                           </div>
                           
                           <Button text='Submit'/>
                       </form>
        </div>

    </div>
  )
}

export default Login