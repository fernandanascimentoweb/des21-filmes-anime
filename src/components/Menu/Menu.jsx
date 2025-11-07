import React from 'react'
import './menu.css'


const Menu = () => {

    const letras = ['A','B','C','D','E','F','G','H']

  return (
    <section id='lista' className='menu container'>
        <button className='btn-menu'>
            Todas
        </button>
        {letras.map((letra) => (
            <button key={letra} className='btn-menu'>
                {letra}
            </button>
        ))}
    </section>
  )
}

export default Menu