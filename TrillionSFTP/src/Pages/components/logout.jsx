import React from 'react'

const logoutHandeler = ()=>{
    localStorage.removeItem("authToken");
    localStorage.removeItem("UserID");
    localStorage.removeItem("UserName");
}
const logout = () => {
  return (
    <>
    <button onClick={logoutHandeler}>Logout</button>
    </>
  )
}

export default logout
