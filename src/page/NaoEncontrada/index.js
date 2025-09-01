import  styles from './NaoEncontrada.module.css';

function NaoEncontrada(){
    return( 
        <section className={styles.container}>
            <h2>Erro</h2>
            <p>A página não foi encontrado</p>
        </section>
    )
}

export default NaoEncontrada;