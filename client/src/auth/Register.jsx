import React from 'react'

function Register() {
  return (
    <div>
           <form>
                        <div>
                            <label htmlFor="name">Name</label>
                            <input type="text" name="name" id="name" />
                        </div>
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
  )
}

export default Register
