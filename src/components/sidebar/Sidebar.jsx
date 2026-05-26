import "./style.css"
export const Sidebar = () => {
    return (
        <aside className="sidebar">
            <nav>
                <h2>Categorias</h2>
                <ul>
                    <li>Home</li>
                    <li>Products</li>
                    <li>Cart</li>
                    <li>Profile</li>
                </ul>
                <h2>Faixa de preço</h2>
                <ul>
                    <li>R$ 0 - R$ 50</li>
                    <li>R$ 50 - R$ 100</li>
                    <li>R$ 100 - R$ 200</li>
                    <li>R$ 200+</li>
                </ul>
                <h2>Notas de avaliação</h2>
                <ul>
                    <li>4 estrelas ou mais</li>
                    <li>3 estrelas ou mais</li>
                    <li>2 estrelas ou mais</li>
                    <li>1 estrela ou mais</li>
                </ul>
            </nav>
        </aside>
    )
}  