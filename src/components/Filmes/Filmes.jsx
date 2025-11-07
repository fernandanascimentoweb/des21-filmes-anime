import React from 'react'
import './filmes.css'
import { filmes } from '../../assets/assets'



const Filmes = () => {
  return (
    <section id='episodios' className='filmes container'>
        <h2>Últimas atualizações</h2>
        <div className='filmes-list'>
            {filmes.map((index) => (
                <div key={index.id} className='card'>
                    <img src={index.img} alt={index.title} />
                </div>
            ))}
        </div>
    </section>
  )
}

export default Filmes