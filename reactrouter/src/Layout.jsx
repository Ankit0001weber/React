import React from 'react'
import Header from './components/header/Header'
import { Outlet } from 'react-router-dom';
import footer from './components/footer/footer'

function Layout() {
  return (
    <>

    <Header/>
    <Outlet/>
    <footer/>
    
    
    
    
    
    </>
  )
}

export default Layout
