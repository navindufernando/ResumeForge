import React, {useContext} from 'react'
import { UserContext } from '../../context/userContextValue'
import Navbar from './Navbar'

const DasboardLayout = ({activeMenu, children}) => {

    const {user, loading} = useContext(UserContext)
    if (loading) return null
  return (
    <div>
        <Navbar activeMenu ={activeMenu}/>

        {user && <div className="container mx-auto pt-4 pb-4">{children}</div>}
    </div>
  )
}

export default DasboardLayout