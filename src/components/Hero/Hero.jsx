import React from 'react'
import './hero.css'


const Hero = () => {
  return (
    <section className='hero container'>
        <div className='hero-text'>
            <h2>Últimas novidades</h2>
            <h5>O que você vai assistir hoje?</h5>
        </div>
        <div className='hero-image'>
            <div className='text'>
                <h3>ONE PUNCH MAN TERÁ 3 TEMPORADA</h3>
                <p>Como relatado anteriormente, a franquia baseada no mangá escrito por ONE e ilustrado por Yusuke Murata, One Punch Man, divulgou um comunicado confirmando a produção de uma terceira temporada da adaptação para o anime […]</p>
            </div>
        </div>
    </section>
  )
}

export default Hero